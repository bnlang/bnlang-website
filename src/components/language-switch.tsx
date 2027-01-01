"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, Languages } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { localeAddress, locales, type Locale } from "@/lib/i18n";
import { rememberLocale } from "@/lib/remember-locale";

// Each language's name, in that language.
const NAMES: Record<Locale, string> = { bn: "বাংলা", en: "English" };

interface LanguageSwitchProps {
  locale: Locale;
  label: string; // "Language": the button shows only an icon
  toHome?: boolean; // go to the other language's home page (from a page that does not exist)
}

// A menu of the languages: the same page in each (/download/ ⇄ /en/download/).
export function LanguageSwitch({ locale, label, toHome }: LanguageSwitchProps) {
  const pathname = usePathname();
  const rest = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
  const href = (target: Locale) => localeAddress(target, toHome ? "/" : rest);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={label}
        title={label}
        className={buttonVariants({ variant: "outline", size: "icon" })}
      >
        <Languages />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {locales.map((target) => (
          <DropdownMenuItem
            key={target}
            render={
              <Link
                href={href(target)}
                hrefLang={target}
                lang={target}
                aria-current={target === locale ? "true" : undefined}
                onClick={() => rememberLocale(target)}
              />
            }
          >
            {NAMES[target]}
            {target === locale && <Check className="ml-auto" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
