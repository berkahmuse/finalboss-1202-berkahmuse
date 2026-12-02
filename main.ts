// Name the Final Boss — one original boss name, nothing else.
// Nyxara: night-dark, pronounceable, sticks after one hearing.
// Dawndevourer: she does not rule the dark, she eats the morning.
import { mkdirSync, writeFileSync } from "node:fs";

const bossName = "Nyxara, Dawndevourer";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bossName, "utf8");
console.log(`entry.txt: ${bossName.length} chars`);
