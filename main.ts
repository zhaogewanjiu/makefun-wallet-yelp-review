// The wallet's one-line Yelp review of its owner's spending, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const stars = 1;
const grievance =
  "the owner keeps whispering \u201cwe deserve this\u201d at checkout, as if I was ever consulted";
const line = `${stars} star: ${grievance}.`;
// One line only: the whole review must stay a single sentence on one line.
if (line.includes("\n") || line.split(/[.!?]/).filter(Boolean).length !== 1) {
  throw new Error("review must be exactly one sentence on one line");
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  writeFileSync("./entry.txt", line + "\n", "utf8");
}
