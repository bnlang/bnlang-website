import en from "../../locales/en.json";
import bn from "../../locales/bn.json";

export const locales = ["bn", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "bn";

// The English texts define the shape; the Bangla ones must have the same keys.
export type Dictionary = typeof en;
const dictionaries: Record<Locale, Dictionary> = { bn, en };

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function otherLocale(locale: Locale): Locale {
  return locale === "bn" ? "en" : "bn";
}

// The address of a page in a language: Bangla at the root, English under /en/.
// localePath("bn", "download") is "/download/", localePath("en", "download") "/en/download/".
export function localePath(locale: Locale, path = ""): string {
  const rest = path.replace(/^\/+|\/+$/g, "");
  return localeAddress(locale, rest ? `/${rest}/` : "/");
}

// An address of the site, written from its root ("/download/#linux"), in a language.
export function localeAddress(locale: Locale, address: string): string {
  return locale === defaultLocale ? address : `/${locale}${address}`;
}


// A text with {name} places filled in.
export function format(text: string, values: Record<string, string>): string {
  return text.replace(/\{(\w+)\}/g, (all, key: string) => values[key] ?? all);
}

const BANGLA_DIGITS = "০১২৩৪৫৬৭৮৯";

// Numbers in a language's digits: "0.14.0" in Bangla is "০.১৪.০".
export function localeDigits(locale: Locale, text: string): string {
  if (locale !== "bn") return text;
  return text.replace(/[0-9]/g, (d) => BANGLA_DIGITS[Number(d)]);
}

// "28 December 2026" / "২৮ ডিসেম্বর ২০২৬"
export function formatDate(locale: Locale, isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  return new Intl.DateTimeFormat(locale === "bn" ? "bn-BD" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
