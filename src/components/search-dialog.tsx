"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FileText, Hash, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Kbd } from "@/components/ui/kbd";
import { localeAddress, type Locale } from "@/lib/i18n";
import type { SearchEntry } from "@/lib/search";

interface SearchDialogProps {
  locale: Locale;
  labels: { open: string; placeholder: string; empty: string; loading: string; description: string };
}

// The search box of the header: a button (and Ctrl+K / ⌘K) that opens a list of the site's
// pages to search. The list is loaded the first time it opens.
export function SearchDialog({ locale, labels }: SearchDialogProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [entries, setEntries] = useState<SearchEntry[] | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const show = () => {
    setOpen(true);
    if (entries) return;
    fetch(localeAddress(locale, "/search.json"))
      .then((response) => response.json() as Promise<SearchEntry[]>)
      .then(setEntries)
      .catch(() => setEntries([]));
  };

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  const sections = new Map<string, SearchEntry[]>();
  for (const entry of entries ?? []) sections.set(entry.section, [...(sections.get(entry.section) ?? []), entry]);

  return (
    <>
      <Button
        variant="outline"
        onClick={show}
        aria-label={labels.open}
        className="text-muted-foreground lg:w-56 lg:justify-start"
      >
        <Search />
        <span className="hidden lg:inline">{labels.placeholder}</span>
        <Kbd className="ml-auto hidden lg:inline-flex">Ctrl K</Kbd>
      </Button>
      <CommandDialog
        open={open}
        onOpenChange={(value) => (value ? show() : setOpen(false))}
        title={labels.open}
        description={labels.description}
      >
        <Command>
          <CommandInput placeholder={labels.placeholder} />
          <CommandList>
            <CommandEmpty>{entries ? labels.empty : labels.loading}</CommandEmpty>
            {[...sections].map(([section, items]) => (
              <CommandGroup key={section} heading={section}>
                {items.map((entry) => (
                  <CommandItem
                    key={entry.href}
                    value={entry.href}
                    keywords={[entry.title, entry.page ?? ""]}
                    onSelect={() => go(entry.href)}
                  >
                    {entry.page ? <Hash /> : <FileText />}
                    <span className="truncate">
                      {entry.title}
                      {entry.page && <span className="text-muted-foreground"> · {entry.page}</span>}
                    </span>
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
}
