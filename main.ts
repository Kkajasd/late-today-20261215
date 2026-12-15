// One Line: The Funniest Reason You Are Running Late Today.
// Gate: /output/entry.txt, UTF-8, 1-200 characters.
// Judge order: funny late excuse > unexpected > memorable/quotable >
// vivid and specific > tight single sentence. No traffic/alarm/oversleep.
//
// Candidates weighed:
//  A. "My cat sat on my clean shirt, looked me in the eye, and slowly
//     became part of the outfit."
//     REJECTED: funny image, but it never quite says why I am late.
//  B. "Sorry, the lift stopped between floors and the man beside me chose
//     that moment to pitch his crypto coin."
//     DECENT: vivid and unexpected, but the stuck lift does the work and
//     the crypto pitch is a second joke competing with the first.
//  C. "I was ready at eight, then my house keys staged a protest from
//     inside the locked car."
//     REJECTED: personified keys are a shape many entrants will use, and
//     locking keys in the car is a stock mishap.
//  D. Draft winner: a neighbour's toddler, a shoe hidden in the washing
//     machine, and a negotiation. Specific small scene, nobody else's
//     excuse, and the bargaining is the memorable turn.
//
// Revision (draft -> final):
//  - "negotiate to get it back" was vague; the ransom is now concrete:
//    "negotiate its release with a biscuit" — a hostage exchange paid in
//    toddler currency is the quotable beat, and it lands last.
//  - Comma after "late" -> em dash, so the apology and the absurd cause
//    collide instead of trailing into each other.
//  - Kept "left shoe": one shoe missing is funnier and more specific
//    than both, and it explains why I could not just leave.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry I'm late — my neighbour's toddler hid my left shoe in the washing machine, and I had to negotiate its release with a biscuit.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
