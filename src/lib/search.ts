import { getBookPage, bookPath, type Book } from "@/lib/book";
import { COLLECTIONS, entryPath, getEntries } from "@/lib/collections";
import { DOCS } from "@/lib/docs-book";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import { LEARN } from "@/lib/learn-book";
import { getPackages } from "@/lib/packages";
import { contentSlugs, getContentPage } from "@/lib/pages";
import { getUseCase, USE_CASES, pathOfUseCase } from "@/lib/use-cases";

// What the search box finds: every page of the site, and in the docs and Learn every
// section of a page too. Built with the site, one file per language (/en/search.json).
export interface SearchEntry {
  title: string;
  href: string;
  section: string; // where it is: "Docs", "Learn", "Blog", ...
  page?: string; // for a section of a page: the page's title
}

async function bookEntries(book: Book, locale: Locale, section: string): Promise<SearchEntry[]> {
  const pages = await Promise.all(book.slugs.map((slug) => getBookPage(book, locale, slug)));
  return pages.flatMap((page) => {
    const href = bookPath(book, locale, page.slug);
    return [
      { title: page.title, href, section },
      ...page.toc.map((heading) => ({ title: heading.text, href: `${href}#${heading.id}`, section, page: page.title })),
    ];
  });
}

export async function searchEntries(locale: Locale): Promise<SearchEntry[]> {
  const t = getDictionary(locale);
  const collections = await Promise.all(
    COLLECTIONS.map(async (c) =>
      (await getEntries(c, locale)).map((entry) => ({
        title: entry.title,
        href: entryPath(c, locale, entry.slug),
        section: t.collections[c].title,
      })),
    ),
  );
  const pages = await Promise.all(
    contentSlugs("pages").map(async (slug) => {
      const page = await getContentPage("pages", locale, slug, (l, s) => localePath(l, s));
      return { title: page.title, href: localePath(locale, slug), section: t.search.pages };
    }),
  );
  const useCases = await Promise.all(
    USE_CASES.map(async (c) => ({
      title: (await getUseCase(locale, c.slug)).title,
      href: pathOfUseCase(locale, c.slug),
      section: t.useCases.title,
    })),
  );
  return [
    ...(await bookEntries(LEARN, locale, t.learn.title)),
    ...(await bookEntries(DOCS, locale, t.docs.title)),
    ...collections.flat(),
    ...getPackages().map((p) => ({ title: p.name, href: localePath(locale, `packages/${p.name}`), section: t.packages.title })),
    { title: t.packages.title, href: localePath(locale, "packages"), section: t.search.pages },
    { title: t.showcase.title, href: localePath(locale, "showcase"), section: t.search.pages },
    { title: t.nav.download, href: localePath(locale, "download"), section: t.search.pages },
    { title: t.useCases.title, href: pathOfUseCase(locale), section: t.search.pages },
    ...useCases,
    ...pages,
  ];
}
