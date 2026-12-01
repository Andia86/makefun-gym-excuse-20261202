import { mkdirSync, writeFileSync } from "node:fs";

// The funniest gym excuse, as chosen by a head-to-head judging pass
// against the contest brief (one line, an excuse for skipping the gym).
const LINE = "I already burned 300 calories looking for my other gym shoe.";

const MAX_CHARS = 200;

function main(): void {
  const line = LINE.trim();
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry must be 1..${MAX_CHARS} characters, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
}

main();
