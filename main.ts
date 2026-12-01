// The Funniest Thing Your Washing Machine Would Say
// make.fun bounty: u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3
// Writes one short first-person line in the washing machine's voice to
// /output/entry.txt. Deterministic: the same line on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I spun so hard I saw next Tuesday. Your hoodie still wasn't dry.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
