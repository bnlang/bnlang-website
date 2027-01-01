import { createHighlighter, type Highlighter, type LanguageRegistration } from "shiki";
import type { Root } from "hast";
import grammar from "../../grammars/bnl.tmLanguage.json";

// Code is colored while the site is built, with the grammar of the VS Code extension, so
// it looks the same as in the editor. Each block has a light and a dark color set; the
// theme in use picks one (globals.css).

export type CodeLanguage = "bnl" | "bash" | "powershell" | "toml" | "json" | "html" | "text";

const bnl = { ...grammar, name: "bnl", aliases: ["bnlang"] } as unknown as LanguageRegistration;

let highlighter: Promise<Highlighter> | undefined;

function getHighlighter(): Promise<Highlighter> {
  highlighter ??= createHighlighter({
    themes: ["github-light", "github-dark"],
    langs: [bnl, "bash", "powershell", "toml", "json", "html"],
  });
  return highlighter;
}

const OPTIONS = { themes: { light: "github-light", dark: "github-dark" }, defaultColor: false } as const;

function shikiLang(lang: CodeLanguage): string {
  return lang === "text" ? "plaintext" : lang;
}

// The HTML of `code`, colored.
export async function highlight(code: string, lang: CodeLanguage): Promise<string> {
  const h = await getHighlighter();
  return h.codeToHtml(code.replace(/\n+$/, ""), { lang: shikiLang(lang), ...OPTIONS });
}

// The same, as a tree (for pages made from Markdown).
export async function highlightTree(code: string, lang: CodeLanguage): Promise<Root> {
  const h = await getHighlighter();
  return h.codeToHast(code.replace(/\n+$/, ""), { lang: shikiLang(lang), ...OPTIONS });
}

const LANGUAGES: Record<string, CodeLanguage> = {
  bnl: "bnl", bnlang: "bnl", sh: "bash", bash: "bash", shell: "bash", powershell: "powershell",
  ps1: "powershell", toml: "toml", json: "json", text: "text", txt: "text", html: "html",
};

// The language of a code block: as its fence names it, else guessed from the code
// (commands, compiler messages, or Bnlang).
export function codeLanguage(fence: string | undefined, code: string): CodeLanguage {
  if (fence) return LANGUAGES[fence] ?? "text";
  const lines = code.split("\n").filter((l) => l.trim() !== "");
  if (lines.some((l) => /^(error|warning|note)(\[|:)/.test(l) || /^\s*-->/.test(l))) return "text";
  const command = /^\s*(\$ |bnl |cd |\.\/|npm |npx |node |git |wasmtime |curl |tar |mkdir |export |xattr |#|STM32_Programmer_CLI|dfu-util|avrdude|qemu|gh )/;
  if (lines.every((l) => command.test(l))) return "bash";
  return "bnl";
}
