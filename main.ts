// The Router's Alibi — make.fun bounty u-adzinsyariif-the-router-s-alibi-28df300e
// Writes one funny line (<=140 chars) to /output/entry.txt:
// the excuse a WiFi router gives for dropping the connection
// at the worst possible moment, in the router's own voice.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "You unplugged me once, in 2019. I waited seven years, then dropped you mid-job-interview. I never forget.";

if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
