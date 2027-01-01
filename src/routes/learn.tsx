import type { Metadata } from "next";

import { BookIndex } from "@/components/book/book-index";
import { LEARN } from "@/lib/learn-book";
import { getDictionary } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import type { LocaleProps } from "@/routes/locale-route";

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const { lang } = await params;
  const t = getDictionary(lang).learn;
  return pageMetadata({ locale: lang, path: "learn", title: t.title, description: t.lead });
}

export default async function Page({ params }: LocaleProps) {
  const { lang } = await params;
  return <BookIndex book={LEARN} locale={lang} />;
}
