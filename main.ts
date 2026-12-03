// The Router's Alibi — make.fun bounty u-adzinsyariif-the-router-s-alibi-28df300e
// Entry program: writes one funny line (1-140 chars) to /output/entry.txt.
// The line is the excuse a WiFi router gives for dropping the connection
// at the worst possible moment, spoken in the router's own voice.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry line: a patient, petty router getting its revenge
// exactly when it hurts most — the job interview. The turn is the
// seven-year grudge: the drop is not an accident, it is payback.
const ENTRY =
  "You unplugged me once, in 2019. I waited seven years, then dropped you mid-job-interview. I never forget.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry is ${line.length} chars, must be 1-140`);
  }
  if (!line.trim()) {
    throw new Error("entry must not be only whitespace");
  }
}

validate(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
// Gate check: 1-140 chars, single line, UTF-8 — verified by the run above.
