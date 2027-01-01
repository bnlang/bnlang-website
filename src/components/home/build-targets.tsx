import { BuildTerminal, type BuildRow } from "@/components/home/build-terminal";
import { getDictionary, localeDigits, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

// The sizes below are measured: rebuild and measure again when the examples or the compiler
// change much.

// content/examples/home.bnl, built with `bnl build --release --target ...` for every system.
const SYSTEMS: { target: string; file: string; system: "windows" | "linux" | "macos" | "wasm"; arch: string; size: string }[] = [
  { target: "x86_64-windows", file: "main.exe", system: "windows", arch: "x64", size: "12.5 KB" },
  { target: "x86-windows", file: "main.exe", system: "windows", arch: "x86", size: "11.0 KB" },
  { target: "x86_64-linux", file: "main", system: "linux", arch: "x64", size: "11.8 KB" },
  { target: "x86-linux", file: "main", system: "linux", arch: "x86", size: "8.9 KB" },
  { target: "arm64-linux", file: "main", system: "linux", arch: "ARM64", size: "11.1 KB" },
  { target: "arm64-macos", file: "main", system: "macos", arch: "Apple silicon", size: "49.5 KB" },
  { target: "x86_64-macos", file: "main", system: "macos", arch: "Intel", size: "17.0 KB" },
  { target: "wasm32-wasi", file: "main.wasm", system: "wasm", arch: "WASI", size: "5.8 KB" },
];

// The examples/blink folder of each chip package, built with `bnl build --release --target ...`.
// A .uf2 file holds 256 bytes of program in each 512-byte block.
const BOARDS: { target: string; file: string; board: string; size: string }[] = [
  { target: "rp2040", file: "blink.uf2", board: "Raspberry Pi Pico", size: "5.0 KB" },
  { target: "rp2350", file: "blink.uf2", board: "Raspberry Pi Pico 2", size: "4.0 KB" },
  { target: "esp32c3", file: "blink.bin", board: "ESP32-C3", size: "1.5 KB" },
  { target: "stm32f411", file: "blink.bin", board: "STM32F411 BlackPill", size: "1.5 KB" },
  { target: "stm32f103", file: "blink.bin", board: "STM32F103 Blue Pill", size: "1.6 KB" },
  { target: "atmega328p", file: "blink.bin", board: "Arduino Uno, Nano", size: "846 B" },
  { target: "ch32v003", file: "blink.bin", board: "CH32V003", size: "1.5 KB" },
];

type Props = { locale: Locale; className?: string };

// One program built for every system bnl runs on, from one computer.
export function BuildTargets({ locale, className }: Props) {
  const t = getDictionary(locale).home;
  const names = { windows: t.install.windows, linux: t.install.linux, macos: t.install.macos, wasm: "WebAssembly" };
  const rows = SYSTEMS.map((r) => ({
    command: `bnl build --release --target ${r.target} main.bnl`,
    file: r.file,
    system: `${names[r.system]} ${r.arch}`,
    size: localeDigits(locale, r.size),
  }));
  return <BuildWindow title={t.build.title} note={t.build.note} rows={rows} className={className} />;
}

// Firmware for a board of each chip package, from the same computer.
export function BuildBoards({ locale, className }: Props) {
  const t = getDictionary(locale).home;
  const rows = BOARDS.map((r) => ({
    command: `bnl build --release --target ${r.target}`,
    file: r.file,
    system: r.board,
    size: localeDigits(locale, r.size),
  }));
  return <BuildWindow title={t.boards.title} note={t.boards.note} rows={rows} className={className} />;
}

function BuildWindow({ title, note, rows, className }: { title: string; note: string; rows: BuildRow[]; className?: string }) {
  return (
    <div className={cn("flex flex-col", className)}>
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-2.5">
        <span aria-hidden="true" className="hidden gap-1.5 sm:flex">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
        </span>
        <span className="text-sm font-bold text-[#f26b5f]">{title}</span>
      </div>
      <div className="flex flex-1 flex-col p-5 font-mono text-[13px] leading-6 sm:text-sm">
        <BuildTerminal rows={rows} />
        <p className="mt-3 font-sans text-xs text-neutral-500">{note}</p>
      </div>
    </div>
  );
}
