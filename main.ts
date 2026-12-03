// Name the Final Boss — one original boss name, nothing else.
// Nyxara: night-dark, pronounceable, sticks after one hearing.
// Dawndevourer: she does not rule the dark, she eats the morning.
import { mkdirSync, writeFileSync } from "node:fs";

const bossName = "Nyxara, Dawndevourer";

// Gate self-check: 1-60 chars, one non-blank line, 1-3 words per the brief.
const words = bossName.trim().split(/\s+/).length;
if (bossName.length < 1 || bossName.length > 60 || /[\r\n]/.test(bossName)) {
  throw new Error(`entry fails gate: ${bossName.length} chars`);
}
if (words < 1 || words > 3) throw new Error(`entry has ${words} words`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bossName, "utf8");
console.log(`entry.txt: ${bossName.length} chars`);
