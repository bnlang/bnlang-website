import { localePath, type Locale } from "@/lib/i18n";
import { contentSlugs, getContentPage, type ContentPage } from "@/lib/pages";

// Collections of dated entries: the blog, the tutorials, the case studies. Each entry is
// content/<collection>/<locale>/<YYYY-MM-DD>-<name>.md: the date in the file name is its
// date, its `#` heading its title, its first paragraph its summary. To add one, add a file;
// a collection with no files shows that it has none yet.
export const COLLECTIONS = ["blog", "tutorial", "case-studies"] as const;

export type Collection = (typeof COLLECTIONS)[number];

export interface Entry extends ContentPage {
  date: string; // YYYY-MM-DD
}

export function isCollection(name: string): name is Collection {
  return (COLLECTIONS as readonly string[]).includes(name);
}

// The entries of a collection, newest first.
export function entrySlugs(collection: Collection): string[] {
  return contentSlugs(collection).sort().reverse();
}

export function entryPath(collection: Collection, locale: Locale, slug?: string): string {
  return localePath(locale, slug ? `${collection}/${slug}` : collection);
}

export async function getEntry(collection: Collection, locale: Locale, slug: string): Promise<Entry> {
  const page = await getContentPage(collection, locale, slug, (l, s) => entryPath(collection, l, s));
  return { ...page, date: /^\d{4}-\d{2}-\d{2}/.test(slug) ? slug.slice(0, 10) : "" };
}

export async function getEntries(collection: Collection, locale: Locale): Promise<Entry[]> {
  return Promise.all(entrySlugs(collection).map((slug) => getEntry(collection, locale, slug)));
}
