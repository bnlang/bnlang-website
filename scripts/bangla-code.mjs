// The code of the Bangla pages is the English pages' code with the keywords and the
// library's names in Bangla (comments may be translated too). These helpers find that code in
// a page and translate it with `bnl translate` (the bnl in BNL, else the one on the PATH).
import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const bnl = process.env.BNL || "bnl";

// A fenced code block that holds Bnlang code: ```bnl, or a block without a language that is
// not a command, a compiler message or a program's output. (Output has no brackets or `=`;
// translating it would change words such as `true`.)
export function isProgram(fence, code) {
  if (fence) return fence === "bnl" || fence === "bnlang";
  const lines = code.split("\n").filter((l) => l.trim() !== "");
  if (lines.length === 0) return false;
  const message = /^(error|warning|note|panic)(\[|:)|^\s*-->|^\s*called from /;
  if (lines.some((l) => message.test(l))) return false;
  const command = /^\s*(\$ |bnl |cd |\.\/|npm |npx |node |git |wasmtime |curl |tar |mkdir |export |xattr |#|STM32_Programmer_CLI|dfu-util|avrdude|qemu|gh )/;
  if (lines.every((l) => command.test(l))) return false;
  if (/^\S+\/$/.test(lines[0])) return false; // a folder tree
  return /[{}()=]|\/\/|^\s*(import|আমদানি)\s/m.test(code);
}

// The fenced code blocks of a Markdown text: where each one's code starts and ends, its fence.
export function codeBlocks(markdown) {
  const blocks = [];
  const re = /^(```+)([\w-]*)[^\n]*\n([\s\S]*?)^\1[ \t]*$/gm;
  for (const m of markdown.matchAll(re)) {
    const start = m.index + m[0].indexOf("\n") + 1;
    blocks.push({ fence: m[2] || undefined, code: m[3], start, end: start + m[3].length });
  }
  return blocks;
}

// Each code translated to `to` ("bn" or "en"), in one run of bnl. bnl translates only the
// keywords of code that does not compile, so statements without a function around them
// (`let x = f()`) are also translated inside one, and the fuller of the two is kept.
const WRAP = ["function wrapped__() {\n", "\n}\n"];

export function translate(codes, to) {
  if (codes.length === 0) return [];
  const dir = mkdtempSync(path.join(tmpdir(), "bnl-translate-"));
  try {
    codes.forEach((code, i) => {
      writeFileSync(path.join(dir, `${i}.bnl`), code);
      writeFileSync(path.join(dir, `${i}w.bnl`), WRAP[0] + code + WRAP[1]);
    });
    execFileSync(bnl, ["translate", "--to", to, dir, "--write"], { stdio: ["ignore", "ignore", "ignore"] });
    return codes.map((code, i) => {
      const plain = readFileSync(path.join(dir, `${i}.bnl`), "utf8");
      const wrapped = readFileSync(path.join(dir, `${i}w.bnl`), "utf8");
      const head = wrapped.indexOf("{\n") + 2;
      const inner = wrapped.endsWith(WRAP[1]) ? wrapped.slice(head, -WRAP[1].length) : plain;
      return changes(code, inner) > changes(code, plain) ? inner : plain;
    });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

// How many words of `after` are not in `before`: a rough count of the names translated.
function changes(before, after) {
  const words = (code) => code.split(/[^\p{L}\p{M}\p{N}_]+/u).filter(Boolean);
  const had = new Set(words(before));
  return words(after).filter((w) => !had.has(w)).length;
}

// Can bnl translate here?
export function canTranslate() {
  try {
    execFileSync(bnl, ["translate", "--help"], { stdio: "ignore" });
    return translate(["let a = 1\n"], "bn")[0].startsWith("ধরি");
  } catch {
    return false;
  }
}

export function markdownFiles(dir) {
  return readdirSync(dir, { recursive: true })
    .map(String)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replaceAll("\\", "/"));
}
