import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { BOX_LINK, bodyClass, headingClass, ICON, leadClass } from "@/components/home/section";
import { getDictionary } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";
import { getUseCase, USE_CASES, pathOfUseCase } from "@/lib/use-cases";
import type { LocaleProps } from "@/routes/locale-route";

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const { lang } = await params;
  const t = getDictionary(lang).useCases;
  return pageMetadata({ locale: lang, path: "use-cases", title: t.title, description: t.lead });
}

// What Bnlang is good for: a box per use case, each opening its own page. The boxes are those
// of the home page.
export default async function Page({ params }: LocaleProps) {
  const { lang } = await params;
  const t = getDictionary(lang).useCases;
  const cases = await Promise.all(USE_CASES.map(async (c) => ({ ...c, page: await getUseCase(lang, c.slug) })));

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:py-16">
      <h1 className={headingClass(lang)}>{t.title}</h1>
      <p className={cn("mt-4 max-w-3xl", leadClass(lang))}>{t.lead}</p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cases.map(({ slug, icon: Icon, page }) => (
          <li key={slug} lang={page.translated ? lang : "en"}>
            <Link href={pathOfUseCase(lang, slug)} className={BOX_LINK}>
              <span className={ICON}>
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <h2 className="mt-5 text-lg font-semibold">{page.title}</h2>
              <p className={cn("mt-2 flex-1", bodyClass(lang))}>{page.description}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-brand-green">
                {t.read}
                <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
