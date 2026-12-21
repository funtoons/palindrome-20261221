// Longest palindromic substring length, one answer per input line.
// Grader layout: the single case file sits in /input as <id>.in and the
// answers belong in /output as <id>.out. Input is printable ASCII with
// an LF after every line (the last line too), so a character is a byte
// and spaces, punctuation and letter case all count exactly as written.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Manacher radii, odd and even kept apart so no sentinel characters are
// needed (input lines may themselves contain ^, # or $).
// d1[i] = radius count of odd palindromes centred at i: the longest has
// length 2*d1[i]-1. d2[i] = radius of even palindromes centred between
// i-1 and i: the longest has length 2*d2[i].
function longestInLine(bytes: Buffer, start: number, end: number): number {
  const n = end - start;
  if (n === 0) return 0;
  let best = 1;

  const d1 = new Int32Array(n);
  let left = 0;
  let right = -1;
  for (let i = 0; i < n; i++) {
    let k = i > right ? 1 : Math.min(d1[left + right - i], right - i + 1);
    while (
      i - k >= 0 &&
      i + k < n &&
      bytes[start + i - k] === bytes[start + i + k]
    ) {
      k++;
    }
    d1[i] = k;
    if (2 * k - 1 > best) best = 2 * k - 1;
    if (i + k - 1 > right) {
      left = i - k + 1;
      right = i + k - 1;
    }
  }

  if (best === n) return best; // whole line already wins

  const d2 = new Int32Array(n);
  left = 0;
  right = -1;
  for (let i = 0; i < n; i++) {
    let k = i > right ? 0 : Math.min(d2[left + right - i + 1], right - i + 1);
    while (
      i - k - 1 >= 0 &&
      i + k < n &&
      bytes[start + i - k - 1] === bytes[start + i + k]
    ) {
      k++;
    }
    d2[i] = k;
    if (2 * k > best) best = 2 * k;
    if (i + k - 1 > right) {
      left = i - k;
      right = i + k - 1;
    }
  }

  return best;
}

function solve(data: Buffer): string {
  const answers: string[] = [];
  let lineStart = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] === 10) {
      answers.push(String(longestInLine(data, lineStart, i)));
      lineStart = i + 1;
    }
  }
  // Every line ends with LF, so a tail after the last LF is not a line.
  // Only if a file somehow lacks the final LF does the tail count.
  if (lineStart < data.length) {
    answers.push(String(longestInLine(data, lineStart, data.length)));
  }
  return answers.length === 0 ? "" : answers.join("\n") + "\n";
}

const inputDir = "/input";
const outputDir = "/output";
const names = readdirSync(inputDir).filter((name) => name.endsWith(".in"));
for (const name of names) {
  const data = readFileSync(join(inputDir, name));
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, name.slice(0, -3) + ".out"), solve(data));
}
