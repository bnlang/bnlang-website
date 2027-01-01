import type { ReactNode } from "react";
import Link from "next/link";

import { GitHubIcon } from "@/components/icons/github-icon";
import { EmailIcon, FacebookIcon, LinkedInIcon, YouTubeIcon } from "@/components/icons/social-icons";
import { Logo } from "@/components/logo";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const AUTHOR = site.author;

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const page = (slug: string) => localePath(locale, slug);
  const columns = [
    {
      title: t.footer.start,
      links: [
        { label: t.footer.learn, href: page("learn") },
        { label: t.nav.docs, href: page("docs") },
        { label: t.footer.tutorial, href: page("tutorial") },
        { label: t.nav.download, href: page("download") },
      ],
    },
    {
      title: t.footer.project,
      links: [
        { label: t.footer.packages, href: page("packages") },
        { label: t.footer.showcase, href: page("showcase") },
        { label: t.footer.blog, href: page("blog") },
        { label: "GitHub", href: site.links.github },
      ],
    },
    {
      title: t.footer.about,
      links: [
        { label: t.footer.about, href: page("about") },
        { label: t.footer.useCases, href: page("use-cases") },
        { label: t.footer.caseStudies, href: page("case-studies") },
      ],
    },
  ];
  const legal = [
    { label: t.footer.terms, href: page("terms") },
    { label: t.footer.privacy, href: page("privacy") },
    { label: t.footer.copyright, href: page("copyright") },
  ];
  const social = [
    { label: "GitHub", href: site.links.github, Icon: GitHubIcon },
    { label: t.footer.facebook, href: site.links.facebook, Icon: FacebookIcon },
    { label: t.footer.youtube, href: site.links.youtube, Icon: YouTubeIcon },
    { label: t.footer.linkedin, href: site.links.linkedin, Icon: LinkedInIcon },
    { label: t.footer.email, href: site.links.email, Icon: EmailIcon },
  ];
  const [madeBefore, madeAfter] = t.footer.made.split("{name}"); // the name is a link

  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 px-4 py-14 sm:grid-cols-3 lg:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))]">
        <div className="col-span-2 sm:col-span-3 lg:col-span-1">
          <Logo width={96} />
          <p className="mt-4 max-w-sm leading-relaxed text-foreground/75">{t.footer.description}</p>
          <ul className="mt-6 flex gap-2">
            {social.map(({ label, href, Icon }) => (
              <li key={href}>
                <FooterLink
                  href={href}
                  label={label}
                  className="grid size-9 place-items-center rounded-lg border bg-background text-foreground/70 hover:border-brand-green/40 hover:text-brand-green"
                >
                  <Icon className="size-4" />
                </FooterLink>
              </li>
            ))}
          </ul>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <h2 className="text-sm font-semibold">{column.title}</h2>
            <ul className="mt-4 space-y-2.5 text-[15px] text-foreground/70">
              {column.links.map((link) => (
                <li key={link.href}>
                  <FooterLink href={link.href} className="hover:text-brand-green">
                    {link.label}
                  </FooterLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>
            © 2026 Bnlang · {madeBefore}
            <a href={AUTHOR.url} className="underline-offset-4 hover:underline" target="_blank" rel="noreferrer">
              {AUTHOR.name}
            </a>
            {madeAfter}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {legal.map((link) => (
              <li key={link.href}>
                <FooterLink href={link.href} className="hover:text-foreground">
                  {link.label}
                </FooterLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

// A link of the footer; `label` names it when its content is only an icon.
function FooterLink({
  href,
  label,
  className,
  children,
}: {
  href: string;
  label?: string;
  className?: string;
  children: ReactNode;
}) {
  className = cn("transition-colors", className);
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className} aria-label={label} title={label}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      className={className}
      aria-label={label}
      title={label}
      {...(href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noreferrer" })}
    >
      {children}
    </a>
  );
}
