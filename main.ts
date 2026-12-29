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
