import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BookPage } from "@/components/book/book-page";
import { getBookPage, isWritten } from "@/lib/book";
import { LEARN } from "@/lib/learn-book";
import { pageMetadata } from "@/lib/metadata";
import type { LocaleProps } from "@/routes/locale-route";

export function generateStaticParams() {
  return LEARN.slugs.map((slug) => ({ slug: slug.split("/") }));
}

async function pageParams(params: LocaleProps<{ slug: string[] }>["params"]) {
  const { lang, slug: parts } = await params;
  const slug = parts.join("/");
  if (!isWritten(LEARN, slug)) notFound();
  return { lang, slug };
}

export async function generateMetadata({ params }: LocaleProps<{ slug: string[] }>): Promise<Metadata> {
  const { lang, slug } = await pageParams(params);
  const page = await getBookPage(LEARN, lang, slug);
  return pageMetadata({ locale: lang, path: `learn/${slug}`, title: page.title, description: page.description });
}

export default async function Page({ params }: LocaleProps<{ slug: string[] }>) {
  const { lang, slug } = await pageParams(params);
  return <BookPage book={LEARN} locale={lang} slug={slug} />;
}
