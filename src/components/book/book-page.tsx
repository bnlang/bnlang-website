import Link from "next/link";

import { BookLayout } from "@/components/book/book-layout";
import { JsonLd } from "@/components/json-ld";
import { TableOfContents } from "@/components/book/table-of-contents";
import { bookPath, getBookPage, navTitle, neighbours, sourceUrl, type Book } from "@/lib/book";
import { getDictionary, type Locale } from "@/lib/i18n";
import { article, breadcrumbs, graph } from "@/lib/structured-data";

// One page of a book (the docs, Learn), with previous / next.
export async function BookPage({ book, locale, slug }: { book: Book; locale: Locale; slug: string }) {
  const t = getDictionary(locale)[book.id];
  const page = await getBookPage(book, locale, slug);
  const { previous, next } = neighbours(book, slug);

  return (
    <BookLayout
      book={book}
      locale={locale}
      current={slug}
      aside={<TableOfContents title={t.onThisPage} entries={page.toc} />}
    >
      <JsonLd
        data={graph(
          article({ locale, path: `${book.id}/${slug}`, title: page.title, description: page.description }),
          breadcrumbs(locale, [
            [t.title, book.id],
            [page.title, `${book.id}/${slug}`],
          ]),
        )}
      />
      <article lang={page.translated ? locale : "en"} className="min-w-0">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{page.title}</h1>
        {!page.translated && (
          <p lang={locale} className="mt-4 rounded-md border border-bd-red/40 bg-bd-red/5 px-4 py-3 text-sm">
            {t.notTranslated}
          </p>
        )}
        {/* the HTML is made from Markdown in this repo (content/) */}
        <div className="docs-content mt-8" dangerouslySetInnerHTML={{ __html: page.html }} />
      </article>

      <nav aria-label={t.menu} className="mt-14 grid gap-4 border-t pt-6 sm:grid-cols-2">
        {previous && (
          <Link href={bookPath(book, locale, previous)} className="rounded-lg border p-4 hover:border-bd-green">
            <span className="block text-sm text-muted-foreground">← {t.previous}</span>
            <span className="font-medium">{navTitle(book, locale, previous)}</span>
          </Link>
        )}
        {next && (
          <Link
            href={bookPath(book, locale, next)}
            className="rounded-lg border p-4 text-right hover:border-bd-green sm:col-start-2"
          >
            <span className="block text-sm text-muted-foreground">{t.next} →</span>
            <span className="font-medium">{navTitle(book, locale, next)}</span>
          </Link>
        )}
      </nav>
      <p className="mt-6 text-sm">
        <a
          href={sourceUrl(book, page, locale)}
          className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          {t.edit}
        </a>
      </p>
    </BookLayout>
  );
}
