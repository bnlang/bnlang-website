// Puts the code of the Bangla pages (content/<folder>/bn/) into Bangla: the keywords and the
// library's names, with `bnl translate`. Commands and programs' output stay as they are.
//
//   BNL=path/to/bnl node scripts/translate-docs.mjs        (or bnl on the PATH)
//
// Run it after writing or changing a Bangla page; `npm run check-docs` then checks that the
// code still matches the English page's.
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

import { canTranslate, codeBlocks, isProgram, markdownFiles, translate } from "./bangla-code.mjs";
import { FOLDERS } from "./folders.mjs";

if (!canTranslate()) {
  console.log("needs a bnl with `bnl translate`: put it on the PATH or in BNL");
  process.exit(1);
}

let changed = 0;
for (const folder of FOLDERS) {
  const root = path.resolve("content", folder, "bn");
  let files;
  try {
    files = markdownFiles(root);
  } catch {
    continue;
  }
  for (const file of files) {
    const full = path.join(root, file);
    const text = readFileSync(full, "utf8");
    const blocks = codeBlocks(text).filter((b) => isProgram(b.fence, b.code));
    const done = translate(
      blocks.map((b) => b.code),
      "bn",
    );
    let out = text;
    for (let i = blocks.length - 1; i >= 0; i--) out = out.slice(0, blocks[i].start) + done[i] + out.slice(blocks[i].end);
    if (out !== text) {
      writeFileSync(full, out);
      changed++;
      console.log(`${folder}/bn/${file}`);
    }
  }
}
console.log(`${changed} page(s) changed`);
