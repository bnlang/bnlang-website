import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

import releases from "../../data/releases.json";
import type { Locale } from "@/lib/i18n";
import { renderMarkdown } from "@/lib/markdown";
import { site } from "@/lib/site";

export type System = "windows" | "linux" | "macos";

export interface ReleaseFile {
  system: System;
  arch: string;
  name: string;
  size: number;
  sha256: string;
}

export interface Release {
  version: string;
  date: string; // YYYY-MM-DD
  sums: boolean; // it has a SHA256SUMS.txt, so the install scripts can install it
  files: ReleaseFile[];
}

const all = releases as Release[];

// Every release, newest first (data/releases.json keeps them in that order; it and the
// notes in data/release-notes/ are written by scripts/sync-releases.mjs).
export function getReleases(): Release[] {
  return all;
}

export function getLatestRelease(): Release {
  return all[0];
}

export function getRelease(version: string): Release | undefined {
  return all.find((r) => r.version === version);
}

// A release's notes as HTML (as written on GitHub, in English), or null if it has none.
// Their links to files of the repository go to them at that release's tag.
export async function releaseNotes(release: Release, locale: Locale): Promise<string | null> {
  const file = path.join(process.cwd(), "data/release-notes", `${release.version}.md`);
  if (!existsSync(file)) return null;
  const page = await renderMarkdown(readFileSync(file, "utf8"), {
    locale,
    resolveLink: (target) => `${site.links.source}/blob/v${release.version}/${target.replace(/^\.\//, "")}`,
  });
  return page.html;
}

// "54.3 MB"
export function formatSize(bytes: number): string {
  return `${(bytes / 1_000_000).toFixed(1)} MB`;
}
