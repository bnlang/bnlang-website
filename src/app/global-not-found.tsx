import type { Metadata } from "next";
import Link from "next/link";

import { RootDocument } from "@/components/root-document";
import { buttonVariants } from "@/components/ui/button";
import { getDictionary, localePath, locales } from "@/lib/i18n";

// The page for an address with no page; the language is unknown, so it is in both.
export const metadata: Metadata = {
  title: "404 · Bnlang",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <RootDocument locale="bn" notFound>
      <div className="mx-auto grid max-w-4xl gap-12 px-4 py-24 sm:grid-cols-2">
        {locales.map((locale) => {
          const t = getDictionary(locale).notFound;
          return (
            <section key={locale} lang={locale}>
              <p className="font-mono text-sm text-brand-red">404</p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight">{t.title}</h1>
              <p className="mt-3 text-muted-foreground">{t.text}</p>
              <Link href={localePath(locale)} className={buttonVariants({ variant: "brand", className: "mt-6" })}>
                {t.home}
              </Link>
            </section>
          );
        })}
      </div>
    </RootDocument>
  );
}
