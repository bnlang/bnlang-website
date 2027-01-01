import { COLLECTIONS, entryPath, getEntries, isCollection } from "@/lib/collections";
import { getDictionary } from "@/lib/i18n";
import { site } from "@/lib/site";
import type { LocaleProps } from "@/routes/locale-route";

// A collection's feed, per language: /blog/rss.xml, /en/tutorial/rss.xml, ...
export function generateStaticParams() {
  return COLLECTIONS.map((page) => ({ page }));
}

function escape(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export async function GET(_request: Request, { params }: LocaleProps<{ page: string }>) {
  const { lang, page } = await params;
  if (!isCollection(page)) return new Response(null, { status: 404 });
  const c = getDictionary(lang).collections[page];
  const entries = await getEntries(page, lang);
  const items = entries.map((entry) => {
    const url = `${site.url}${entryPath(page, lang, entry.slug)}`;
    return [
      "    <item>",
      `      <title>${escape(entry.title)}</title>`,
      `      <link>${url}</link>`,
      `      <guid>${url}</guid>`,
      ...(entry.date ? [`      <pubDate>${new Date(`${entry.date}T00:00:00Z`).toUTCString()}</pubDate>`] : []),
      `      <description>${escape(entry.description)}</description>`,
      "    </item>",
    ].join("\n");
  });
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0">',
    "  <channel>",
    `    <title>${escape(`Bnlang · ${c.title}`)}</title>`,
    `    <link>${site.url}${entryPath(page, lang)}</link>`,
    `    <description>${escape(c.lead)}</description>`,
    `    <language>${lang === "bn" ? "bn-BD" : "en"}</language>`,
    ...items,
    "  </channel>",
    "</rss>",
  ].join("\n");
  return new Response(xml + "\n", { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
