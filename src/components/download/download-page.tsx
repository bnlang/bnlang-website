import { CodeBlock } from "@/components/code-block";
import { DownloadBuilder, type BuildFile, type SystemKey } from "@/components/download/download-builder";
import { bodyClass, headingClass, leadClass } from "@/components/home/section";
import { VersionPicker } from "@/components/download/version-picker";
import { format, formatDate, getDictionary, localeDigits, localePath, type Locale } from "@/lib/i18n";
import { formatSize, getLatestRelease, getReleases, type Release, type System } from "@/lib/releases";
import { cn } from "@/lib/utils";
import { downloadUrl, site } from "@/lib/site";

const SYSTEMS: System[] = ["windows", "linux", "macos"];

// The command that installs a release (public/install.ps1, public/install.sh): the newest, or
// `version`. On Windows for PowerShell and for cmd (which runs the same script in PowerShell).
function quickCommands(system: System, version?: string): { shell: string; title: string; prompt: string; code: string }[] {
  if (system === "windows") {
    const pin = version ? `$env:BNL_VERSION = "${version}"; ` : "";
    const command = `${pin}irm ${site.url}/install.ps1 | iex`;
    return [
      { shell: "PowerShell", title: "PowerShell", prompt: "PS>", code: command },
      { shell: "cmd", title: "Command Prompt", prompt: ">", code: `powershell -ExecutionPolicy Bypass -c "${command.replaceAll('"', "'")}"` },
    ];
  }
  return [{ shell: "sh", title: "Terminal", prompt: "$", code: `curl -fsSL ${site.url}/install.sh | sh${version ? ` -s -- ${version}` : ""}` }];
}

// By hand: how to put bnl in a folder on the PATH, per system ({file} and {folder} are filled in).
const INSTALL: Record<System, { lang: "powershell" | "bash"; steps: string }> = {
  windows: {
    lang: "powershell",
    steps: [
      'Expand-Archive {file} -DestinationPath "$env:LOCALAPPDATA\\Programs"',
      '$bin = "$env:LOCALAPPDATA\\Programs\\{folder}"',
      '[Environment]::SetEnvironmentVariable("Path", "$([Environment]::GetEnvironmentVariable("Path", "User"));$bin", "User")',
    ].join("\n"),
  },
  linux: {
    lang: "bash",
    steps: [
      "mkdir -p ~/.local/share",
      "tar -xzf {file} -C ~/.local/share",
      "echo 'export PATH=\"$HOME/.local/share/{folder}:$PATH\"' >> ~/.bashrc",
    ].join("\n"),
  },
  macos: {
    lang: "bash",
    steps: [
      "mkdir -p ~/.local/share",
      "tar -xzf {file} -C ~/.local/share",
      "echo 'export PATH=\"$HOME/.local/share/{folder}:$PATH\"' >> ~/.zshrc",
      "xattr -dr com.apple.quarantine ~/.local/share/{folder}",
    ].join("\n"),
  },
};

// The download page of a release: the newest (at /download/), or an older one (at
// /download/<version>/), with a menu of every version.
export async function DownloadPage({ locale, release: given }: { locale: Locale; release?: Release }) {
  const t = getDictionary(locale);
  const d = t.download;
  const newest = getLatestRelease();
  const release = given ?? newest;
  const isNewest = release.version === newest.version;
  const version = localeDigits(locale, release.version);
  const versions = getReleases().map((r) => ({
    value: r.version,
    label: r.version === newest.version ? `${localeDigits(locale, r.version)} (${d.newest})` : localeDigits(locale, r.version),
    href: localePath(locale, r.version === newest.version ? "download" : `download/${r.version}`),
  }));

  const files: BuildFile[] = SYSTEMS.flatMap((system) =>
    release.files
      .filter((f) => f.system === system)
      .map((f) => ({
        system: f.system as SystemKey,
        arch: f.arch,
        name: f.name,
        size: localeDigits(locale, formatSize(f.size)),
        sha256: f.sha256,
        url: downloadUrl(release.version, f.name),
      })),
  );
  const manual = Object.fromEntries(
    await Promise.all(
      files.map(async (f) => {
        const folder = f.name.replace(/\.(zip|tar\.gz)$/, "");
        const steps = INSTALL[f.system].steps.replaceAll("{file}", f.name).replaceAll("{folder}", folder);
        return [f.name, <CodeBlock key={f.name} code={steps} lang={INSTALL[f.system].lang} copyLabels={t.code} />] as const;
      }),
    ),
  );
  const pin = isNewest ? undefined : release.version;
  const quick = release.sums
    ? { windows: quickCommands("windows", pin), linux: quickCommands("linux", pin), macos: quickCommands("macos", pin) }
    : null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:py-16">
      <h1 className={headingClass(locale)}>{d.title}</h1>
      <p className={cn("mt-4 max-w-3xl", leadClass(locale))}>
        {isNewest
          ? format(d.lead, { version, date: formatDate(locale, release.date) })
          : format(d.older, {
              version,
              date: formatDate(locale, release.date),
              latest: localeDigits(locale, newest.version),
            })}
      </p>

      {files.length === 0 ? (
        <p className="mt-8 text-muted-foreground">{format(d.noFiles, { version })}</p>
      ) : (
        <DownloadBuilder
          texts={{
            version: d.version,
            systems: d.systems,
            archs: d.archs,
            requirements: d.requirements,
            quick: d.quick,
            noQuick: d.noQuick,
            install: d.install,
            build: { ...d.build, notes: format(d.build.notes, { version }) },
            terminal: d.terminal,
            details: d.details,
            code: t.code,
          }}
          files={files}
          quick={quick}
          versionPicker={<VersionPicker label={d.version} value={release.version} versions={versions} className="w-full" />}
          manual={manual}
          check={<CodeBlock code="bnl --version" lang="bash" copyLabels={t.code} />}
          links={{ notes: localePath(locale, `releases/${release.version}`), all: localePath(locale, "releases") }}
        />
      )}

      <section className="mt-6 rounded-xl border bg-card p-6">
        <h2 className="text-xl font-semibold">{d.faq.title}</h2>
        <div className="mt-5 grid gap-x-10 gap-y-6 md:grid-cols-2">
          {d.faq.items.map((item) => (
            <div key={item.q}>
              <h3 className="font-semibold">{item.q}</h3>
              <p className={cn("mt-1.5", bodyClass(locale))}>{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
