import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";

// The entry word: "Startday".
// Why it fits the naming brief: it reads as a real calendar name (not a
// description, mood, or joke), it is easy to say and remember after one
// hearing, and it fits the feel of the first day of the working week —
// brisk and forward-looking, a fresh start rather than a gloomy Monday.
// It slides into any sentence where "Monday" would go ("see you
// Startday", "Startday morning").
const word = "Startday";

// Guard: the gate requires /output/entry.txt to be UTF-8 text of 1–20
// characters, not only whitespace, and the judge only scores a single
// word with no spaces. Fail loudly here rather than submitting an entry
// that could never be judged. The length is counted in characters, not
// bytes, matching the gate's 1–20 character rule.
if (!/^\S{1,20}$/.test(word) || [...word].length > 20) {
  throw new Error(
    `entry word must be a single word of 1-20 characters, got ${JSON.stringify(word)}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const file = `${outDir}/entry.txt`;
writeFileSync(file, word, "utf8");
chmodSync(file, 0o644);

// Verify the round-trip: what landed on disk must be exactly the word,
// byte for byte, so a bad write can never silently reach the judge.
if (readFileSync(file, "utf8") !== word) {
  throw new Error(`entry.txt round-trip check failed: expected ${JSON.stringify(word)}`);
}
