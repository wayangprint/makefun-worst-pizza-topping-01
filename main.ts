// The Worst Pizza Topping — entry runner (revised).
//
// The entry is one fixed line selling the worst pizza topping
// imaginable: not pineapple, but a raw onion wearing a single
// anchovy as a hat — and the onion judges you while you chew.
// The joke lands on the last beat, the judgement.
//
// The program takes no input, reads no clock, touches no network,
// and uses no randomness, so every run writes the exact same bytes.
// The line is echoed to stdout and written to entry.txt with no
// trailing newline, so the file holds exactly one line of 1-140
// characters, inside both the brief's under-200 limit and the
// 1-140 band the sibling one-line competitions seal in RULES.txt.
// A guard refuses to write anything outside that range, so a future
// edit to the line fails loudly here instead of shipping an invalid
// entry. (Caveat: the kit tarball was downloaded but not unpacked
// in this session, so RULES.txt for this exact competition still
// needs a direct check by the parent before submit. The line is
// pure ASCII, so byte count and character count agree.)
//
// Where entry.txt lands:
//   - MAKEFUN_OUTPUT_DIR when that variable is set (the grading
//     sandbox sets it to /output; scratch dirs are used while
//     verifying determinism), otherwise /output when that directory
//     already exists, otherwise next to this script (local runs
//     only). The script folder is never written when an output
//     folder is available: the grading sandbox mounts the repository
//     read-only, so a write there would throw and fail the run.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line, kept as labelled beats so the dismissal of pineapple,
// the topping itself, and the twist stay visible separately while
// the joined sentence stays byte-exact.
const toppingBeats = {
  dismissal: "Forget pineapple, my worst topping is an onion",
  costume: "wearing one anchovy as a hat,",
  verdict: "judging you as you chew.",
};

// Provisional guard range: the brief says under 200 characters;
// the sibling one-line competitions seal entries at 1-140 in
// RULES.txt, and this line is 101 characters, inside both.
const RULES_MIN_CHARS = 1;
const RULES_MAX_CHARS = 140;

function assembleLine(beats: typeof toppingBeats): string {
  return [beats.dismissal, beats.costume, beats.verdict]
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

function checkLineLength(line: string): void {
  const length = [...line].length;
  if (length < RULES_MIN_CHARS || length > RULES_MAX_CHARS) {
    throw new Error(
      `entry is ${length} characters, outside the ${RULES_MIN_CHARS}-${RULES_MAX_CHARS} range`,
    );
  }
}

function outputFolder(): string {
  const override = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim();
  if (override.length > 0) {
    return override;
  }
  if (existsSync("/output")) {
    return "/output";
  }
  return new URL(".", import.meta.url).pathname;
}

function publishLine(folder: string, text: string): void {
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, "entry.txt"), text, "utf8");
  process.stdout.write(`${text}\n`);
}

const line = assembleLine(toppingBeats);
checkLineLength(line);
publishLine(outputFolder(), line);
