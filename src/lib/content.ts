import { readFile } from "node:fs/promises";
import path from "node:path";

const CONTENT = path.join(process.cwd(), "content");

// A file of content/ (read while the site is built), without trailing blank lines.
export async function readContent(file: string): Promise<string> {
  const text = await readFile(path.join(CONTENT, file), "utf8");
  return text.replace(/\r\n/g, "\n").replace(/\n+$/, "\n");
}
