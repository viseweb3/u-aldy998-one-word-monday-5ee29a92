// One Word Monday
// Entry for make.fun bounty u-aldy998-one-word-monday-5ee29a92
//
// The task: exactly one word or one emoji that sums up Monday, judged on
// how sharply it lands the feeling of a Monday. The gate allows 1-16
// characters. The entry is "Reboot": Monday as the weekly reboot after
// the weekend — the machine (and the human) coming back online, all
// tabs reopening at once, nothing quite loaded yet. Fresh rather than
// the obvious "tired" or "Monday" itself, warm and witty, and it works
// with no explanation: everyone who has ever waited for a Monday
// morning boot-up recognises it at once.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE = "Reboot";

if (LINE.length < 1 || LINE.length > 16) {
  throw new Error(`line must be 1-16 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("line must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Round-trip check: what the grader reads must be exactly the line above.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line");
}

console.log(LINE);
console.log(`(${LINE.length} characters)`);
