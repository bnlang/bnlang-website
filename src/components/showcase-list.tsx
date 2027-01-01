"use client";

import { useState } from "react";
import { ExternalLink } from "lucide-react";

import { cn } from "@/lib/utils";

interface Entry {
  title: string;
  link: string;
  summary: string;
  tags: string[];
}

interface ShowcaseListProps {
  entries: Entry[];
  tags: string[];
  labels: { all: string; none: string; filter: string; visit: string };
}

// The showcase's cards, with buttons to show only those with a tag.
export function ShowcaseList({ entries, tags, labels }: ShowcaseListProps) {
  const [tag, setTag] = useState<string | null>(null);
  const shown = tag ? entries.filter((entry) => entry.tags.includes(tag)) : entries;

  return (
    <>
      {tags.length > 0 && (
        <div role="group" aria-label={labels.filter} className="mt-8 flex flex-wrap gap-2">
          {[null, ...tags].map((t) => (
            <button
              key={t ?? ""}
              type="button"
              aria-pressed={tag === t}
              onClick={() => setTag(t)}
              className={cn(
                "rounded-full border px-3 py-1 text-sm transition-colors",
                tag === t ? "border-bd-green bg-bd-green text-white" : "hover:border-bd-green",
              )}
            >
              {t ?? labels.all}
            </button>
          ))}
        </div>
      )}
      {shown.length === 0 ? (
        <p className="mt-8 text-muted-foreground">{labels.none}</p>
      ) : (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((entry) => (
            <li key={entry.link} className="flex flex-col rounded-lg border p-5">
              <h2 className="font-semibold">
                <a href={entry.link} target="_blank" rel="noreferrer" className="hover:text-brand-green">
                  {entry.title}
                </a>
              </h2>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{entry.summary}</p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {entry.tags.map((t) => (
                  <span key={t} className="rounded-full bg-muted px-2.5 py-0.5 text-xs">
                    {t}
                  </span>
                ))}
                <a
                  href={entry.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${labels.visit}: ${entry.title}`}
                  className="ml-auto text-brand-green"
                >
                  <ExternalLink className="size-4" />
                </a>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
