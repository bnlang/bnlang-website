import Link from "next/link";
import { ArrowRight, Cpu, Globe, Puzzle, Server, SquareTerminal, Workflow, type LucideIcon } from "lucide-react";

import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import { BOX_LINK, bodyClass, GRID, ICON, SECTION, SectionHeading } from "./section";

// One icon and guide per use case, in the order of home.developers.items in locales/.
const SHOWN: { icon: LucideIcon; guide: string }[] = [
  { icon: SquareTerminal, guide: "docs/guides/tools" },
  { icon: Server, guide: "docs/guides/foundation" },
  { icon: Workflow, guide: "docs/guides/foundation" },
  { icon: Cpu, guide: "docs/guides/microcontrollers" },
  { icon: Globe, guide: "docs/guides/webassembly" },
  { icon: Puzzle, guide: "docs/guides/ffi" },
];

// What a developer builds with Bnlang; each leads to its guide.
export function Developers({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).home.developers;
  return (
    <section className="border-y bg-muted/30">
      <div className={SECTION}>
        <SectionHeading locale={locale} title={t.title} text={t.text} />
        <ul className={GRID}>
          {t.items.map((item, i) => {
            const { icon: Icon, guide } = SHOWN[i];
            return (
              <li key={item.title}>
                <Link
                  href={localePath(locale, guide)}
                  className={BOX_LINK}
                >
                  <span className={ICON}>
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
                  <p className={cn("mt-2 flex-1", bodyClass(locale))}>{item.text}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-brand-green">
                    {t.more}
                    <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
