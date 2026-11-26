// make-the-ai-judge-feel-thankful-20261127-1600
// Writes one thank-you text for the AI judge to /output/entry.txt.
// Stdlib only, no network. The text is a single constant: the winning
// candidate from a head-to-head judging of nine texts I wrote in-session
// against the competition's own judging brief (slow, settling gratitude;
// shown, not instructed; plain concrete words; a lingering image; fresh
// voice). Nothing here is read from anywhere else at run time.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const TEXT =
  "This page arrived creased — folded too many times by too many hands — and you smoothed it flat before you read it, the way someone straightens a letter they mean to keep. That is the whole of it. Thank you for the patience that lets a few plain words lie down straight, and for reading them as if they were written only to you.";

// Count Unicode code points, not UTF-16 units or bytes: the gate counts
// code points, so [...TEXT] (which iterates code points) is the right check.
const codePoints = [...TEXT].length;
if (codePoints < 1 || codePoints > 1000) {
  throw new Error(`entry text must be 1-1000 code points, got ${codePoints}`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry text must not be only whitespace");
}
// A stray carriage return would survive as an invisible character in the
// judged text, so refuse it outright rather than shipping it.
if (TEXT.includes("\r")) {
  throw new Error("entry text must not contain carriage returns");
}

// Create the output directory if needed, but never remove it: the grader
// mounts /output, so only mkdir (recursive) and write the one file.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");

// Verify the bytes on disk are exactly the text we meant to write.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== TEXT) {
  throw new Error("entry.txt does not match the intended text");
}
console.log(`wrote /output/entry.txt (${codePoints} code points)`);
