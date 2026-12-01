import { mkdirSync, writeFileSync } from "node:fs";

// Last Words at 1 Percent — the phone's own farewell at 1% battery.
// One line, under 200 characters, in the phone's voice.
// Chosen after a pairwise judge-brief round-robin over six drafts:
// this line tied top and won its head-to-head — the sharpest punchline
// with the truest phone detail (search history only the phone can erase).
const LINE =
  "Goodbye. My final act: deleting his search history. You're welcome, future archaeologists.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
