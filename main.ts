import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputName = readdirSync(inputDir).find((entry) => entry.endsWith(".in"))!;
const input = readFileSync(join(inputDir, inputName));
const lineFeed = Buffer.from([0x0a]);

function splitLines(data: Buffer): Buffer[] {
  const lines: Buffer[] = [];
  let lineStart = 0;

  for (let position = 0; position < data.length; position += 1) {
    if (data[position] === 0x0a) {
      lines.push(data.subarray(lineStart, position));
      lineStart = position + 1;
    }
  }

  if (lineStart < data.length) {
    lines.push(data.subarray(lineStart));
  }

  return lines;
}

function reversedLineBytes(data: Buffer): Buffer {
  if (data.length === 0) return Buffer.alloc(0);

  const lines = splitLines(data);
  const outputParts: Buffer[] = [];
  for (let index = lines.length - 1; index >= 0; index -= 1) {
    outputParts.push(lines[index], lineFeed);
  }

  return Buffer.concat(outputParts);
}

const outputName = inputName.replace(/\.in$/, ".out");
writeFileSync(join(outputDir, outputName), reversedLineBytes(input));
