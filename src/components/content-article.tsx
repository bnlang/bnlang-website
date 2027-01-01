import type { ReactNode } from "react";

import type { Locale } from "@/lib/i18n";
import type { ContentPage } from "@/lib/pages";

interface ContentArticleProps {
  page: ContentPage;
  locale: Locale;
  notTranslated: string; // the note on a page shown in English
  before?: ReactNode; // above the title (a date)
}

// A page written in Markdown.
export function ContentArticle({ page, locale, notTranslated, before }: ContentArticleProps) {
  return (
    <article lang={page.translated ? locale : "en"} className="mx-auto max-w-6xl px-4 py-14">
      {before}
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{page.title}</h1>
      {!page.translated && (
        <p lang={locale} className="mt-4 rounded-md border border-bd-red/40 bg-bd-red/5 px-4 py-3 text-sm">
          {notTranslated}
        </p>
      )}
      {/* the HTML is made from Markdown in this repo (content/) */}
      <div className="docs-content mt-8" dangerouslySetInnerHTML={{ __html: page.html }} />
    </article>
  );
}
