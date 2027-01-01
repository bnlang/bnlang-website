import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Cpu,
  Download,
  FileCode,
  Hammer,
  Languages,
  Layers,
  Lightbulb,
  Mail,
  Package,
  Repeat,
  ShieldCheck,
  Zap,
  type LucideIcon,
} from "lucide-react";

import { CodeBlock } from "@/components/code-block";
import { HeroKeywords } from "@/components/home/hero-keywords";
import { BOX, BOX_LINK, bodyClass, GRID, ICON, leadClass, SECTION, SectionHeading } from "@/components/home/section";
import { FAMILIES } from "@/components/home/targets";
import { GitHubIcon } from "@/components/icons/github-icon";
import { buttonVariants } from "@/components/ui/button";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import { getLatestRelease, getReleases } from "@/lib/releases";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

// The same program in both languages, for "Why Bnlang".
const ENGLISH = `function main() {
    let names = ["Mina", "Raju"]
    for name in names {
        println("Hello, {name}!")
    }
}`;

const BANGLA = `ফাংশন main() {
    ধরি নামগুলো = ["মিনা", "রাজু"]
    প্রতি নাম মধ্যে নামগুলো {
        লাইনলিখুন("হ্যালো, {নাম}!")
    }
}`;

// One icon per item, in the order of the items in locales/.
const PRINCIPLES: LucideIcon[] = [Languages, Zap, ShieldCheck, Package];
const MADE: LucideIcon[] = [Repeat, Layers, Hammer, Cpu];
const NEXT: { icon: LucideIcon; path: string }[] = [
  { icon: Lightbulb, path: "learn" },
  { icon: BookOpen, path: "docs/introduction" },
  { icon: FileCode, path: "use-cases" },
  { icon: Download, path: "download" },
];

// The about page: what Bnlang is, why it exists, how it is made, and who makes it.
export async function AboutPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).about;
  const latest = getLatestRelease();
  const systems = new Set(latest.files.map((f) => `${f.system}-${f.arch}`)).size;
  const facts: [string, string][] = [
    [t.facts.latest, latest.version],
    [t.facts.releases, String(getReleases().length)],
    [t.facts.systems, String(systems)],
    [t.facts.mcu, String(FAMILIES.length)],
  ];
  const [before, after] = t.people.text.split("{name}");

  return (
    <>
      <section className="relative isolate border-b">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-bd-green/[0.05] dark:bg-bd-green/[0.14]" />
        <HeroKeywords />
        <div className="mx-auto max-w-3xl px-4 py-16 text-center md:py-20">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{t.title}</h1>
          <p className={cn("mx-auto mt-5 max-w-2xl text-muted-foreground", leadClass(locale))}>{t.lead}</p>
        </div>
        <dl className="mx-auto grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-t-xl border border-b-0 bg-border sm:grid-cols-4">
          {facts.map(([label, value]) => (
            <div key={label} className="bg-background px-4 py-5 text-center">
              <dd className="font-mono text-2xl font-bold text-brand-green">{value}</dd>
              <dt className="mt-1 text-sm text-muted-foreground">{label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className={SECTION}>
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading locale={locale} title={t.why.title} />
            <p className={cn("mt-5", bodyClass(locale))}>{t.why.text1}</p>
            <p className={cn("mt-4", bodyClass(locale))}>{t.why.text2}</p>
          </div>
          <div className="grid gap-4">
            {[
              [t.why.english, ENGLISH],
              [t.why.bangla, BANGLA],
            ].map(([label, code]) => (
              <figure key={label} className="min-w-0">
                <figcaption className="mb-2 text-sm font-medium text-muted-foreground">{label}</figcaption>
                <CodeBlock code={code} lang="bnl" dark />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y bg-muted/30">
        <div className={SECTION}>
          <SectionHeading locale={locale} title={t.principles.title} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.principles.items.map((item, i) => {
              const Icon = PRINCIPLES[i];
              return (
                <li key={item.title} className={BOX}>
                  <span className={ICON}>
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
                  <p className={cn("mt-2", bodyClass(locale))}>{item.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className={SECTION}>
        <SectionHeading locale={locale} title={t.made.title} text={t.made.text} />
        <ul className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {t.made.items.map((item, i) => {
            const Icon = MADE[i];
            return (
              <li key={item.title} className="flex gap-4">
                <span className={ICON}>
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className={cn("mt-1", bodyClass(locale))}>{item.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="border-y bg-muted/30">
        <div className={cn(SECTION, "grid gap-6 lg:grid-cols-2")}>
          <div className={BOX}>
            <h2 className="text-2xl font-bold">{t.open.title}</h2>
            <p className={cn("mt-3", bodyClass(locale))}>{t.open.text}</p>
            <ul className="mt-5 divide-y rounded-lg border bg-background">
              {t.open.repos.map((repo) => (
                <li key={repo.name}>
                  <a
                    href={`${site.links.github}/${repo.name}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 px-4 py-3 text-sm transition-colors hover:bg-muted/50"
                  >
                    <GitHubIcon aria-hidden="true" className="size-4 shrink-0" />
                    <span className="font-mono font-medium">{repo.name}</span>
                    <span className="text-muted-foreground">{repo.text}</span>
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={site.links.github}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({ variant: "outline", className: "mt-5 self-start" })}
            >
              <GitHubIcon aria-hidden="true" className="size-4" />
              {t.open.all}
            </a>
          </div>

          <div className={BOX}>
            <h2 className="text-2xl font-bold">{t.people.title}</h2>
            <p className={cn("mt-3", bodyClass(locale))}>
              {before}
              <a href={site.author.url} target="_blank" rel="noreferrer" className="font-semibold text-brand-green underline-offset-4 hover:underline">
                {site.author.name}
              </a>
              {after}
            </p>
            <p className={cn("mt-4", bodyClass(locale))}>{t.people.contact}</p>
            <div className="mt-auto pt-5">
              <a href={site.links.email} className={buttonVariants({ variant: "brand" })}>
                <Mail aria-hidden="true" className="size-4" />
                {t.people.email}
              </a>
              <p className="mt-3 font-mono text-sm text-muted-foreground">{site.links.email.replace("mailto:", "")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className={SECTION}>
        <SectionHeading locale={locale} title={t.next.title} />
        <ul className={cn(GRID, "lg:grid-cols-4")}>
          {t.next.items.map((item, i) => {
            const { icon: Icon, path } = NEXT[i];
            return (
              <li key={item.title}>
                <Link href={localePath(locale, path)} className={BOX_LINK}>
                  <span className={ICON}>
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <h3 className="mt-5 flex items-center gap-1 text-lg font-semibold">
                    {item.title}
                    <ArrowRight aria-hidden="true" className="size-4 text-brand-green transition-transform group-hover:translate-x-0.5" />
                  </h3>
                  <p className={cn("mt-2", bodyClass(locale))}>{item.text}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
