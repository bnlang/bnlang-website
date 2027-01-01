// Copies the English guides from the bnl repo into content/docs/en/guides/.
//
//   node scripts/sync-docs.mjs [path to bnl] [--ref <git ref>]
//
// With --ref (a release tag such as v0.15.0) the pages come from that commit, so the site
// shows the docs of a release; without it, from the files as they are now. The Bangla
// guides (content/docs/bn/guides/) are kept by hand: after a sync, `npm run check-docs` lists
// the pages whose Bangla has fallen behind.
import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const refAt = args.indexOf("--ref");
const ref = refAt >= 0 ? args[refAt + 1] : null;
const repo = path.resolve(args.find((a, i) => !a.startsWith("--") && i !== refAt + 1) ?? "../bnl");
const from = "docs/language";
const to = path.resolve("content/docs/en/guides");

function pages() {
  if (!ref) return readdirSync(path.join(repo, from)).filter((f) => f.endsWith(".md"));
  const list = execFileSync("git", ["-C", repo, "ls-tree", "--name-only", `${ref}:${from}`], { encoding: "utf8" });
  return list.split("\n").filter((f) => f.endsWith(".md"));
}

function read(file) {
  if (!ref) return readFileSync(path.join(repo, from, file), "utf8");
  return execFileSync("git", ["-C", repo, "show", `${ref}:${from}/${file}`], { encoding: "utf8" });
}

mkdirSync(to, { recursive: true });
for (const file of pages()) {
  writeFileSync(path.join(to, file), read(file).replace(/\r\n/g, "\n"));
  console.log(`${file}`);
}
console.log(`copied from ${repo}${ref ? ` at ${ref}` : ""}`);
