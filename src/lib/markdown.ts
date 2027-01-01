import GithubSlugger from "github-slugger";
import type { Element, ElementContent, Root as HastRoot } from "hast";
import { toString } from "hast-util-to-string";
import type { Heading, Paragraph, Root as MdastRoot, Text } from "mdast";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { visit } from "unist-util-visit";

import { codeLanguage, highlightTree } from "@/lib/highlight";
import { getDictionary, type Locale } from "@/lib/i18n";

export interface TocEntry {
  id: string;
  text: string;
  depth: 2 | 3;
}

export interface RenderedPage {
  title: string;
  description: string; // the first paragraph, as plain text
  html: string;
  toc: TocEntry[];
}

interface Options {
  locale: Locale;
  // where a link to another page goes: "syntax.md#errors" → "/en/docs/syntax/#errors"
  resolveLink: (target: string) => string;
  copyButtons?: boolean; // a copy button in each code block (Docs and Learn)
}

// A Markdown page as HTML, with its title (the `#` heading, left out of the HTML) and its
// `##` and `###` headings for "On this page".
export async function renderMarkdown(markdown: string, options: Options): Promise<RenderedPage> {
  const page = { title: "", description: "", toc: [] as TocEntry[] };
  const html = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(headings, page)
    .use(links, options)
    .use(remarkRehype)
    .use(codeBlocks, options.copyButtons ? getDictionary(options.locale).code : undefined)
    .use(rehypeStringify)
    .process(markdown);
  return { ...page, html: String(html) };
}

// The button components/code-copy makes work: it copies the text of the block's <pre>.
function copyButton(labels: { copy: string; copied: string }): Element {
  const icon = (name: string, paths: Element[]): Element => ({
    type: "element",
    tagName: "svg",
    properties: {
      className: [name],
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      ariaHidden: "true",
    },
    children: paths,
  });
  const el = (tagName: string, properties: Element["properties"]): Element => ({ type: "element", tagName, properties, children: [] });
  return {
    type: "element",
    tagName: "button",
    properties: {
      type: "button",
      className: ["code-copy"],
      ariaLabel: labels.copy,
      title: labels.copy,
      dataCopy: labels.copy,
      dataCopied: labels.copied,
    },
    children: [
      icon("code-copy-icon", [
        el("rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" }),
        el("path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }),
      ]),
      icon("code-copied-icon", [el("path", { d: "M20 6 9 17l-5-5" })]),
    ],
  };
}

// Each heading's id: written after it as `{#id}` (the Bangla pages, so their ids are the
// English page's), else made from its text.
function headings(page: { title: string; description: string; toc: TocEntry[] }) {
  return (tree: MdastRoot) => {
    const slugger = new GithubSlugger();
    const first = tree.children.find((node) => node.type === "paragraph");
    if (first) page.description = plainText(first).replace(/\s+/g, " ");
    tree.children = tree.children.filter((node) => {
      if (node.type !== "heading") return true;
      const id = takeId(node) ?? slugger.slug(plainText(node));
      if (node.depth === 1) {
        page.title ||= plainText(node);
        return false;
      }
      node.data = { ...node.data, hProperties: { id } };
      if (node.depth === 2 || node.depth === 3) page.toc.push({ id, text: plainText(node), depth: node.depth });
      return true;
    });
  };
}

function takeId(heading: Heading): string | null {
  const last = heading.children.at(-1);
  if (last?.type !== "text") return null;
  const match = /\s*\{#([^\s{}]+)\}\s*$/.exec(last.value);
  if (!match) return null;
  (last as Text).value = last.value.slice(0, match.index);
  return match[1];
}

function plainText(node: Heading | Paragraph): string {
  let text = "";
  visit(node, (n) => {
    if (n.type === "text" || n.type === "inlineCode") text += n.value;
  });
  return text.trim();
}

function links(options: Options) {
  return (tree: MdastRoot) => {
    visit(tree, "link", (node) => {
      if (/^[a-z]+:/i.test(node.url) || node.url.startsWith("#")) return;
      node.url = options.resolveLink(node.url);
    });
  };
}

// Code blocks colored like the rest of the site; with `labels`, each with a copy button
// (components/code-copy).
function codeBlocks(labels?: { copy: string; copied: string }) {
  return async (tree: HastRoot) => {
    const blocks: { parent: HastRoot | Element; index: number; code: Element }[] = [];
    visit(tree, "element", (node, index, parent) => {
      if (node.tagName !== "pre" || !parent || index === undefined) return;
      const code = node.children.find((c): c is Element => c.type === "element" && c.tagName === "code");
      if (code) blocks.push({ parent, index, code });
    });
    await Promise.all(
      blocks.map(async ({ parent, index, code }) => {
        const classes = (code.properties.className as string[] | undefined) ?? [];
        const fence = classes.find((c) => c.startsWith("language-"))?.slice("language-".length);
        const text = toString(code);
        const colored = await highlightTree(text, codeLanguage(fence, text));
        parent.children[index] = {
          type: "element",
          tagName: "div",
          properties: { className: ["code-block"] },
          children: [...(colored.children as ElementContent[]), ...(labels ? [copyButton(labels)] : [])],
        };
      }),
    );
  };
}
