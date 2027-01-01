import Link from "next/link";
import { ArrowLeftRight, Cpu, LockOpen, ShieldCheck } from "lucide-react";

import { CodeBlock } from "@/components/code-block";
import { CodeTabs } from "@/components/code-tabs";
import { BuildBoards, BuildTargets } from "@/components/home/build-targets";
import { HeroKeywords } from "@/components/home/hero-keywords";
import { HeroSlider } from "@/components/home/hero-slider";
import { InstallCommand } from "@/components/home/install-command";
import { GitHubIcon } from "@/components/icons/github-icon";
import { buttonVariants } from "@/components/ui/button";
import { readContent } from "@/lib/content";
import { format, getDictionary, localeDigits, localePath, type Locale } from "@/lib/i18n";
import { getLatestRelease } from "@/lib/releases";
import { site } from "@/lib/site";

// The windows on the right: the code, installing bnl, and building for other systems and boards.
const WINDOW = "h-full overflow-hidden rounded-xl border border-white/10 bg-[#0d1117]";

export async function Hero({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  // the same program in Bangla, in English, and in both at once
  const [bangla, english, mixed] = await Promise.all([
    readContent("examples/home.bangla.bnl"),
    readContent("examples/home.bnl"),
    readContent("examples/home.mixed.bnl"),
  ]);
  const tabs = [
    { value: "bn", label: t.code.bangla, lang: "bn", code: bangla },
    { value: "en", label: t.code.english, lang: "en", code: english },
    { value: "mixed", label: t.code.mixed, lang: undefined, code: mixed },
  ];
  const version = localeDigits(locale, getLatestRelease().version);
  const code = (
    <CodeTabs
      window
      className={WINDOW}
      tabs={await Promise.all(
        tabs.map(async (tab) => ({
          value: tab.value,
          label: tab.label,
          lang: tab.lang,
          content: <CodeBlock code={tab.code} lang="bnl" dark className="rounded-none border-0" />,
        })),
      )}
    />
  );
  const install = <InstallCommand locale={locale} className={WINDOW} />;
  const build = <BuildTargets locale={locale} className={WINDOW} />;
  const boards = <BuildBoards locale={locale} className={WINDOW} />;

  return (
    <section className="relative isolate">
      {/* a faint green over the whole hero */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-bd-green/[0.05] dark:bg-bd-green/[0.14]" />
      <HeroKeywords />
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pt-14 pb-16 md:pt-20 lg:grid-cols-2 lg:gap-14">
        <div className="min-w-0">
          <p className="inline-flex rounded-full border border-brand-green px-3 py-1 text-sm text-brand-green">
            {t.home.badge}
          </p>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
            <span className="text-brand-green">{t.home.titleStart}</span>{" "}
            <span className="text-brand-red">{t.home.titleEnd}</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{t.home.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={localePath(locale, "download")} className={buttonVariants({ variant: "brand", size: "lg" })}>
              {t.home.download}
            </Link>
            <a
              href={site.links.github}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              <GitHubIcon className="size-4" />
              {t.home.github}
            </a>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-foreground/80">
            {[
              { icon: LockOpen, text: t.home.points.open },
              { icon: Cpu, text: t.home.points.machine },
              { icon: ArrowLeftRight, text: t.home.points.cross },
              { icon: ShieldCheck, text: t.home.points.safe },
            ].map(({ icon: Icon, text }) => (
              <li key={text} className="inline-flex items-center gap-1.5">
                <Icon aria-hidden="true" className="size-4 text-brand-green" />
                {text}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted-foreground">{format(t.home.latest, { version })}</p>
        </div>

        <div className="min-w-0">
          <HeroSlider
            showLabel={t.home.slides.show}
            slides={[
              { label: t.home.slides.code, content: code },
              { label: t.home.slides.install, content: install },
              { label: t.home.slides.build, content: build, duration: 13000 },
              { label: t.home.slides.boards, content: boards, duration: 11500 },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
