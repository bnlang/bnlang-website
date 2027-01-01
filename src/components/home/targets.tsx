import { Cpu, Globe, type LucideIcon } from "lucide-react";
import type { ComponentType, SVGProps } from "react";

import { AppleIcon, LinuxIcon, WindowsIcon } from "@/components/icons/os-icons";
import { getDictionary, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import { BOX, bodyClass, ICON, SECTION, SectionHeading } from "./section";

type Icon = ComponentType<SVGProps<SVGSVGElement>> | LucideIcon;

// The compiler's targets (bnl's docs/language/tools.md and microcontrollers.md), by system.
const SYSTEMS: { name: "windows" | "linux" | "macos" | "wasm"; icon: Icon; targets: [string, string][] }[] = [
  { name: "windows", icon: WindowsIcon, targets: [["x86_64-windows", "x64"], ["x86-windows", "x86"]] },
  {
    name: "linux",
    icon: LinuxIcon,
    targets: [["x86_64-linux", "x64"], ["x86-linux", "x86"], ["arm64-linux", "ARM64, Raspberry Pi 4/5"]],
  },
  { name: "macos", icon: AppleIcon, targets: [["arm64-macos", "Apple silicon"], ["x86_64-macos", "Intel"]] },
  { name: "wasm", icon: Globe, targets: [["wasm32-wasi", "WASI, web pages"]] },
];

// The processor families, each with chips built on it.
export const FAMILIES: [string, string, string][] = [
  ["thumbv6m-none", "Cortex-M0, M0+", "RP2040, STM32F0"],
  ["thumbv7m-none", "Cortex-M3", "STM32F1"],
  ["thumbv7em-none", "Cortex-M4, M7", "STM32F4, nRF52"],
  ["thumbv8m.main-none", "Cortex-M33", "RP2350, STM32U5"],
  ["riscv32imc-none", "RISC-V 32", "ESP32-C3"],
  ["riscv32imac-none", "RISC-V 32, atomics", "ESP32-C6, ESP32-H2"],
  ["riscv32ec-none", "RISC-V 32, 16 registers", "CH32V003"],
  ["avr-none", "AVR 8-bit", "Arduino Uno, Nano"],
];

function Target({ target, detail }: { target: string; detail: string }) {
  return (
    <li className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 border-t py-2 first:border-t-0 first:pt-0">
      <code className="font-mono text-sm font-medium text-brand-green">{target}</code>
      <span className="text-sm text-muted-foreground">{detail}</span>
    </li>
  );
}

// Every target, grouped: the operating systems (and WebAssembly), then the microcontrollers.
export function Targets({ locale }: { locale: Locale }) {
  const home = getDictionary(locale).home;
  const t = home.targets;
  const names = { windows: home.install.windows, linux: home.install.linux, macos: home.install.macos, wasm: "WebAssembly" };
  return (
    <section className={SECTION}>
      <SectionHeading locale={locale} title={t.title} text={t.text} />
      <h3 className="mt-10 text-lg font-semibold">{t.systems}</h3>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SYSTEMS.map(({ name, icon: Icon, targets }) => (
          <li key={name} className={BOX}>
            <div className="flex items-center gap-3">
              <span className={ICON}>
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <span className="text-lg font-semibold">{names[name]}</span>
            </div>
            <ul className="mt-5">
              {targets.map(([target, detail]) => (
                <Target key={target} target={target} detail={detail} />
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <h3 className="mt-10 flex items-center gap-2 text-lg font-semibold">
        <Cpu aria-hidden="true" className="size-5 text-brand-green" />
        {t.mcu}
      </h3>
      <p className={cn("mt-2 max-w-2xl", bodyClass(locale))}>{t.mcuText}</p>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FAMILIES.map(([target, processor, chips]) => (
          <li key={target} className={cn(BOX, "p-5")}>
            <code className="font-mono text-sm font-medium text-brand-green">{target}</code>
            <span className="mt-2 font-semibold">{processor}</span>
            <span className="mt-1 text-sm text-muted-foreground">
              {t.examples} {chips}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
