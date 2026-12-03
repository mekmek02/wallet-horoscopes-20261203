// Wallet Horoscopes for Next Week (Node 22, standard library only).
//
// The grader runs this file twice in a sandbox with no network; both runs
// must write identical bytes to /output/entry.txt. The entry is one fixed
// line, so the output is deterministic by construction: no clock, no
// randomness, no input, no network, nothing read from outside this file.
//
// The brief: a single line of at most 20 words forecasting the week ahead
// for a crypto wallet in horoscope form, judged first on whether it reads
// as that horoscope, then on the laugh, then on how painfully true it
// feels, then on compression and fresh phrasing. The gate accepts UTF-8
// text of 1 to 140 characters that is not only white space.
//
// The line spends its first clause on the horoscope frame (next week,
// fortune, your wallet) and its second on the reversal: the wallet's
// richest coin is rich only on paper, because its sole buyer is its owner.
// Thirteen words, seventy-six characters, plain ASCII, no stock astrology
// and no trading slang, and the punch lands on the final word.
//
// Before writing, the program checks its own line against the brief and
// the gate, and refuses to hand in anything either would reject, so a
// careless edit to the line fails loudly here instead of at grading.
//
// Locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const line =
  "Next week, fortune crowns your wallet: its richest coin's only buyer is you.";

const words = line.trim().split(/\s+/).length;
const characters = [...line].length;

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (words > 20) {
  throw new Error(`entry has ${words} words, over the 20-word limit`);
}
if (characters < 1 || characters > 140) {
  throw new Error(`entry has ${characters} characters, outside 1..140`);
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
