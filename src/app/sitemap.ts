import type { MetadataRoute } from "next";

import { COLLECTIONS, entrySlugs } from "@/lib/collections";
import { DOCS } from "@/lib/docs-book";
import { localePath, locales } from "@/lib/i18n";
import { LEARN } from "@/lib/learn-book";
import { getPackages } from "@/lib/packages";
import { getReleases } from "@/lib/releases";
import { contentSlugs } from "@/lib/pages";
import { USE_CASES } from "@/lib/use-cases";
import { site } from "@/lib/site";

export const dynamic = "force-static";

// Every page, in Bangla (at the root) and English (under /en/), with its date when it has one.
function pages(): [string, string?][] {
  const dated = (slug: string) => (/^\d{4}-\d{2}-\d{2}/.test(slug) ? slug.slice(0, 10) : undefined);
  const plain = (list: string[]): [string][] => list.map((page) => [page]);
  return [
    ...plain(["", "download"]),
    ...getReleases()
      .slice(1)
      .map((r): [string, string] => [`download/${r.version}`, r.date]),
    ["releases", getReleases()[0]?.date],
    ...getReleases().map((r): [string, string] => [`releases/${r.version}`, r.date]),
    ...plain(["learn", ...LEARN.slugs.map((slug) => `learn/${slug}`)]),
    ...plain(["docs", ...DOCS.slugs.map((slug) => `docs/${slug}`)]),
    ...COLLECTIONS.flatMap((c): [string, string?][] => [
      [c, dated(entrySlugs(c)[0] ?? "")],
      ...entrySlugs(c).map((slug): [string, string?] => [`${c}/${slug}`, dated(slug)]),
    ]),
    ...plain(["showcase", "packages", ...getPackages().map((p) => `packages/${p.name}`)]),
    ...plain(contentSlugs("pages")),
    ...plain(["use-cases", ...USE_CASES.map((c) => `use-cases/${c.slug}`)]),
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  return pages().flatMap(([page, date]) =>
    locales.map((locale) => ({
      url: `${site.url}${localePath(locale, page)}`,
      ...(date ? { lastModified: date } : {}),
      alternates: {
        languages: {
          ...Object.fromEntries(locales.map((l) => [l, `${site.url}${localePath(l, page)}`])),
          "x-default": `${site.url}${localePath("bn", page)}`,
        },
      },
    })),
  );
}
