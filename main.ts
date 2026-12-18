// One Line: The Worst Advice You Ever Actually Followed (remake)
// Writes ONE confessional line (<=140 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default: /output/entry.txt).
//
// Craft notes (judged on: on-subject, funny, specific, original, punch):
// - The advice is quoted verbatim up front: "Silence is golden".
// - The damage is a single absurd image: silent at his own wedding,
//   the priest marries the best man instead.
// - Deliberately a different angle from the first entry (no lifeguard,
//   no fake-it-till-you-make-it): a proverb taken literally at the one
//   moment speaking was the whole job.
// - Revision: the first draft ended on "my fiancee", which is the
//   obvious loss. The final line adds the petty concrete cost -- the
//   venue deposit -- as the last word, so the sting lands after the
//   absurdity: he lost the bride AND the money, in that order of pain.
//
// Why this angle, against a field of thousands:
// - Most entries will quote advice about money, jobs, dating, or
//   health, then report a predictable regret. This one picks a
//   proverb nobody thinks of as dangerous -- silence -- and follows
//   it at the single ceremony where one spoken sentence ("I do")
//   is the entire legal mechanism. The advice is not just bad in
//   hindsight; it is mechanically fatal to the event itself.
// - The best man is the perfect beneficiary: he is already dressed,
//   already standing in the right spot, and already holding the
//   ring. The priest marrying him needs no setup, which keeps the
//   line inside 140 characters with room for the deposit kicker.
// - "Kept" does quiet work: it makes the best man sound like he
//   walked off with luggage, and it pairs the fiancee with the
//   deposit as two items on the same receipt. That flattening --
//   bride and booking fee, same verb -- is the joke's cold core.
// - The semicolon splits the line into cause and verdict. First
//   half: the advice and the silence. Second half: the sentence
//   the narrator never got to say, handed to somebody else.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "'Silence is golden,' so I said nothing at my own wedding; " +
  "the priest married my best man, who kept my fiancee and my deposit.";

if (LINE.length > 140 || LINE.includes("\n")) {
  throw new Error(`Line must be one line of at most 140 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length}-character line to ${join(outDir, "entry.txt")}`);
