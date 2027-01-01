import { existsSync, readdirSync } from "node:fs";
import path from "node:path";

import { readContent } from "@/lib/content";
import { localeAddress, type Locale } from "@/lib/i18n";
import { renderMarkdown, type RenderedPage } from "@/lib/markdown";

// Pages of the site written in Markdown: content/<folder>/<locale>/<slug>.md. A page with no
// Bangla file yet is shown in English. A link in them is a page of the site written from
// its root (`/docs/usage/`; the language is put in front) or a file next to it (`privacy.md`).

export interface ContentPage extends RenderedPage {
  slug: string;
  translated: boolean;
}

function file(folder: string, locale: Locale, slug: string): string {
  return `${folder}/${locale}/${slug}.md`;
}

function exists(file: string): boolean {
  return existsSync(path.join(process.cwd(), "content", file));
}

// The pages of a folder, by their English files (none when the folder is not there).
export function contentSlugs(folder: string): string[] {
  const dir = path.join(process.cwd(), "content", folder, "en");
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.slice(0, -3));
}

export async function getContentPage(
  folder: string,
  locale: Locale,
  slug: string,
  pagePath: (locale: Locale, slug: string) => string,
): Promise<ContentPage> {
  const translated = exists(file(folder, locale, slug));
  const markdown = await readContent(file(folder, translated ? locale : "en", slug));
  const page = await renderMarkdown(markdown, {
    locale,
    resolveLink: (target) => {
      if (target.startsWith("/")) return localeAddress(locale, target);
      const [name, hash] = target.split("#");
      if (/^[\w-]+\.md$/.test(name)) return pagePath(locale, name.slice(0, -3)) + (hash ? `#${hash}` : "");
      throw new Error(`content/${folder}/${slug}.md: no page for the link ${target}`);
    },
  });
  return { ...page, slug, translated };
}
