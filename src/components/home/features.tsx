import { Cpu, Languages, Layers, MonitorSmartphone, ShieldCheck, Zap, type LucideIcon } from "lucide-react";

import { getDictionary, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import { BOX, bodyClass, GRID, headingClass, ICON, leadClass, SECTION } from "./section";

// One icon per point, in the order of home.features.items in locales/.
const ICONS: LucideIcon[] = [Languages, Zap, ShieldCheck, MonitorSmartphone, Cpu, Layers];

// Why Bnlang: why it exists, then what a developer gets, a box per point.
export function Features({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).home.features;
  return (
    <section className={SECTION}>
      <div className="max-w-3xl">
        <h2 className={headingClass(locale)}>{t.title}</h2>
        <p className="mt-4 text-xl leading-relaxed font-semibold text-brand-green">{t.heading}</p>
        {t.mission.map((p) => (
          <p key={p} className={cn("mt-5", leadClass(locale))}>
            {p}
          </p>
        ))}
      </div>
      <ul className={GRID}>
        {t.items.map((item, i) => {
          const Icon = ICONS[i];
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
    </section>
  );
}
