import { bookPath, getBookPage, type Book } from "@/lib/book";
import { entryPath, getEntries } from "@/lib/collections";
import { readContent } from "@/lib/content";
import { DOCS } from "@/lib/docs-book";
import { getDictionary } from "@/lib/i18n";
import { LEARN } from "@/lib/learn-book";
import type { NavItem } from "@/lib/nav";
import { getPackages } from "@/lib/packages";
import { getLatestRelease } from "@/lib/releases";
import { site } from "@/lib/site";
import { getUseCase, pathOfUseCase, USE_CASES } from "@/lib/use-cases";

// /llms.txt and /llms-full.txt: the site for language models (llmstxt.org), from the English
// pages.

function intro(): string {
  const t = getDictionary("en");
  const latest = getLatestRelease();
  return `# Bnlang

> ${t.meta.description}

- Bnlang is compiled to native code by its compiler, \`bnl\`. Memory is managed by ownership,
  with no garbage collector.
- Every keyword and library name has an English and a Bangla spelling; one file may mix both.
  \`bnl translate --to en\` or \`--to bn\` turns a file from one into the other.
- Targets: Windows, Linux and macOS (x86, x64, ARM64), WebAssembly (\`wasm32-wasi\`), and
  microcontrollers (Cortex-M0 to M33, 32-bit RISC-V, 8-bit AVR).
- Latest release: ${latest.version} (${latest.date}).
- Install on Linux and macOS: \`curl -fsSL ${site.url}/install.sh | sh\`; on Windows (PowerShell):
  \`irm ${site.url}/install.ps1 | iex\`.
- Source: ${site.links.source}. The site is in Bangla at ${site.url}/ and in English at ${site.url}/en/.
`;
}

function flatten(items: NavItem[]): NavItem[] {
  return items.flatMap((item) => [item, ...flatten(item.children ?? [])]);
}

// A book's written pages under its outline's headings, each with its first paragraph.
async function bookSection(book: Book, heading: string): Promise<string> {
  const parts = [`## ${heading}\n`];
  for (const group of book.nav) {
    const slugs = flatten(group.items)
      .map((item) => item.slug)
      .filter((slug) => book.slugs.includes(slug));
    if (!slugs.length) continue;
    parts.push(`\n### ${group.title.en}\n\n`);
    for (const slug of slugs) {
      const page = await getBookPage(book, "en", slug);
      parts.push(`- [${page.title}](${site.url}${bookPath(book, "en", slug)})${page.description ? `: ${page.description}` : ""}\n`);
    }
  }
  return parts.join("");
}

export async function llmsText(): Promise<string> {
  const useCases = await Promise.all(USE_CASES.map((c) => getUseCase("en", c.slug)));
  const tutorials = await getEntries("tutorial", "en");
  const posts = await getEntries("blog", "en");
  const list = (items: { title: string; url: string; text?: string }[]) =>
    items.map((i) => `- [${i.title}](${i.url})${i.text ? `: ${i.text}` : ""}\n`).join("");
  return [
    intro(),
    `\n## Use cases\n\n`,
    list(useCases.map((p) => ({ title: p.title, url: site.url + pathOfUseCase("en", p.slug), text: p.description }))),
    "\n",
    await bookSection(LEARN, "Learn (a course, in order)"),
    "\n",
    await bookSection(DOCS, "Docs"),
    `\n## Packages\n\n`,
    list(getPackages().map((p) => ({ title: p.name, url: `${site.url}/en/packages/${p.name}/`, text: p.description }))),
    `\n## Tutorials\n\n`,
    list(tutorials.map((e) => ({ title: e.title, url: site.url + entryPath("tutorial", "en", e.slug), text: e.description }))),
    `\n## Optional\n\n`,
    list([
      { title: "Download", url: `${site.url}/en/download/`, text: "every system's files and checksums" },
      { title: "Releases", url: `${site.url}/en/releases/`, text: "each version's notes" },
      { title: "Full text of the docs and Learn", url: `${site.url}/llms-full.txt` },
      ...posts.map((e) => ({ title: e.title, url: site.url + entryPath("blog", "en", e.slug) })),
    ]),
  ].join("");
}

// Every English Learn and docs page, in full, in reading order.
export async function llmsFullText(): Promise<string> {
  const parts = [intro()];
  for (const book of [LEARN, DOCS]) {
    for (const slug of book.slugs) {
      const markdown = await readContent(`${book.id}/en/${slug}.md`);
      parts.push(`\n---\n\nSource: ${site.url}${bookPath(book, "en", slug)}\n\n${markdown}`);
    }
  }
  return parts.join("");
}
