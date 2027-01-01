"use client";

import { useEffect, useState } from "react";

import { useSlideShown } from "@/components/home/hero-slider";

export interface BuildRow {
  command: string;
  file: string;
  system: string;
  size: string;
}

// A terminal that builds the program for each system in turn: the command is typed, then
// the file it made appears. New lines come in at the bottom and old ones leave at the top.
// It starts when its slide is shown; with less motion asked for, or before it starts, every
// build is shown at once.
export function BuildTerminal({ rows }: { rows: BuildRow[] }) {
  const shown = useSlideShown();
  return (
    <div className="relative h-64 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_18%)]">
      <div className="absolute inset-x-0 bottom-0">{shown ? <Running rows={rows} /> : <Lines rows={rows} done={rows.length} />}</div>
    </div>
  );
}

const TYPE_MS = 14; // per letter of a command
const BUILD_MS = 320; // from Enter to the file
const NEXT_MS = 380; // to the next command
const AGAIN_MS = 2600; // after the last, before starting again

function Running({ rows }: { rows: BuildRow[] }) {
  const [still] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [step, setStep] = useState({ done: 0, typed: 0, built: false });

  useEffect(() => {
    if (still) return;
    const { done, typed, built } = step;
    let next: typeof step;
    let wait: number;
    if (done >= rows.length) {
      next = { done: 0, typed: 0, built: false };
      wait = AGAIN_MS;
    } else if (typed < rows[done].command.length) {
      next = { done, typed: typed + 1, built: false };
      wait = TYPE_MS;
    } else if (!built) {
      next = { done, typed, built: true };
      wait = BUILD_MS;
    } else {
      next = { done: done + 1, typed: 0, built: false };
      wait = NEXT_MS;
    }
    const timer = window.setTimeout(() => setStep(next), wait);
    return () => window.clearTimeout(timer);
  }, [step, rows, still]);

  if (still) return <Lines rows={rows} done={rows.length} />;
  return <Lines rows={rows} done={step.done} typed={step.typed} built={step.built} />;
}

// The builds so far, then the one being typed (or, when all are done, the prompt).
function Lines({ rows, done, typed = 0, built = false }: { rows: BuildRow[]; done: number; typed?: number; built?: boolean }) {
  const current = rows[done];
  return (
    <div>
      {rows.slice(0, done).map((row) => (
        <Build key={row.command} row={row} />
      ))}
      {current ? (
        <>
          <Command text={current.command.slice(0, typed)} cursor={!built} />
          {built && <Result row={current} />}
        </>
      ) : (
        <Command text="" cursor />
      )}
    </div>
  );
}

function Build({ row }: { row: BuildRow }) {
  return (
    <>
      <Command text={row.command} />
      <Result row={row} />
    </>
  );
}

function Command({ text, cursor = false }: { text: string; cursor?: boolean }) {
  return (
    <p className="truncate text-neutral-100">
      <span aria-hidden="true" className="mr-2 text-[#3fb88a] select-none">
        $
      </span>
      {text}
      {cursor && <span aria-hidden="true" className="ml-px inline-block h-4 w-2 translate-y-0.5 bg-neutral-300" />}
    </p>
  );
}

function Result({ row }: { row: BuildRow }) {
  return (
    <p className="flex gap-3 pl-4 text-neutral-400">
      <span className="text-[#3fb88a]">✓</span>
      <span className="w-[9ch] shrink-0 text-neutral-200">{row.file}</span>
      <span className="min-w-0 flex-1 truncate">{row.system}</span>
      <span className="shrink-0 text-neutral-200">{row.size}</span>
    </p>
  );
}
