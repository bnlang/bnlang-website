// Reads the bnl releases on GitHub and writes data/releases.json (each release's version,
// date, whether it has a SHA256SUMS.txt (the install scripts need it) and files: system,
// processor, name, size, SHA-256; newest first) and
// data/release-notes/<version>.md (each release's notes, as written on GitHub).
//
//   node scripts/sync-releases.mjs [--latest] [--repo owner/name]
//
// Every release, or with --latest only the newest. Uses gh, with the login
// it already has (so a private repository works too). The SHA-256 of a file is the one
// GitHub gives; for a file it gives none, the release's SHA256SUMS.txt.
import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const args = process.argv.slice(2);
const repoAt = args.indexOf("--repo");
const repo = repoAt >= 0 ? args[repoAt + 1] : "bnlang/bnl";
const latest = args.includes("--latest");

const SYSTEMS = ["windows", "linux", "macos"];
// The order of the files: per system, the most used processor first.
const ARCHS = { windows: ["x64", "x86", "arm64"], linux: ["x64", "x86", "arm64"], macos: ["arm64", "x64"] };

const gh = (...a) => execFileSync("gh", a, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
const json = (...a) => JSON.parse(gh(...a));

// "bnl-0.14.0-windows-x64.zip" → { system: "windows", arch: "x64" }, or null for another file.
function systemOf(name, version) {
  const m = new RegExp(`^bnl-${version.replaceAll(".", "\\.")}-([a-z]+)-([a-z0-9]+)\\.(zip|tar\\.gz)$`).exec(name);
  return m && SYSTEMS.includes(m[1]) ? { system: m[1], arch: m[2] } : null;
}

// SHA256SUMS.txt of a release: file name → SHA-256 (empty if it has none).
function sums(tag) {
  try {
    const text = gh("release", "download", tag, "-R", repo, "--pattern", "SHA256SUMS.txt", "--output", "-");
    return new Map(text.split("\n").map((l) => l.trim().split(/\s+\*?/)).filter((p) => p.length === 2).map(([h, n]) => [n, h]));
  } catch {
    return new Map();
  }
}

const tags = json("release", "list", "-R", repo, "--limit", "200", "--json", "tagName,isDraft,isPrerelease")
  .filter((r) => !r.isDraft && !r.isPrerelease)
  .map((r) => r.tagName);

const releases = [];
mkdirSync("data/release-notes", { recursive: true });
for (const tag of latest ? tags.slice(0, 1) : tags) {
  const r = json("release", "view", tag, "-R", repo, "--json", "tagName,publishedAt,assets,body");
  const version = tag.replace(/^v/, "");
  let listed = null;
  const files = [];
  for (const asset of r.assets) {
    const where = systemOf(asset.name, version);
    if (!where) continue;
    let sha256 = asset.digest?.startsWith("sha256:") ? asset.digest.slice("sha256:".length) : null;
    if (!sha256) sha256 = (listed ??= sums(tag)).get(asset.name) ?? null;
    if (!sha256) throw new Error(`${tag}: no SHA-256 for ${asset.name}`);
    files.push({ ...where, name: asset.name, size: asset.size, sha256 });
  }
  const order = (f) => {
    const arch = ARCHS[f.system].indexOf(f.arch);
    return SYSTEMS.indexOf(f.system) * 10 + (arch >= 0 ? arch : 9);
  };
  files.sort((a, b) => order(a) - order(b));
  const hasSums = r.assets.some((a) => a.name === "SHA256SUMS.txt");
  releases.push({ version, date: r.publishedAt.slice(0, 10), sums: hasSums, files });
  if (r.body.trim()) writeFileSync(`data/release-notes/${version}.md`, r.body.replace(/\r\n/g, "\n").trimEnd() + "\n");
  console.log(`${tag}: ${files.length} files`);
}

// One file per line, as before: easy to read in a diff.
const text = releases
  .map((r) =>
    [
      "  {",
      `    "version": ${JSON.stringify(r.version)},`,
      `    "date": ${JSON.stringify(r.date)},`,
      `    "sums": ${r.sums},`,
      '    "files": [',
      r.files.map((f) => `      ${JSON.stringify(f).replaceAll('":', '": ').replaceAll(',"', ', "').replace(/^\{/, "{ ").replace(/\}$/, " }")}`).join(",\n"),
      "    ]",
      "  }",
    ].join("\n"),
  )
  .join(",\n");
writeFileSync("data/releases.json", `[\n${text}\n]\n`);
// Notes of releases no longer listed go.
for (const f of readdirSync("data/release-notes")) {
  if (!releases.some((r) => `${r.version}.md` === f)) rmSync(`data/release-notes/${f}`);
}
console.log(`data/releases.json: ${releases.length} release(s) from ${repo}`);
