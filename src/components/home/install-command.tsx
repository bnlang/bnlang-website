import { CodeTabs } from "@/components/code-tabs";
import { ShellCommand } from "@/components/home/shell-command";
import { AppleIcon, LinuxIcon, WindowsIcon } from "@/components/icons/os-icons";
import { getDictionary, type Locale } from "@/lib/i18n";
import { getLatestRelease } from "@/lib/releases";
import { site } from "@/lib/site";

// A terminal, a tab per system: the command that installs bnl (public/install.ps1,
// public/install.sh; on Windows for PowerShell and for cmd), then `bnl --version`.
export function InstallCommand({ locale, className }: { locale: Locale; className?: string }) {
  const t = getDictionary(locale);
  const version = getLatestRelease().version;
  const unix = `curl -fsSL ${site.url}/install.sh | sh`;
  const systems = [
    {
      value: "windows",
      label: t.home.install.windows,
      icon: <WindowsIcon className="size-4" />,
      commands: [
        { shell: "PowerShell", prompt: "PS>", code: `irm ${site.url}/install.ps1 | iex` },
        { shell: "cmd", prompt: ">", code: `powershell -c "irm ${site.url}/install.ps1 | iex"` },
      ],
    },
    {
      value: "macos",
      label: t.home.install.macos,
      icon: <AppleIcon className="size-4" />,
      commands: [{ shell: "", prompt: "$", code: unix }],
    },
    {
      value: "linux",
      label: t.home.install.linux,
      icon: <LinuxIcon className="size-4" />,
      commands: [{ shell: "", prompt: "$", code: unix }],
    },
  ];
  return (
    <CodeTabs
      window
      className={className}
      tabs={systems.map((s) => ({
        value: s.value,
        label: s.label,
        icon: s.icon,
        content: (
          <div className="p-5 font-mono text-[13px] leading-6 sm:text-sm">
            {/* the command to copy */}
            <ShellCommand commands={s.commands} labels={t.code} />
            <p className="mt-4 text-neutral-100">
              <Prompt>{s.commands[0].prompt}</Prompt>bnl --version
            </p>
            <p className="text-[#3fb88a]">{`bnl ${version} (Bnlang compiler)`}</p>
            <p className="mt-1 text-neutral-100">
              <Prompt>{s.commands[0].prompt}</Prompt>
              <span aria-hidden="true" className="inline-block h-4 w-2 translate-y-0.5 bg-neutral-300 motion-safe:animate-pulse" />
            </p>
          </div>
        ),
      }))}
    />
  );
}

function Prompt({ children }: { children: string }) {
  return (
    <span aria-hidden="true" className="mr-2 text-[#3fb88a] select-none">
      {children}
    </span>
  );
}
