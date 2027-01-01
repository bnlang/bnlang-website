import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { AboutPage } from "@/components/about-page";
import { ContentArticle } from "@/components/content-article";
import { EntryList } from "@/components/entry-list";
import { JsonLd } from "@/components/json-ld";
import { COLLECTIONS, entryPath, isCollection } from "@/lib/collections";
import { getDictionary, localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { aboutPage, breadcrumbs, graph } from "@/lib/structured-data";
import { contentSlugs, getContentPage } from "@/lib/pages";
import type { LocaleProps } from "@/routes/locale-route";

// One address level under the language: the pages of content/pages/ (about, terms, ...)
// and the collections (blog, tutorial, case studies).
function names(): string[] {
  return [...contentSlugs("pages"), ...COLLECTIONS];
}

export function generateStaticParams() {
  return names().map((page) => ({ page }));
}

async function load(params: LocaleProps<{ page: string }>["params"]) {
  const { lang, page } = await params;
  if (!names().includes(page)) notFound();
  return { lang, page };
}

export async function generateMetadata({ params }: LocaleProps<{ page: string }>): Promise<Metadata> {
  const { lang, page } = await load(params);
  if (isCollection(page)) {
    const c = getDictionary(lang).collections[page];
    const meta = pageMetadata({ locale: lang, path: page, title: c.title, description: c.lead });
    return { ...meta, alternates: { ...meta.alternates, types: { "application/rss+xml": entryPath(page, lang) + "rss.xml" } } };
  }
  const content = await getContentPage("pages", lang, page, (l, s) => localePath(l, s));
  return pageMetadata({ locale: lang, path: page, title: content.title, description: content.description });
}

export default async function Page({ params }: LocaleProps<{ page: string }>) {
  const { lang, page } = await load(params);
  if (isCollection(page)) return <EntryList collection={page} locale={lang} />;
  const content = await getContentPage("pages", lang, page, (l, s) => localePath(l, s));
  if (page === "about") {
    return (
      <>
        <JsonLd
          data={graph(
            aboutPage(lang, { title: content.title, description: content.description }),
            breadcrumbs(lang, [[content.title, "about"]]),
          )}
        />
        <AboutPage locale={lang} />
      </>
    );
  }
  return <ContentArticle page={content} locale={lang} notTranslated={getDictionary(lang).pages.notTranslated} />;
}
