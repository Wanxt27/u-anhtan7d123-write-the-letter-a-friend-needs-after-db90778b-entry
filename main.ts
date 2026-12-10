// Write the Letter a Friend Needs After Their First Crypto Mistake.
//
// A single short, warm letter to a friend who has just made their first
// crypto mistake. It names how the mistake feels, passes on one honest
// lesson worth keeping, and leaves the friend steadier and more willing
// to keep going. Warmth beats cleverness: this is a letter from someone
// who has been there, not a market explainer.
//
// Output: exactly one text file, /output/entry.txt, 1-700 characters.

import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 700;

const LETTER = `Hey — I know that feeling. The shame sitting in your stomach, the replaying of the click, the fear that you just proved you don't belong here. I've been there, and I'm telling you: that feeling is the tuition, not the verdict.

Here's the one thing I'd keep: never put in money you need to sleep well at night. Not a rule on a poster — a promise to yourself. Forget the coin, the timing, the hype for now.

You didn't lose your judgment. You paid for a lesson most people pay for sooner or later. Step away from the charts this weekend. Then come back slower, smaller, and kinder to yourself. I'm still here — and so are you.`;

function main(): void {
  // Gate-check: the sealed scorer requires UTF-8 text of 1-700 characters,
  // not only white space. Refuse to write anything that would fail it.
  const letter = LETTER;
  if (letter.trim().length === 0) {
    throw new Error("letter is empty");
  }
  if (letter.length > MAX_CHARS) {
    throw new Error(
      `letter is ${letter.length} characters, over the ${MAX_CHARS} cap`,
    );
  }

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // Never delete the output directory itself; only the known target file.
  rmSync(join(outDir, "entry.txt"), { force: true });
  writeFileSync(join(outDir, "entry.txt"), letter, "utf8");
  console.log(
    `wrote entry.txt (${letter.length} characters, ${Buffer.byteLength(letter, "utf8")} bytes)`,
  );
}

main();
