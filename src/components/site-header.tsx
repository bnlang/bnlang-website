import Link from "next/link";

import { GitHubIcon } from "@/components/icons/github-icon";
import { LanguageSwitch } from "@/components/language-switch";
import { Logo } from "@/components/logo";
import { MobileNav, type NavItem } from "@/components/mobile-nav";
import { ModeToggle } from "@/components/mode-toggle";
import { ResourcesMenu } from "@/components/resources-menu";
import { SearchDialog } from "@/components/search-dialog";
import { buttonVariants } from "@/components/ui/button";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

export function SiteHeader({ locale, notFound }: { locale: Locale; notFound?: boolean }) {
  const t = getDictionary(locale);
  const items: NavItem[] = [
    { href: localePath(locale, "about"), label: t.nav.about },
    { href: localePath(locale, "learn"), label: t.nav.learn },
    { href: localePath(locale, "docs"), label: t.nav.docs },
    { href: localePath(locale, "showcase"), label: t.nav.showcase },
    { href: localePath(locale, "packages"), label: t.nav.packages },
  ];
  // Under "Resources".
  const resources: NavItem[] = [
    { href: localePath(locale, "tutorial"), label: t.nav.tutorial },
    { href: localePath(locale, "blog"), label: t.nav.blog },
    { href: localePath(locale, "releases"), label: t.nav.releases },
    { href: localePath(locale, "use-cases"), label: t.nav.useCases },
    { href: localePath(locale, "case-studies"), label: t.nav.caseStudies },
  ];
  // On small screens the menu has them all, and the Download button, which is hidden there.
  const mobileItems = [...items, ...resources, { href: localePath(locale, "download"), label: t.nav.download }];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2"
      >
        {t.nav.skipToContent}
      </a>
      <div className="site-width mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
        <div className="flex items-center gap-8">
          <Link href={localePath(locale)} aria-label="Bnlang">
            <Logo width={88} />
          </Link>
          <nav aria-label={t.nav.main} className="hidden md:block">
            <ul className="flex items-center gap-6">
              {items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-brand-green">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <ResourcesMenu label={t.nav.resources} items={resources} />
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <SearchDialog locale={locale} labels={t.search} />
          <a
            href={site.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label={t.nav.github}
            className={buttonVariants({ variant: "outline", size: "icon" })}
          >
            <GitHubIcon className="size-4" />
          </a>
          <LanguageSwitch locale={locale} label={t.language.label} toHome={notFound} />
          <ModeToggle labels={t.theme} />
          <Link
            href={localePath(locale, "download")}
            className={buttonVariants({ variant: "brand", className: "max-md:hidden" })}
          >
            {t.nav.download}
          </Link>
          <MobileNav items={mobileItems} labels={{ open: t.nav.openMenu, close: t.nav.closeMenu }} />
        </div>
      </div>
    </header>
  );
}
