import Link from "next/link";
import { Cpu, Globe } from "lucide-react";
import type { ComponentType, SVGProps } from "react";

import { AppleIcon, LinuxIcon, WindowsIcon } from "@/components/icons/os-icons";

import { getDictionary, localePath, type Locale } from "@/lib/i18n";

// Where a Bnlang program runs, right under the hero: a card per place, with what exactly is
// supported there; each leads to its page.
export function RunsOn({ locale }: { locale: Locale }) {
  const home = getDictionary(locale).home;
  const t = home.runsOn;
  const places: { name: string; detail: string; path: string; icon: ComponentType<SVGProps<SVGSVGElement>> }[] = [
    { name: home.install.windows, detail: "x64, x86", path: "download", icon: WindowsIcon },
    { name: home.install.macos, detail: "Apple silicon, Intel", path: "download", icon: AppleIcon },
    { name: home.install.linux, detail: "x64, x86, arm64", path: "download", icon: LinuxIcon },
    { name: "WebAssembly", detail: t.wasm, path: "docs/guides/webassembly", icon: Globe },
    { name: t.microcontrollers, detail: "Arduino, ESP32, Pico, STM32", path: "docs/guides/microcontrollers", icon: Cpu },
  ];
  return (
    <section className="border-b bg-bd-green/[0.05] dark:bg-bd-green/[0.14]">
      {/* the hero's faint green, so the two read as one */}
      <div className="mx-auto max-w-7xl px-4 pt-2 pb-12">
        <h2 className="sr-only">{t.title}</h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {places.map(({ name, detail, path, icon: Icon }) => (
            <li key={name} className="last:col-span-2 sm:last:col-span-1">
              <Link
                href={localePath(locale, path)}
                className="group flex h-full items-center gap-3 rounded-xl border bg-background px-3.5 py-3 transition-colors outline-none hover:border-brand-green/40 focus-visible:ring-2 focus-visible:ring-brand-green"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-muted transition-colors group-hover:bg-bd-green/10">
                  <Icon aria-hidden="true" className="size-5 text-brand-green" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-foreground">{name}</span>
                  <span className="block truncate text-xs text-muted-foreground">{detail}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
