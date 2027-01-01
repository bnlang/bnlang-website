import type { Metadata } from "next";

import { ShowcaseList } from "@/components/showcase-list";
import { getDictionary } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { getShowcase, showcaseTags } from "@/lib/showcase";
import type { LocaleProps } from "@/routes/locale-route";

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const { lang } = await params;
  const t = getDictionary(lang).showcase;
  return pageMetadata({ locale: lang, path: "showcase", title: t.title, description: t.lead });
}

export default async function Page({ params }: LocaleProps) {
  const { lang } = await params;
  const t = getDictionary(lang).showcase;
  const entries = getShowcase().map((entry) => ({
    title: entry.title,
    link: entry.link,
    summary: typeof entry.summary === "string" ? entry.summary : entry.summary[lang],
    tags: entry.tags,
  }));

  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{t.title}</h1>
      <p className="mt-4 max-w-3xl text-lg text-muted-foreground">{t.lead}</p>
      {entries.length === 0 ? (
        <p className="mt-10 rounded-lg border border-dashed p-8 text-center text-muted-foreground">{t.empty}</p>
      ) : (
        <ShowcaseList entries={entries} tags={showcaseTags(getShowcase())} labels={t} />
      )}
    </div>
  );
}
