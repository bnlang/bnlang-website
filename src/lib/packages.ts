import { readFileSync } from "node:fs";
import path from "node:path";

import entries from "../../data/packages.json";
import type { Locale } from "@/lib/i18n";
import { renderMarkdown } from "@/lib/markdown";

// The packages of the package index, as scripts/sync-packages.mjs last read them:
// data/packages.json, and each package's README in data/packages/<name>.md.
export interface Package {
  name: string;
  repo: string;
  tags: string[];
  version: string | null; // the newest, or null before the first one
  description: string;
  readme: boolean;
}

export function getPackages(): Package[] {
  return entries as Package[];
}

export function getPackage(name: string): Package | undefined {
  return getPackages().find((p) => p.name === name);
}

// Every tag used, in alphabetical order.
export function packageTags(list: Package[]): string[] {
  return [...new Set(list.flatMap((p) => p.tags))].sort();
}

// The README as HTML. Its links to files of the repository go to them on GitHub, at the
// version shown.
export async function packageReadme(p: Package, locale: Locale): Promise<string | null> {
  if (!p.readme) return null;
  const markdown = readFileSync(path.join(process.cwd(), "data/packages", `${p.name}.md`), "utf8");
  const revision = p.version ? `v${p.version}` : "HEAD";
  const page = await renderMarkdown(markdown, {
    locale,
    resolveLink: (target) => `${p.repo}/blob/${revision}/${target.replace(/^\.\//, "")}`,
  });
  return page.html;
}
