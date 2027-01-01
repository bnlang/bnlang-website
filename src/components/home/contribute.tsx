import Link from "next/link";
import { BookOpen, Bug, Code, Package, type LucideIcon } from "lucide-react";

import { GitHubIcon } from "@/components/icons/github-icon";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

import { headingClass } from "./section";

// The end of the home page: how to help build Bnlang, on the flag's green.
export function Contribute({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).home.contribute;
  // in the order of home.contribute.items in locales/
  const ways: { icon: LucideIcon; href: string; external: boolean }[] = [
    { icon: Code, href: site.links.source, external: true },
    { icon: Bug, href: `${site.links.source}/issues`, external: true },
    { icon: Package, href: localePath(locale, "packages"), external: false },
    { icon: BookOpen, href: site.links.website, external: true },
  ];
  return (
    <section className="bg-bd-green text-white dark:bg-[#00422e]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:py-16 lg:grid-cols-2 lg:items-center lg:gap-14">
        <div>
          <h2 className={headingClass(locale)}>{t.title}</h2>
          <p className={cn("mt-5 max-w-xl text-lg text-white/90", locale === "en" ? "leading-8" : "leading-9")}>{t.text}</p>
          <a
            href={site.links.github}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex h-11 items-center gap-2 rounded-md bg-white px-5 font-medium text-bd-green transition-colors outline-none hover:bg-white/90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-bd-green"
          >
            <GitHubIcon className="size-4" />
            {t.github}
          </a>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {t.items.map((item, i) => {
            const { icon: Icon, href, external } = ways[i];
            const body = (
              <>
                <span className="grid size-10 place-items-center rounded-lg bg-white/10 transition-colors group-hover:bg-[#f42a41]">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <span className="mt-5 block text-lg font-semibold">{item.title}</span>
                <span className={cn("mt-2 block text-white/85", locale === "en" ? "leading-7" : "leading-8")}>{item.text}</span>
              </>
            );
            const className =
              "group flex h-full flex-col rounded-xl border border-white/15 bg-white/[0.06] p-6 transition-colors outline-none hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white";
            return (
              <li key={item.title}>
                {external ? (
                  <a href={href} target="_blank" rel="noreferrer" className={className}>
                    {body}
                  </a>
                ) : (
                  <Link href={href} className={className}>
                    {body}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
