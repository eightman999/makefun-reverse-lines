// Decode the input as latin1 so every byte maps to exactly one character.
// This is byte-exact for arbitrary UTF-8 text because each byte maps to the character of the same code point, so multi-byte characters, byte-order marks and NUL bytes survive untouched, and re-encoding as latin1 restores the original bytes.
// Split the text on LF only, then drop the single empty piece left by a trailing LF.
// An empty input stays empty; otherwise reverse the list of lines in place.
// Join the lines with LF endings plus one final LF and write synchronously as latin1.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDir).find((file) => file.endsWith(".in"))!;
const text = readFileSync(join(inputDir, name), "latin1");
let out = "";
if (text !== "") {
  const lines = text.split("\n");
  if (lines[lines.length - 1] === "") lines.pop();
  lines.reverse();
  out = lines.join("\n") + "\n";
}
writeFileSync(join(outputDir, name.replace(/\.in$/, ".out")), out, "latin1");
