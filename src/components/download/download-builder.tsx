"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import { Download } from "lucide-react";

import { CopyButton } from "@/components/copy-button";
import { ShellCommand } from "@/components/home/shell-command";
import { AppleIcon, LinuxIcon, WindowsIcon } from "@/components/icons/os-icons";
import { buttonVariants } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

export type SystemKey = "windows" | "linux" | "macos";

export interface BuildFile {
  system: SystemKey;
  arch: string;
  name: string;
  size: string; // as the page shows it
  sha256: string;
  url: string;
}

interface Texts {
  version: string;
  systems: Record<SystemKey, string>;
  archs: Record<string, string>;
  requirements: Record<SystemKey, string>;
  quick: Record<SystemKey, string> & { cmd: string };
  noQuick: string;
  install: { title: string; check: string } & Record<SystemKey, string>;
  build: { title: string; system: string; arch: string; button: string; notes: string; all: string };
  terminal: { title: string; window: Record<SystemKey, string> };
  details: { title: string; file: string; size: string; url: string; sha256: string; requirements: string };
  code: { copy: string; copied: string };
}

interface DownloadBuilderProps {
  texts: Texts;
  files: BuildFile[];
  quick: Record<SystemKey, { shell: string; title: string; prompt: string; code: string }[]> | null; // null: no install command
  versionPicker: ReactNode;
  manual: Record<string, ReactNode>; // the steps to install a file by hand, by file name
  check: ReactNode;
  links: { notes: string; all: string };
}

const SYSTEMS: { key: SystemKey; icon: typeof WindowsIcon }[] = [
  { key: "windows", icon: WindowsIcon },
  { key: "linux", icon: LinuxIcon },
  { key: "macos", icon: AppleIcon },
];

const CARD = "min-w-0 rounded-xl border bg-card p-6";
const LABEL = "mb-2 block text-sm font-medium";

