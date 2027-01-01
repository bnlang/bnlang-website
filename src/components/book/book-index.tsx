import Link from "next/link";

import { BookLayout } from "@/components/book/book-layout";
import { bookPath, isWritten, type Book } from "@/lib/book";
import { getDictionary, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

// A book's first page: its title, and every group of its outline.
export function BookIndex({ book, locale }: { book: Book; locale: Locale }) {
  const t = getDictionary(locale)[book.id];
  return (
    <BookLayout book={book} locale={locale}>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{t.title}</h1>
      <p className="mt-4 max-w-3xl text-lg text-muted-foreground">{t.lead}</p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
        {book.nav.map((group) => (
          <li key={group.id} className="rounded-lg border p-5">
            <h2 className="font-semibold">{group.title[locale]}</h2>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
              {group.items.flatMap((item) => [item, ...(item.children ?? [])]).map((item) => (
                <li key={item.slug} className={cn(item.code && "font-mono text-[0.8rem]")}>
                  {isWritten(book, item.slug) ? (
                    <Link href={bookPath(book, locale, item.slug)} className="text-brand-green underline-offset-4 hover:underline">
                      {item.title[locale]}
                    </Link>
                  ) : (
                    <span className="text-muted-foreground/50" title={t.soon}>
                      {item.title[locale]}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </BookLayout>
  );
}
