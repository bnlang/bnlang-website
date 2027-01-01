import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ContentArticle } from "@/components/content-article";
import { JsonLd } from "@/components/json-ld";
import { COLLECTIONS, entryPath, entrySlugs, getEntry, isCollection } from "@/lib/collections";
import { formatDate, getDictionary } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { article, breadcrumbs, graph } from "@/lib/structured-data";
import type { LocaleProps } from "@/routes/locale-route";

// One entry of a collection: a blog post, a tutorial, a case study. With no entries at all,
// one address that is not found: a static export needs at least one page here.
export function generateStaticParams() {
  const entries = COLLECTIONS.flatMap((page) => entrySlugs(page).map((slug) => ({ page, slug })));
  return entries.length > 0 ? entries : [{ page: "blog", slug: "none" }];
}

async function load(params: LocaleProps<{ page: string; slug: string }>["params"]) {
  const { lang, page, slug } = await params;
  if (!isCollection(page) || !entrySlugs(page).includes(slug)) notFound();
  return { lang, collection: page, entry: await getEntry(page, lang, slug) };
}

export async function generateMetadata({ params }: LocaleProps<{ page: string; slug: string }>): Promise<Metadata> {
  const { lang, collection, entry } = await load(params);
  return pageMetadata({
    locale: lang,
    path: `${collection}/${entry.slug}`,
    title: entry.title,
    description: entry.description,
    article: { published: entry.date || undefined },
  });
}

export default async function Page({ params }: LocaleProps<{ page: string; slug: string }>) {
  const { lang, collection, entry } = await load(params);
  const t = getDictionary(lang);
  const path = `${collection}/${entry.slug}`;
  return (
    <>
    <JsonLd
      data={graph(
        article({
          locale: lang,
          path,
          title: entry.title,
          description: entry.description,
          type: collection === "blog" ? "BlogPosting" : collection === "tutorial" ? "TechArticle" : "Article",
          published: entry.date || undefined,
        }),
        breadcrumbs(lang, [
          [t.collections[collection].title, collection],
          [entry.title, path],
        ]),
      )}
    />
    <ContentArticle
      page={entry}
      locale={lang}
      notTranslated={t.entries.notTranslated}
      before={
        <p className="mb-3 text-sm text-muted-foreground">
          <Link href={entryPath(collection, lang)} className="hover:text-foreground">
            {t.collections[collection].title}
          </Link>
          {entry.date && (
            <>
              {" · "}
              <time dateTime={entry.date}>{formatDate(lang, entry.date)}</time>
            </>
          )}
        </p>
      }
    />
    </>
  );
}