// The download page's controls: the system and architecture (the visitor's own system until
// they pick another), the file they choose, the command that installs it, and its details.
export function DownloadBuilder({ texts: t, files, quick, versionPicker, manual, check, links }: DownloadBuilderProps) {
  const own = useSyncExternalStore(subscribe, visitorSystem, () => null);
  const [picked, setPicked] = useState<SystemKey | null>(null);
  const [arch, setArch] = useState<string | null>(null);
  const available = SYSTEMS.filter((s) => files.some((f) => f.system === s.key));
  const system = picked ?? (own && available.some((s) => s.key === own) ? own : available[0].key);
  const systemFiles = files.filter((f) => f.system === system);
  const file = systemFiles.find((f) => f.arch === arch) ?? systemFiles[0];

  return (
    <>
      <div role="group" aria-label={t.build.system} className="mt-8 grid max-w-md grid-cols-3 gap-3">
        {SYSTEMS.map(({ key, icon: Icon }) => {
          const active = key === system;
          const has = available.some((s) => s.key === key);
          return (
            <button
              key={key}
              type="button"
              disabled={!has}
              aria-pressed={active}
              onClick={() => setPicked(key)}
              className={cn(
                "flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand-green disabled:opacity-40",
                active
                  ? "border-brand-green bg-bd-green/10 text-brand-green dark:bg-bd-green/20"
                  : "hover:border-brand-green/40 hover:bg-bd-green/5",
              )}
            >
              <Icon aria-hidden="true" className="size-4" />
              {t.systems[key]}
            </button>
          );
        })}
      </div>

      <div className="mt-8 border-t pt-8" />

      <div className="grid gap-6 lg:grid-cols-3">
        <section className={cn(CARD, "self-start lg:col-span-1")}>
          <h2 className="text-xl font-semibold">{t.build.title}</h2>
          <div className="mt-5">
            <span className={LABEL}>{t.version}</span>
            {versionPicker}
          </div>
          <div className="mt-4">
            <span className={LABEL}>{t.build.system}</span>
            <Select
              value={system}
              onValueChange={(v) => v && setPicked(v as SystemKey)}
              items={available.map((s) => ({ value: s.key, label: t.systems[s.key] }))}
            >
              <SelectTrigger aria-label={t.build.system} className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {available.map((s) => (
                  <SelectItem key={s.key} value={s.key}>
                    {t.systems[s.key]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="mt-4">
            <span className={LABEL}>{t.build.arch}</span>
            <Select
              value={file.arch}
              onValueChange={(v) => v && setArch(String(v))}
              items={systemFiles.map((f) => ({ value: f.arch, label: t.archs[f.arch] ?? f.arch }))}
            >
              <SelectTrigger aria-label={t.build.arch} className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {systemFiles.map((f) => (
                  <SelectItem key={f.arch} value={f.arch}>
                    {t.archs[f.arch] ?? f.arch}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="mt-6 flex flex-col gap-3">
            <a href={file.url} className={buttonVariants({ variant: "brand", size: "lg", className: "w-full" })}>
              <Download aria-hidden="true" className="size-4" />
              {t.build.button} ({file.size})
            </a>
            <p className="text-center font-mono text-xs break-all text-muted-foreground">{file.name}</p>
            <a href={links.notes} className={buttonVariants({ variant: "outline", className: "w-full" })}>
              {t.build.notes}
            </a>
            <a href={links.all} className="text-center text-sm text-brand-green underline-offset-4 hover:underline">
              {t.build.all}
            </a>
          </div>
        </section>

        <div className="grid min-w-0 gap-6 lg:col-span-2">
          <section className={CARD}>
            <h2 className="text-xl font-semibold">{t.terminal.title}</h2>
            {quick ? (
              <>
                <p className="mt-2 text-muted-foreground">{t.quick[system]}</p>
                {quick[system].map((command, i) => (
                  <div key={`${system}-${command.shell}`}>
                    {i > 0 && <p className="mt-4 text-muted-foreground">{t.quick.cmd}</p>}
                    <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-[#0d1117]">
                      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
                        <span className="size-3 rounded-full bg-bd-red" />
                        <span className="size-3 rounded-full bg-yellow-500" />
                        <span className="size-3 rounded-full bg-bd-green" />
                        <span className="ml-2 text-xs text-neutral-400">
                          {quick[system].length > 1 ? command.title : t.terminal.window[system]}
                        </span>
                      </div>
                      <div className="p-4 font-mono text-sm">
                        <ShellCommand commands={[command]} labels={t.code} />
                      </div>
                    </div>
                  </div>
                ))}
              </>
            ) : (
              <p className="mt-2 text-muted-foreground">{t.noQuick}</p>
            )}
          </section>

          <section className={CARD}>
            <h2 className="text-xl font-semibold">{t.details.title}</h2>
            <dl className="mt-5 grid gap-5 sm:grid-cols-2">
              <Detail label={t.details.file}>
                <span className="font-mono break-all">{file.name}</span>
              </Detail>
              <Detail label={t.details.size}>{file.size}</Detail>
              <Detail label={t.details.url} wide>
                <a href={file.url} className="font-mono break-all text-brand-green underline-offset-4 hover:underline">
                  {file.url}
                </a>
              </Detail>
              <Detail label={t.details.sha256} wide>
                <span className="flex items-center gap-2">
                  <code className="min-w-0 flex-1 rounded-md bg-muted px-2 py-1.5 font-mono text-xs break-all">
                    {file.sha256}
                  </code>
                  <CopyButton text={file.sha256} labels={t.code} className="shrink-0" />
                </span>
              </Detail>
              <Detail label={t.details.requirements} wide>
                {t.requirements[system]}
              </Detail>
            </dl>
          </section>

          <section className={CARD}>
            <h2 className="text-xl font-semibold">{t.install.title}</h2>
            <p className="mt-2 mb-4 text-muted-foreground">{t.install[system]}</p>
            {manual[file.name]}
            <p className="mt-5 mb-3 text-muted-foreground">{t.install.check}</p>
            {check}
          </section>
        </div>
      </div>
    </>
  );
}

function Detail({ label, wide, children }: { label: string; wide?: boolean; children: ReactNode }) {
  return (
    <div className={cn("min-w-0", wide && "sm:col-span-2")}>
      <dt className="mb-1 text-sm text-muted-foreground">{label}</dt>
      <dd className="text-sm">{children}</dd>
    </div>
  );
}

// The visitor's system does not change while the page is open: nothing to subscribe to.
function subscribe(): () => void {
  return () => {};
}

function visitorSystem(): SystemKey | null {
  const agent = navigator.userAgent;
  if (/Windows/i.test(agent)) return "windows";
  if (/Mac OS X|Macintosh/i.test(agent)) return "macos";
  if (/Linux|X11/i.test(agent) && !/Android/i.test(agent)) return "linux";
  return null;
}
