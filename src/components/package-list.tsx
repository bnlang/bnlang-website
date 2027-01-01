"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Search } from "lucide-react";

import { HeroKeywords } from "@/components/home/hero-keywords";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Entry {
  name: string;
  href: string;
  description: string;
  version: string | null;
  tags: string[];
}

interface PackageListProps {
  entries: Entry[];
  labels: {
    heading: string;
    lead: string;
    add: string;
    addUrl: string;
    addTitle: string;
    addText: string;
    search: string;
    searchButton: string;
    none: string;
    noVersion: string;
  };
}

// The packages page: a hero like the home page's with a search field (by name and
// description; `/` focuses it), a box per package, and a box to add one.
export function PackageList({ entries, labels }: PackageListProps) {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = entries.filter((entry) =>
    words.every((w) => `${entry.name} ${entry.description}`.toLowerCase().includes(w)),
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const typing = event.target instanceof HTMLElement && event.target.closest("input, textarea, [contenteditable]");
      if (event.key === "/" && !typing) {
        event.preventDefault();
        input.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <section className="relative isolate border-b">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-bd-green/[0.05] dark:bg-bd-green/[0.14]" />
        <HeroKeywords />
        <div className="mx-auto max-w-3xl px-4 py-16 text-center md:py-20">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{labels.heading}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">{labels.lead}</p>
          <form
            role="search"
            className="mx-auto mt-8 flex max-w-2xl items-center gap-2 rounded-xl border bg-background p-1.5 shadow-sm transition-shadow focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50"
            onSubmit={(event) => {
              event.preventDefault();
              results.current?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            <Search aria-hidden="true" className="ml-2.5 size-5 shrink-0 text-muted-foreground" />
            <input
              ref={input}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={labels.search}
              aria-label={labels.search}
              className="h-11 min-w-0 flex-1 bg-transparent text-base outline-none"
            />
            <button type="submit" className={buttonVariants({ variant: "brand", size: "lg", className: "shrink-0" })}>
              {labels.searchButton}
            </button>
          </form>
          <a
            href={labels.addUrl}
            className="mt-6 inline-flex h-10 items-center gap-2 rounded-lg border-2 border-brand-green bg-background px-5 text-sm font-semibold text-brand-green transition-colors outline-none hover:bg-brand-green hover:text-white focus-visible:ring-2 focus-visible:ring-brand-green/50"
          >
            <Plus aria-hidden="true" className="size-4" />
            {labels.add}
          </a>
        </div>
      </section>

      <div ref={results} className="mx-auto max-w-7xl scroll-mt-20 px-4 py-12">
        {shown.length === 0 && <p className="mb-6 text-center text-muted-foreground">{labels.none}</p>}
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((entry) => (
            <li key={entry.name}>
              <Link
                href={entry.href}
                className="flex h-full flex-col rounded-xl border bg-card p-6 transition-colors outline-none hover:border-brand-green/50 focus-visible:ring-2 focus-visible:ring-brand-green"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-mono text-lg font-semibold">{entry.name}</h2>
                  <span className="font-mono text-xs text-muted-foreground">{entry.version ?? labels.noVersion}</span>
                </div>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{entry.description}</p>
                {entry.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {entry.tags.map((t) => (
                      <span key={t} className="rounded-full bg-muted px-2.5 py-0.5 text-xs">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </Link>
            </li>
          ))}
          <li>
            <a
              href={labels.addUrl}
              className={cn(
                "group flex h-full flex-col rounded-xl border-2 border-dashed border-brand-green/40 bg-bd-green/[0.04] p-6 transition-colors outline-none",
                "hover:border-brand-green hover:bg-bd-green/10 focus-visible:ring-2 focus-visible:ring-brand-green dark:bg-bd-green/10",
              )}
            >
              <span className="grid size-10 place-items-center rounded-lg bg-brand-green text-white">
                <Plus aria-hidden="true" className="size-5" />
              </span>
              <h2 className="mt-4 text-lg font-semibold">{labels.addTitle}</h2>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{labels.addText}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-green">
                {labels.add}
                <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </a>
          </li>
        </ul>
      </div>
    </>
  );
}
