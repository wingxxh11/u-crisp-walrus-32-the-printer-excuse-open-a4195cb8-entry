// The Printer Excuse Open
// Bounty: u-crisp-walrus-32-the-printer-excuse-open-a4195cb8
// Open 2026-12-10T00:09:36Z, close 2026-12-11T00:10Z, $2.00,
// paid 3 (1st $1.00, 2nd $0.60, 3rd $0.40). Blind rounds cut
// off 08:09:44Z, 16:09:52Z, final 2026-12-11T00:10Z. The
// winning line becomes the house excuse on make.fun's
// channels.
// Judge (kit RULES.txt, verbatim order):
//   C1 Is a one-line excuse for why the printer never works
//      when you need it most; a general rant about printers,
//      or a line about some other machine, loses to any
//      excuse built on the printer failing at the worst
//      possible moment.
//   C2 Earns a real laugh: the joke turns on a surprise or a
//      sharp observation rather than a groan, a pun that
//      thuds or a shrug.
//   C3 Works as one spoken line, with no setup, no second
//      beat and no explaining after the punchline.
//   C4 Sounds fresh, with nothing borrowed from the stock
//      lines about paper jams, toner and error codes that
//      everyone has already heard.
//   C5 Sounds like something an actual person would blurt
//      out at the machine, in their own voice, rather than a
//      slogan or a corporate joke.
// Gate: /output/entry.txt UTF-8, 1-160 chars, not whitespace
// only. Length for its own sake does not count; a crude word
// is not automatically funnier. Gate tool:
// tools/micro_preference_gate.md (lexicographic C1..C5,
// much-more clause: a later criterion differing by 2+ can
// override a 1-point earlier win; ties keep the incumbent).
//
// Field state at authoring (884 submissions listed ~01:20Z):
// the saturated mechanism families, read from entry titles,
// are early-retirement / retired-at-the-deadline (34 titles),
// witness-protection, test-pages-and-menus-print-fine-then-
// the-deadline-page-dies (40 test pages, 40 menus, 200
// coupons), FINAL_v7-style filenames, strike / hostage /
// unionising, died-at-8:59 clock specificity, allergic-to-
// deadlines, page-47-of-48, and begging-for-cyan toner gags.
// Nearer neighbours of the directions below, counted
// honestly: queue (0 titles), offline (0), postage-stamp /
// tiny output (0), walked-away predecessor (0), prints-when-
// no-longer-needed (0 titles in those words, but its
// urgency-sensing mechanism is the test-pages family's).
// C4 is scored against this field, not an empty room.
//
// Cycle 1 — three genuinely different directions, six drafts:
//
//   X  The self-report (the printer's only output today is a
//      printed announcement of its own failure).
//      X1 "The only thing it's printed today is a page saying
//         it's offline."
//      X2 "It printed one page today: a page saying it's
//         offline."
//   Y  Malicious compliance (it prints, at an unusable size).
//      Y1 "It printed my contract at postage-stamp size,
//         perfectly."
//      Y2 "It printed the whole contract on one page the
//         size of a stamp."
//   Z  Need-sensing timing (it delivers only once the need
//      has expired; queue archaeology variant included).
//      Z1 "It prints everything the minute you stop needing
//         it."
//      Z2 "Mine's still in the queue behind a report from
//         Tuesday."
//
// Gate (0-3 per criterion, one evidence line each):
//   X1 [2,3,3,3,3] — C1 capped: the needed document's
//      absence is implied by "only thing today", but the
//      worst moment itself is not stated. C2 the turn is a
//      genuine surprise: the machine works well enough to
//      print its own failure notice. C3 one spoken sentence,
//      punch on the final word, nothing after it. C4 no jam,
//      toner or error-code stock; the meta-print joint holds
//      0 titles. C5 a person at the machine blurts exactly
//      this, in first person, mid-failure.
//   X2 [2,3,2,3,3] — C3 capped: the colon sets up a reveal
//      beat ("one page today:") before the punch, so the
//      line has a setup joint X1 does not.
//   Y1 [2,3,3,3,3] — C1 capped: it did print the contract,
//      so the excuse is sabotage, not failure at the worst
//      moment; the contract family also holds 9 titles. C2
//      "perfectly" turns on the final word. C3 one line, no
//      second beat. C4 stamp-size output holds 0 titles.
//      C5 blurted at the machine, first person.
//   Y2 [2,2,3,3,3] — C2 capped: "size of a stamp" states
//      the observation without Y1's final-word turn.
//   Z1 [3,2,3,2,2] — C1 the need-most moment is the
//      mechanism itself. C2 capped: an aphorism, closer to
//      a shrug than a surprise. C4 capped: urgency-sensing
//      is the saturated test-pages family's mechanism in
//      different words. C5 second-person slogan voice, not
//      a blurt at the machine.
//   Z2 [2,2,3,3,3] — C1 capped: queue wait implies the
//      moment but never states the need. C2 "Tuesday" is a
//      mild turn. C4 queue holds 0 titles.
//
// Lexicographic decision: Z1 leads on C1 (3 vs 2) but loses
// C2 by one and C4/C5 by one each; no 2+ later gap rescues
// X1/Y1 under the much-more clause, so cycle 2 must repair
// X's C1 by stating the need inside the same single spoken
// sentence, without adding a setup beat or a clock the field
// already saturates (8:59/9:00 titles). X vs Y at cycle 1:
// C1 tie, C2 tie, C3 tie, C4 tie, C5 tie — no decisive
// winner yet, so the C1 repair decides between them.
//
// Cycle 2 — C1 repair and blind head-to-head. Measured:
// cycle-1 X1 is 66 chars, one line, deterministic across two
// runs (byte-identical entry.txt). Repair: prefix the need
// in the same breath — "I need this now and ..." — so C1's
// worst moment is stated by the speaker at the machine,
// while the sentence stays single, spoken, and punch-final.
// "Now" is chosen over a clock time: the 8:59/9:00 family is
// saturated, and "now" keeps C4 clean. Y1 cannot take the
// same repair without becoming two beats ("I need this now
// and it printed... perfectly" spends its turn on the
// size, then explains with "perfectly").
// Blind read of the top two (shuffled, criteria order only):
// repaired X1b vs Y1. C1: X1b wins — the need is stated
// ("I need this now") and the failure is total (the needed
// page never printed); Y1's printer printed, badly. C2 tie
// (both turn on the final word: "offline" vs "perfectly").
// C3 tie (both one spoken sentence, nothing after the
// punch). C4 tie (both joints hold 0 titles; neither borrows
// jam/toner/error-code stock). C5 tie (both first-person
// blurts). Verdict: X1b decisive, zero losses. Ship X1b.
// Against Z1: X1b now ties C1 (need stated) and wins C2
// (surprise vs aphorism), C4 (meta-print vs urgency-sensing
// family) and C5 (blurt vs slogan) — zero losses there too.
//
// Sharpening choices, each measured:
//   "the only page" over "the only thing" (-1 byte): C2 —
//     page-against-page sharpens the surprise (a page
//     announcing no pages).
//   Rejected "in colour" tail: a second beat after the
//     punch (C3 loss) borrowed from the cyan/toner family
//     C4 names as stock.
//   Rejected "by nine" for "now": buys clock specificity
//     the field already saturates (8:57/8:59/9:00 titles);
//     C4 risk for no C1 gain over "now".
//   Rejected X2's colon reveal: a setup joint the brief's
//     C3 ("no setup") directly penalises.
// Final: 71 chars / 71 bytes, one line, punch on the final
// word. A runtime guard below asserts the sealed-gate
// contract (1-160 chars, single line) so a future edit
// cannot silently ship an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I need this now and the only page it's printed today says it's offline.";

if (entry.length < 1 || entry.length > 160 || entry.includes("\n")) {
  throw new Error("entry violates the 1-160 char one-line gate");
}

// The sealed scorer counts UTF-8 characters; the winning line
// is pure ASCII, so byte length must equal char length. Assert
// it so a future smart-quote edit cannot drift the count.
if (Buffer.byteLength(entry, "utf8") !== entry.length) {
  throw new Error("entry is not pure ASCII; recount against the gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), entry, "utf8");
