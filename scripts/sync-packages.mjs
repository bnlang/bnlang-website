// Reads the package index and each package's repository, and writes what the site shows:
// data/packages.json (the list) and data/packages/<name>.md (each package's README).
//
//   node scripts/sync-packages.mjs [--index <git URL or folder>]
//
// The index (https://github.com/bnlang/bnl-packages) has one <name>.toml per package:
// its name, repo and tags. From the repo come the newest version (its highest vX.Y.Z tag),
// and, at that version, the description of its bnl.toml and its README.md. git does the
// downloading, with the login it already has; the copies are kept in .cache/packages/.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

const DEFAULT_INDEX = "https://github.com/bnlang/bnl-packages";
const args = process.argv.slice(2);
const indexAt = args.indexOf("--index");
const index = indexAt >= 0 ? args[indexAt + 1] : DEFAULT_INDEX;
const cache = path.resolve(".cache/packages");

const git = (...a) => execFileSync("git", a, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });

// A bare copy of `url` in the cache, brought up to date.
function copyOf(url) {
  const dir = path.join(cache, url.replace(/^[a-z]+:\/\//i, "").replace(/[^A-Za-z0-9._-]+/g, "_") + ".git");
  if (existsSync(dir)) git("--git-dir", dir, "fetch", "--quiet", "--force", "--tags", url, "+refs/heads/*:refs/heads/*");
  else git("clone", "--bare", "--quiet", url, dir);
  return dir;
}

function show(dir, revision, file) {
  try {
    return git("--git-dir", dir, "show", `${revision}:${file}`).replace(/\r\n/g, "\n");
  } catch {
    return null;
  }
}

// `key = "value"` and `key = ["a", "b"]` lines of a TOML file (in `section`, or at the top).
function toml(text, section = null) {
  const values = {};
  let current = null;
  for (const raw of text.split("\n")) {
    const line = raw.replace(/#.*$/, "").trim();
    const header = /^\[(.+)\]$/.exec(line);
    if (header) current = header[1];
    const pair = /^([A-Za-z_][\w-]*)\s*=\s*(.+)$/.exec(line);
    if (!pair || current !== section) continue;
    const value = pair[2].trim();
    if (value.startsWith('"')) values[pair[1]] = JSON.parse(value);
    else if (value.startsWith("[")) values[pair[1]] = JSON.parse(value);
  }
  return values;
}

function newestVersion(dir) {
  const versions = git("--git-dir", dir, "tag", "--list")
    .split("\n")
    .map((tag) => /^v?(\d+)\.(\d+)\.(\d+)$/.exec(tag.trim()))
    .filter(Boolean)
    .map((m) => ({ tag: m[0], parts: m.slice(1, 4).map(Number) }));
  versions.sort((a, b) => b.parts[0] - a.parts[0] || b.parts[1] - a.parts[1] || b.parts[2] - a.parts[2]);
  return versions[0] ?? null;
}

const indexDir = copyOf(index);
const files = git("--git-dir", indexDir, "ls-tree", "--name-only", "HEAD")
  .split("\n")
  .filter((f) => f.endsWith(".toml"));

const packages = [];
const problems = [];
for (const file of files) {
  const entry = toml(show(indexDir, "HEAD", file));
  const name = file.slice(0, -".toml".length);
  if (entry.name !== name || !entry.repo) {
    problems.push(`${file}: must give name = "${name}" and repo = "..."`);
    continue;
  }
  let dir;
  try {
    dir = copyOf(entry.repo);
  } catch (error) {
    problems.push(`${name}: cannot get ${entry.repo}: ${String(error.stderr ?? error).trim()}`);
    continue;
  }
  const newest = newestVersion(dir);
  const revision = newest?.tag ?? "HEAD";
  const own = toml(show(dir, revision, "bnl.toml") ?? "", "package");
  if (own.name && own.name !== name) problems.push(`${name}: its bnl.toml names it ${own.name}`);
  if (!newest) problems.push(`${name}: no version yet (a tag like v0.1.0)`);
  const readme = show(dir, revision, "README.md");
  packages.push({
    name,
    repo: entry.repo,
    tags: entry.tags ?? [],
    version: newest ? newest.parts.join(".") : null,
    description: own.description ?? "",
    readme: readme !== null,
  });
  if (readme !== null) {
    mkdirSync("data/packages", { recursive: true });
    writeFileSync(`data/packages/${name}.md`, readme);
  }
}

packages.sort((a, b) => a.name.localeCompare(b.name));
// READMEs of packages no longer in the index go.
if (existsSync("data/packages")) {
  for (const f of readdirSync("data/packages")) {
    if (!packages.some((p) => p.readme && `${p.name}.md` === f)) rmSync(`data/packages/${f}`);
  }
}
writeFileSync("data/packages.json", JSON.stringify(packages, null, 2) + "\n");
for (const p of packages) console.log(`${p.name} ${p.version ?? "(no version)"}`);
for (const p of problems) console.log(`note: ${p}`);
console.log(`${packages.length} package(s) from ${index}`);
