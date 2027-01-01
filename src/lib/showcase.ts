import entries from "../../data/showcase.json";

// What people made with Bnlang: data/showcase.json, a list of
//
//   { "title": "wordcount", "link": "https://github.com/...", "summary": "...", "tags": ["cli"] }
//
// shown in the order of the file (put the newest first). `summary` may also be given in
// both languages: { "en": "...", "bn": "..." }.
export interface ShowcaseEntry {
  title: string;
  link: string;
  summary: string | { en: string; bn: string };
  tags: string[];
}

export function getShowcase(): ShowcaseEntry[] {
  return entries as ShowcaseEntry[];
}

// Every tag used, in alphabetical order.
export function showcaseTags(list: ShowcaseEntry[]): string[] {
  return [...new Set(list.flatMap((entry) => entry.tags))].sort();
}
