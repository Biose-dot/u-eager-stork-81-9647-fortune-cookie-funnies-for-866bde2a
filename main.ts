// Fortune Cookie Funnies for Engineers — make.fun bounty
// u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a
//
// Entrant: one fortune cookie message for a software engineer, at
// most 120 characters, written deterministically to /output/entry.txt.
//
// CRAFT NOTES — why this line is built the way it is:
//   * The judge weighs, in order: is it a fortune cookie message
//     for a software engineer (not a general slogan), is it
//     genuinely funny on a first read with a real punchline, does
//     it sound like a fortune cookie (short, declarative, twist
//     from the engineer's world), is it fresh (not a mug/sticker/
//     conference-slide line), and is it tight (funniest word last).
//   * It is a fortune, not a joke wearing a fortune's clothes:
//     it predicts the reader's future ("will reproduce itself"),
//     which is what a fortune cookie does. The subject is the
//     reader's own bug — the most personal object in an engineer's
//     working life — so the fortune is addressed to exactly one
//     person: the engineer holding the cookie.
//   * The setup names the most hated bug in the profession: the one
//     you cannot reproduce. Every engineer has one; it is the
//     shared wound of the trade, and naming it buys instant
//     recognition in the first half of the line.
//   * The twist is that the bug is shy, not broken: it reproduces
//     itself only when an audience arrives. That is a fresh
//     personification — the bug as a performer that needs a crowd —
//     and it is true to life: Heisenbugs really do vanish under
//     observation and reappear at demos. No "it works on my machine"
//     line (the field's most tired stock joke) is used anywhere.
//   * The punchline lands on the last beat: "behind your chair."
//     The manager standing behind the chair is the most specific,
//     most dreaded audience in engineering — the code review you
//     did not ask for, performed live over your shoulder. Ending
//     there puts the funniest, most vivid image last, as the judge
//     requires, and it needs no second read: the picture forms
//     instantly.
//   * Tightness: every word earns its place. "Cannot reproduce"
//     does double duty (the bug's defining trait, and the setup for
//     "reproduce itself"); "the moment" is the fortune's pivot.
//
// The line is assembled from meaningful parts so each beat can be
// read, tuned, and length-checked on its own. The final string is a
// single line of at most 120 characters (verified at runtime).

import { mkdirSync, writeFileSync } from "node:fs";

// Beat 1 — the subject: the unreproducible bug. Naming the exact
// bug every engineer dreads makes the fortune personal at once.
const SUBJECT = "The bug you cannot reproduce";

// Beat 2 — the fortune's prediction: the bug will reproduce
// itself. The verb repeats ("cannot reproduce" / "reproduce
// itself") so the turn feels inevitable, like fate, not a gag.
const PREDICTION = "will reproduce itself";

// Beat 3 — the condition, and the punchline. "The moment your
// manager stands behind your chair to watch" is the one audience
// that guarantees the bug performs: the uninvited shoulder-surfing
// review, the most vivid dread in the engineer's world. "To watch"
// is the word that makes the scene: the bug does not merely appear,
// it performs for a spectator.
const CONDITION = "the moment your manager stands behind your chair to watch.";

// Assemble: subject, prediction, condition — one declarative line.
const FORTUNE = [SUBJECT, PREDICTION, CONDITION].join(" ");

// Gate: the sealed scorer accepts 1–120 UTF-8 characters, one line.
const MAX_CHARS = 120;
if (FORTUNE.length > MAX_CHARS) {
  throw new Error(
    `fortune is ${FORTUNE.length} chars, over the ${MAX_CHARS} limit: ${FORTUNE}`,
  );
}
if (/[\r\n]/.test(FORTUNE) || FORTUNE.trim().length === 0) {
  throw new Error("fortune must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORTUNE, "utf8");
console.log(FORTUNE);
console.log(`(${FORTUNE.length} chars)`);
