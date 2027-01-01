import { existsSync } from "node:fs";
import path from "node:path";

import { readContent } from "@/lib/content";
import type { NavGroup, NavItem } from "@/lib/nav";
import { localeAddress, localePath, type Locale } from "@/lib/i18n";
import { renderMarkdown, type RenderedPage } from "@/lib/markdown";
import { site } from "@/lib/site";

// A set of pages read in order, with an outline in the sidebar: the docs and the Learn
// course. Each page is content/<id>/<locale>/<slug>.md. The outline lists every page from
// the start; a page whose English file is not there yet is shown greyed, without a link.
export interface Book {
  id: "docs" | "learn";
  nav: NavGroup[];
  items: NavItem[]; // every entry of the outline, in reading order
  slugs: string[]; // the written pages, in reading order
}

export function makeBook(id: Book["id"], nav: NavGroup[]): Book {
  const items = nav.flatMap((group) => flatten(group.items));
  const slugs = items.map((item) => item.slug).filter((slug) => hasPage(id, "en", slug));
  return { id, nav, items, slugs };
}

function flatten(items: NavItem[]): NavItem[] {
  return items.flatMap((item) => [item, ...flatten(item.children ?? [])]);
}

export interface BookPage extends RenderedPage {
  slug: string;
  translated: boolean; // false: the Bangla page is not written yet, so this is the English
}

function file(id: string, locale: Locale, slug: string): string {
  return `${id}/${locale}/${slug}.md`;
}

function hasPage(id: string, locale: Locale, slug: string): boolean {
  return existsSync(path.join(process.cwd(), "content", file(id, locale, slug)));
}

export function isWritten(book: Book, slug: string): boolean {
  return book.slugs.includes(slug);
}

export function bookPath(book: Book, locale: Locale, slug?: string): string {
  return localePath(locale, slug ? `${book.id}/${slug}` : book.id);
}

export async function getBookPage(book: Book, locale: Locale, slug: string): Promise<BookPage> {
  const from: Locale = hasPage(book.id, locale, slug) ? locale : "en";
  const markdown = await readContent(file(book.id, from, slug));
  const page = await renderMarkdown(markdown, {
    locale,
    resolveLink: (target) => resolveLink(book, locale, slug, target),
    copyButtons: true,
  });
  return { ...page, slug, translated: from === locale };
}

// Where the page's file is, to edit it on GitHub: a guide of the docs comes from the bnl
// repo; every other page is in this site's repo.
export function sourceUrl(book: Book, page: BookPage, locale: Locale): string {
  const fromRepo = book.id === "docs" && page.slug.startsWith("guides/");
  if (fromRepo && (locale === "en" || !page.translated)) {
    return `${site.links.source}/blob/main/docs/language/${page.slug.slice("guides/".length)}.md`;
  }
  return `${site.links.website}/blob/main/content/${file(book.id, page.translated ? locale : "en", page.slug)}`;
}

// A link in a page: another page of the book, written as its file relative to the page
// (`let.md`, `../operators.md#ranges`); a page of the site, from its root (`/download/`;
// the language is put in front); from a docs guide, also a file of the bnl repo.
function resolveLink(book: Book, locale: Locale, from: string, target: string): string {
  if (target.startsWith("/")) return localeAddress(locale, target);
  const [file, hash] = target.split("#");
  const anchor = hash ? `#${hash}` : "";
  const slug = path.posix.normalize(path.posix.join(path.posix.dirname(from), file)).replace(/\.md$/, "");
  if (isWritten(book, slug)) return bookPath(book, locale, slug) + anchor;
  if (book.id === "docs" && from.startsWith("guides/")) {
    // a guide's link to a page the site has outside the guides (keywords.md)
    const outside = slug.slice("guides/".length);
    if (isWritten(book, outside) && !hash) return bookPath(book, locale, outside);
    const inRepo = path.posix.normalize(path.posix.join("docs/language", file));
    return `${site.links.source}/blob/main/${inRepo}${anchor}`;
  }
  throw new Error(`content/${book.id}/${from}.md: no page for the link ${target}`);
}

// The written pages before and after one.
export function neighbours(book: Book, slug: string): { previous?: string; next?: string } {
  const i = book.slugs.indexOf(slug);
  return { previous: book.slugs[i - 1], next: book.slugs[i + 1] };
}

// A page's name in the outline, in a language.
export function navTitle(book: Book, locale: Locale, slug: string): string {
  return book.items.find((item) => item.slug === slug)?.title[locale] ?? slug;
}
