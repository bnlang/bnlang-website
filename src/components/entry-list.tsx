import Link from "next/link";

import { entryPath, getEntries, type Collection } from "@/lib/collections";
import { formatDate, getDictionary, type Locale } from "@/lib/i18n";

// A collection's first page: its entries, newest first, or a note that it has none yet.
export async function EntryList({ collection, locale }: { collection: Collection; locale: Locale }) {
  const t = getDictionary(locale);
  const c = t.collections[collection];
  const entries = await getEntries(collection, locale);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{c.title}</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        {c.lead}{" "}
        {entries.length > 0 && (
          <a href={entryPath(collection, locale) + "rss.xml"} className="text-brand-green underline-offset-4 hover:underline">
            {t.entries.feed}
          </a>
        )}
      </p>
      {entries.length === 0 ? (
        <p className="mt-10 rounded-lg border border-dashed p-8 text-center text-muted-foreground">{c.empty}</p>
      ) : (
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {entries.map((entry) => (
            <li key={entry.slug} lang={entry.translated ? locale : "en"}>
              <Link
                href={entryPath(collection, locale, entry.slug)}
                className="flex h-full flex-col rounded-lg border p-6 transition-colors hover:border-bd-green hover:bg-muted/30"
              >
                {entry.date && (
                  <time dateTime={entry.date} className="text-sm text-muted-foreground">
                    {formatDate(locale, entry.date)}
                  </time>
                )}
                <h2 className="mt-1 text-xl font-semibold">{entry.title}</h2>
                <p className="mt-2 flex-1 text-muted-foreground">{entry.description}</p>
                <span className="mt-4 text-sm font-medium text-brand-green">{t.entries.read}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
