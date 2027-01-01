import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

// The type of the home page's sections. Bangla gets taller lines and no tightened letter
// spacing: its joined letters need the room.
export function headingClass(locale: Locale) {
  return cn("text-3xl font-bold sm:text-4xl", locale === "en" ? "leading-tight tracking-tight" : "leading-snug");
}

export function leadClass(locale: Locale) {
  return cn("text-lg text-foreground/80", locale === "en" ? "leading-8" : "leading-9");
}

export function bodyClass(locale: Locale) {
  return cn("text-base text-foreground/80", locale === "en" ? "leading-7" : "leading-8");
}

// The spacing and the boxes every home section shares.
export const SECTION = "mx-auto max-w-7xl px-4 py-14 sm:py-16";
export const GRID = "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3";
export const BOX = "flex h-full flex-col rounded-xl border bg-card p-6";
// a box that is a link
export const BOX_LINK = cn(
  BOX,
  "group transition-colors outline-none hover:border-brand-green/50 focus-visible:ring-2 focus-visible:ring-brand-green",
);
export const ICON = "grid size-10 shrink-0 place-items-center rounded-lg bg-bd-green/10 text-brand-green dark:bg-bd-green/25";

// A section's heading and the line under it.
export function SectionHeading({ locale, title, text }: { locale: Locale; title: string; text?: string }) {
  return (
    <div className="max-w-2xl">
      <h2 className={headingClass(locale)}>{title}</h2>
      {text && <p className={cn("mt-4", leadClass(locale))}>{text}</p>}
    </div>
  );
}
