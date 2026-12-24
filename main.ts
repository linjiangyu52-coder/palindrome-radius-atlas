// Radius Atlas — longest palindromic substring length, one answer per line.
//
// For every line we chart two radius maps over the raw bytes:
//   odd[i]  = how many palindromes are centred exactly on byte i
//             (so the longest odd palindrome there spans 2*odd[i]-1 bytes)
//   even[i] = how many palindromes are centred between bytes i-1 and i
//             (longest even palindrome there spans 2*even[i] bytes)
// Both maps are filled in linear time by reusing the mirror image of each
// centre inside the rightmost palindrome found so far (Manacher's idea),
// with no sentinel characters inserted, so lines may freely contain
// '^', '#', '$' or any other printable byte. Characters are compared
// exactly: case, spaces and punctuation all count. A line whose whole
// length is already matched stops early, and the two radius maps are
// scratch buffers grown by doubling and reused for every line.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LF = 10;

/** Longest palindromic substring length of bytes[start..end). */
function longestPalindrome(
  bytes: Buffer,
  start: number,
  end: number,
  odd: Int32Array,
  even: Int32Array,
): number {
  const n = end - start;
  if (n === 0) return 0;
  let best = 1;

  // Odd centres.
  let left = 0;
  let right = -1; // rightmost odd palindrome covers [left, right]
  for (let i = 0; i < n; i++) {
    let radius = i > right ? 1 : Math.min(odd[left + right - i], right - i + 1);
    while (
      i - radius >= 0 &&
      i + radius < n &&
      bytes[start + i - radius] === bytes[start + i + radius]
    ) {
      radius++;
    }
    odd[i] = radius;
    if (i + radius - 1 > right) {
      left = i - radius + 1;
      right = i + radius - 1;
    }
    const length = 2 * radius - 1;
    if (length > best) {
      best = length;
      if (best === n) return best; // the whole line; nothing can beat it
    }
  }

  // Even centres (centre sits between i-1 and i). An even palindrome can
  // be at most the largest even number <= n, so stop once best reaches it.
  const evenCeiling = n % 2 === 0 ? n : n - 1;
  left = 0;
  right = -1;
  for (let i = 0; i < n && best < evenCeiling; i++) {
    let radius = i > right ? 0 : Math.min(even[left + right - i + 1], right - i + 1);
    while (
      i - radius - 1 >= 0 &&
      i + radius < n &&
      bytes[start + i - radius - 1] === bytes[start + i + radius]
    ) {
      radius++;
    }
    even[i] = radius;
    if (i + radius - 1 > right) {
      left = i - radius;
      right = i + radius - 1;
    }
    const length = 2 * radius;
    if (length > best) best = length;
  }

  return best;
}

function solve(input: Buffer): string {
  // Scratch radius maps, grown by doubling to the longest line seen.
  let capacity = 1024;
  let odd = new Int32Array(capacity);
  let even = new Int32Array(capacity);
  const answers: string[] = [];

  let lineStart = 0;
  for (let i = 0; i <= input.length; i++) {
    if (i < input.length && input[i] !== LF) continue;
    // A line ends at i. The piece after a final LF is not a line:
    // when the file ends with LF, i reaches input.length with
    // lineStart === input.length, and that empty tail is dropped.
    if (i === input.length && lineStart === input.length && input.length > 0) break;
    const lineLength = i - lineStart;
    if (lineLength > capacity) {
      while (capacity < lineLength) capacity *= 2;
      odd = new Int32Array(capacity);
      even = new Int32Array(capacity);
    }
    answers.push(String(longestPalindrome(input, lineStart, i, odd, even)));
    lineStart = i + 1;
  }
  return answers.length === 0 ? "" : answers.join("\n") + "\n";
}

function main(): void {
  const argv = process.argv.slice(2);
  let inputPath = argv[0];
  let outputPath = argv[1];
  if (!inputPath) {
    const names = readdirSync("/input").filter((name) => name.endsWith(".in"));
    if (names.length !== 1) {
      throw new Error(`expected exactly one .in file in /input, found ${names.length}`);
    }
    inputPath = join("/input", names[0]);
    outputPath = join("/output", names[0].slice(0, -3) + ".out");
  }
  const input = readFileSync(inputPath);
  const output = solve(input);
  mkdirSync(join(outputPath, ".."), { recursive: true });
  writeFileSync(outputPath, output);
}

main();
