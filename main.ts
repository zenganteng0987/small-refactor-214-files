// Entry program for the 214-files refactor bounty.
// It emits exactly one commit-style sentence. The humour sits in the
// mismatch: an enormous diff, yet the renamed variable kept the most
// temporary name available, so nothing visibly improved.
import { mkdirSync, writeFileSync } from "node:fs";

const subject =
  "refactor: small rename of one variable across 214 files; it is still called `temp`";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", subject + "\n", "utf8");
console.log(subject);
console.log(`characters: ${subject.length}`);
