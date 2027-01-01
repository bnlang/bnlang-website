import type { Metadata } from "next";

import { getDictionary, localePath, locales, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

interface PageMeta {
  locale: Locale;
  path?: string; // the page, without the language: "download"
  title?: string; // the page's own title; the site's name is added
  description?: string;
  article?: { published?: string }; // a dated page: a post, a tutorial
}

// The picture shown when a page is shared (public/og_image.jpg).
export const OG_IMAGE = { url: "/og_image.jpg", width: 1200, height: 630, alt: "Bnlang" };

// A page's title, description, address, its address in the other language, and how it looks
// when shared.
export function pageMetadata({ locale, path = "", title, description, article }: PageMeta): Metadata {
  const t = getDictionary(locale);
  const languages = Object.fromEntries(locales.map((l) => [l, localePath(l, path)]));
  const fullTitle = title ? `${title} · Bnlang` : t.meta.title;
  const text = description || t.meta.description;
  return {
    metadataBase: new URL(site.url),
    title: fullTitle,
    description: text,
    applicationName: site.name,
    alternates: {
      canonical: localePath(locale, path),
      languages: { ...languages, "x-default": localePath("bn", path) },
    },
    openGraph: {
      siteName: site.name,
      title: fullTitle,
      description: text,
      url: localePath(locale, path),
      locale: locale === "bn" ? "bn_BD" : "en_US",
      alternateLocale: locale === "bn" ? "en_US" : "bn_BD",
      images: [OG_IMAGE],
      ...(article ? { type: "article", publishedTime: article.published } : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: text, images: [OG_IMAGE.url] },
    robots: { index: true, follow: true },
    icons: { icon: "/favicon.png" },
  };
}
