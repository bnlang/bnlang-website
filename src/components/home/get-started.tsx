import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getDictionary, localeDigits, localePath, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import { BOX_LINK, bodyClass, GRID, ICON, SECTION, SectionHeading } from "./section";

// Where each step leads, in the order of home.start.steps in locales/.
const PATHS = ["download", "learn", "docs"];

// Getting started: install, learn, build. A real order, so the steps are numbered (in Bangla
// digits on the Bangla page).
export function GetStarted({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).home.start;
  return (
    <section className="border-t bg-muted/30">
      <div className={SECTION}>
      <SectionHeading locale={locale} title={t.title} text={t.text} />
      <ol className={cn(GRID, "md:grid-cols-3")}>
        {t.steps.map((step, i) => (
          <li key={step.title}>
            <Link href={localePath(locale, PATHS[i])} className={BOX_LINK}>
              <span aria-hidden="true" className={cn(ICON, "font-mono text-lg font-bold")}>
                {localeDigits(locale, String(i + 1))}
              </span>
              <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
              <p className={cn("mt-2 flex-1", bodyClass(locale))}>{step.text}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-brand-green">
                {step.link}
                <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </li>
        ))}
      </ol>
      </div>
    </section>
  );
}
