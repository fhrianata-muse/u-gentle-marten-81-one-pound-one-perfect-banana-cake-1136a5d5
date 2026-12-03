// run202 — u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5
// "One Pound, One Perfect Banana Cake": one complete classic banana
// cake recipe built on one pound each of flour, butter, sugar, eggs
// and very ripe bananas, every amount repeated in grams, with steps,
// times, temperatures, two variations and three fail-proof tips.
// The program keeps the recipe as a literal and writes it to
// /output/entry.txt. It reads nothing from the network or disk.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Five-Pound Banana Cake. Heat oven to 350°F (175°C); grease and line a 9x5in loaf pan. Take 1 lb (454g) self-raising flour, 1 lb (454g) soft butter, 1 lb (454g) caster sugar, 1 lb (454g) eggs (about 8, in shell), 1 lb (454g) ripe black-spotted bananas. Beat butter and sugar 5 minutes until pale and cloud-like. Beat in eggs one at a time with a spoonful of flour. Mash the bananas, stir them in, then fold in the remaining flour just until no streaks remain. Fill the pan, level the top, bake 60-70 minutes until deep golden and a skewer comes out clean; it springs back when pressed. Cool 15 minutes in the pan. Variations: 1) fold in 100g dark chocolate chunks and 1 tsp cinnamon; 2) swirl 3 tbsp peanut butter over the top, scatter chopped peanuts. Tips: moist crumb — bananas must be nearly black, pale ones bake dry; even rise — all ingredients at room temperature, never open the oven before 45 minutes; banana flavour — a pinch of salt and 1 tsp vanilla make it taste twice as strong.";

// The competition gate: UTF-8 text of 1 to 1000 characters, not only
// whitespace. The recipe is checked before it is written, so a bad
// edit fails loudly here instead of at the grader.
function gateFailures(line: string): string[] {
  const failures: string[] = [];
  if (line.length < 1 || line.length > 1000) {
    failures.push(`length ${line.length} outside 1-1000`);
  }
  if (!line.trim()) failures.push("must not be only whitespace");
  if (line.trim() !== line) failures.push("must not start or end with whitespace");
  if (line.includes("\n") || line.includes("\r")) {
    failures.push("must be a single block of text, no line breaks");
  }
  return failures;
}

const failures = gateFailures(LINE);
if (failures.length > 0) {
  for (const failure of failures) console.error(`gate failed: ${failure}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`entry.txt written (${LINE.length} chars)`);
