import type { Locale } from "@/lib/i18n";

// The language a visitor chose, kept in the browser for their next visit to "/".
const KEY = "bnlang-locale";

export function rememberLocale(locale: Locale): void {
  try {
    localStorage.setItem(KEY, locale);
  } catch {
    // storage turned off: the choice is not kept, which is fine
  }
}

export function rememberedLocale(): Locale | null {
  try {
    const value = localStorage.getItem(KEY);
    return value === "bn" || value === "en" ? value : null;
  } catch {
    return null;
  }
}
