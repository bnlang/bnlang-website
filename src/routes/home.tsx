import type { Metadata } from "next";

import { HomePage } from "@/components/home/home-page";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { graph, languageAndCompiler, website } from "@/lib/structured-data";
import type { LocaleProps } from "@/routes/locale-route";

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const { lang } = await params;
  return pageMetadata({ locale: lang });
}

export default async function Page({ params }: LocaleProps) {
  const { lang } = await params;
  return (
    <>
      <JsonLd data={graph(website(lang), languageAndCompiler(lang))} />
      <HomePage locale={lang} />
    </>
  );
}
