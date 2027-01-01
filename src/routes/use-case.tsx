import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ContentArticle } from "@/components/content-article";
import { JsonLd } from "@/components/json-ld";
import { getDictionary } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { article, breadcrumbs, graph } from "@/lib/structured-data";
import { getUseCase, USE_CASES, pathOfUseCase } from "@/lib/use-cases";
import type { LocaleProps } from "@/routes/locale-route";

export function generateStaticParams() {
  return USE_CASES.map((c) => ({ slug: c.slug }));
}

async function load(params: LocaleProps<{ slug: string }>["params"]) {
  const { lang, slug } = await params;
  if (!USE_CASES.some((c) => c.slug === slug)) notFound();
  return { lang, page: await getUseCase(lang, slug) };
}

export async function generateMetadata({ params }: LocaleProps<{ slug: string }>): Promise<Metadata> {
  const { lang, page } = await load(params);
  return pageMetadata({ locale: lang, path: `use-cases/${page.slug}`, title: page.title, description: page.description });
}

export default async function Page({ params }: LocaleProps<{ slug: string }>) {
  const { lang, page } = await load(params);
  const t = getDictionary(lang);
  const path = `use-cases/${page.slug}`;
  return (
    <>
      <JsonLd
        data={graph(
          article({ locale: lang, path, title: page.title, description: page.description, type: "Article" }),
          breadcrumbs(lang, [
            [t.useCases.title, "use-cases"],
            [page.title, path],
          ]),
        )}
      />
      <div className="mx-auto max-w-6xl px-4 pt-10">
        <Link href={pathOfUseCase(lang)} className="text-sm text-muted-foreground hover:text-foreground">
          ← {t.useCases.title}
        </Link>
      </div>
      <ContentArticle page={page} locale={lang} notTranslated={t.pages.notTranslated} />
    </>
  );
}
