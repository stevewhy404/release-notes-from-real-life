import { mkdirSync, writeFileSync } from "node:fs";

// One line (max 160 chars) — a brutally honest changelog entry for an
// everyday habit: the morning snooze loop. Flat release-note tone, version
// number + bug ID, concrete numbers (9 snoozes, 47 minutes, a 9 a.m.
// meeting), punchline last.
const LINE =
  "v1.4.2 — Fixed snooze loop (BUG-417): user hit snooze 9 times, arrived 47 minutes late to a 9 a.m. meeting, and blamed the alarm.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = `${outDir}/entry.txt`;

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry length ${LINE.length} outside gate 1-160`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
