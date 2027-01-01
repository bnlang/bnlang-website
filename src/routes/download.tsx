import type { Metadata } from "next";

import { DownloadPage } from "@/components/download/download-page";
import { getDictionary } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import type { LocaleProps } from "@/routes/locale-route";

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const { lang } = await params;
  return pageMetadata({ locale: lang, path: "download", title: getDictionary(lang).download.title });
}

export default async function Page({ params }: LocaleProps) {
  const { lang } = await params;
  return <DownloadPage locale={lang} />;
}
