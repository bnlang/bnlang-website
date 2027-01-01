// Checks each Bangla page (content/<folder>/bn/: docs, Learn, pages, use cases, blog, tutorials, case studies)
// against its English page:
//   - the same headings, each with the English heading's anchor ({#id}), so links work;
//   - the same code blocks, the same code (comments may be translated, and Bnlang code is in
//     Bangla: it is translated back with `bnl translate` to compare; see bangla-code.mjs);
//   - an English page that has no Bangla page yet.
// Exits with 1 when a page needs work.  Run: npm run check-docs
import { readdirSync, readFileSync, existsSync } from "node:fs";
import path from "node:path";
import GithubSlugger from "github-slugger";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { visit } from "unist-util-visit";

import { canTranslate, isProgram, translate } from "./bangla-code.mjs";
import { FOLDERS } from "./folders.mjs";

const translating = canTranslate();
if (!translating) console.log("note: no bnl with `bnl translate` (PATH or BNL): Bnlang code is not compared");
const parser = unified().use(remarkParse).use(remarkGfm);

function outline(file) {
  const tree = parser.parse(readFileSync(file, "utf8"));
  const slugger = new GithubSlugger();
  const headings = [];
  const code = [];
  visit(tree, (node) => {
    if (node.type === "heading") {
      let text = "";
      visit(node, (n) => {
        if (n.type === "text" || n.type === "inlineCode") text += n.value;
      });
      const written = /{#([^\s{}]+)}\s*$/.exec(text);
      headings.push({ depth: node.depth, id: written ? written[1] : slugger.slug(text.trim()), written: !!written });
    }
    if (node.type === "code") code.push({ program: isProgram(node.lang ?? undefined, node.value), text: node.value });
  });
  return { headings, code };
}

// Code with its comments taken out (`//` and `/* */`; `#` in shell and TOML), and blank
// space at line ends. A folder tree ("hello/" and the files in it) keeps only the names:
// the notes beside them may be translated.
function withoutComments(code) {
  if (/^\S+\/\n/.test(code)) return code.split("\n").map((line) => line.match(/^\s*\S*/)[0]).join("\n");
  return code
    .split("\n")
    .map((line) => line.replace(/(^|\s)(\/\/|#(?!\[|!|include)).*$/, "").replace(/\s+$/, ""))
    .join("\n")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .trimEnd();
}

let problems = 0;
const report = (page, text) => {
  problems++;
  console.log(`${page}: ${text}`);
};

for (const folder of FOLDERS) {
  const root = path.resolve("content", folder);
  const names = readdirSync(path.join(root, "en"), { recursive: true })
    .map(String)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replaceAll("\\", "/"));
  for (const file of names) {
    const name = `${folder}/${file}`;
    const bnFile = path.join(root, "bn", file);
    if (!existsSync(bnFile)) {
      report(name, "no Bangla page yet");
      continue;
    }
    const en = outline(path.join(root, "en", file));
    const bn = outline(bnFile);
    if (en.headings.length !== bn.headings.length)
      report(name, `${en.headings.length} headings in English, ${bn.headings.length} in Bangla`);
    en.headings.forEach((h, i) => {
      const b = bn.headings[i];
      if (!b) return;
      if (!b.written) report(name, `heading ${i + 1} has no {#${h.id}}`);
      else if (b.id !== h.id) report(name, `heading ${i + 1} is {#${b.id}}, the English one is {#${h.id}}`);
      if (b.depth !== h.depth) report(name, `heading ${i + 1} is level ${b.depth}, in English ${h.depth}`);
    });
    if (en.code.length !== bn.code.length)
      report(name, `${en.code.length} code blocks in English, ${bn.code.length} in Bangla`);
    // which blocks are code is decided by the English page (Bangla code has no `import` to see)
    const back = translating ? translate(bn.code.map((c, i) => (en.code[i]?.program ? c.text : "")), "en") : [];
    en.code.forEach((c, i) => {
      const b = bn.code[i];
      if (b === undefined) return;
      if (c.program && !translating) return;
      // the same as the English page's (a program shown in Bangla on both), or that in Bangla
      const same = withoutComments(b.text) === withoutComments(c.text);
      if (!same && !(c.program && withoutComments(back[i]) === withoutComments(c.text)))
        report(name, `code block ${i + 1} differs from English`);
    });
  }
}

console.log(problems ? `${problems} thing(s) to fix` : "all Bangla pages match the English ones");
process.exit(problems ? 1 : 0);
