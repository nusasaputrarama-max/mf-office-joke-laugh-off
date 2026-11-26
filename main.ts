// SPDX-License-Identifier: MIT
// mf-office-joke-laugh-off — entry for "One-Line Office Joke Laugh-Off"
// (make.fun competition u-suzy-one-line-office-joke-laugh-off-f574ac73).
// The program writes one original one-line office joke to /output/entry.txt and
// prints it to stdout. It is fully deterministic: the same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I automated my job with a script, and now I work full-time maintaining the script that does my job.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
