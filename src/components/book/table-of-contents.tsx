"use client";

import { useSyncExternalStore } from "react";

import type { TocEntry } from "@/lib/markdown";
import { cn } from "@/lib/utils";

// "On this page": the page's headings, styled like the sidebar's pages; the heading being
// read is marked as the visitor scrolls.
export function TableOfContents({ title, entries }: { title: string; entries: TocEntry[] }) {
  const current = useSyncExternalStore(
    subscribe,
    () => headingInView(entries),
    () => null,
  );
  if (entries.length === 0) return null;

  return (
    <nav aria-label={title} className="text-sm">
      <h2 className="mb-3 px-2 text-xs font-medium text-muted-foreground">{title}</h2>
      <ul className="space-y-0.5">
        {entries.map((entry) => {
          const active = entry.id === current;
          return (
            <li key={entry.id} className={cn(entry.depth === 3 && "ml-[11px] border-l border-muted-foreground/20 pl-2")}>
              <a
                href={`#${entry.id}`}
                aria-current={active ? "location" : undefined}
                className={cn(
                  "group flex items-center gap-2 rounded-md px-2 py-1.5 leading-5",
                  "hover:bg-accent hover:text-accent-foreground",
                  active ? "bg-accent font-medium text-accent-foreground" : "text-foreground/90",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-1.5 shrink-0 rounded-full",
                    active ? "bg-primary" : "bg-muted-foreground/50 group-hover:bg-muted-foreground",
                  )}
                />
                <span className="min-w-0">{entry.text}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("hashchange", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("hashchange", onChange);
  };
}

// The last heading whose top has passed under the header (the first one before that).
function headingInView(entries: TocEntry[]): string | null {
  let found: string | null = entries[0]?.id ?? null;
  for (const entry of entries) {
    const heading = document.getElementById(entry.id);
    if (heading && heading.getBoundingClientRect().top <= 120) found = entry.id;
  }
  return found;
}
