"use client";

import { useState } from "react";

import { CopyButton } from "@/components/copy-button";
import { cn } from "@/lib/utils";

interface ShellCommandProps {
  commands: { shell: string; prompt: string; code: string }[];
  labels: { copy: string; copied: string };
}

// The install command in one row, with a copy button. With more than one shell (PowerShell
// and cmd on Windows), a small switch picks the command, so the row stays one line high.
export function ShellCommand({ commands, labels }: ShellCommandProps) {
  const [active, setActive] = useState(0);
  const c = commands[active];
  return (
    <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] py-2 pr-2 pl-3">
      <p className="min-w-0 flex-1 break-all text-neutral-50">
        <span aria-hidden="true" className="mr-2 text-[#3fb88a] select-none">
          {c.prompt}
        </span>
        {c.code}
      </p>
      {commands.length > 1 && (
        <div role="group" className="flex shrink-0 rounded-md border border-white/15 p-0.5 font-sans text-xs">
          {commands.map((cmd, i) => (
            <button
              key={cmd.shell}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={cn(
                "rounded px-2 py-1 font-medium outline-none focus-visible:ring-2 focus-visible:ring-white/50",
                i === active ? "bg-white/15 text-white" : "text-neutral-400 hover:text-white",
              )}
            >
              {cmd.shell}
            </button>
          ))}
        </div>
      )}
      <CopyButton
        text={c.code}
        labels={labels}
        className="shrink-0 border-white/15 bg-transparent text-neutral-300 hover:bg-white/10 hover:text-white"
      />
    </div>
  );
}
