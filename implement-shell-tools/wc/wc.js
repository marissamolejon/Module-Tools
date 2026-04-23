import { program } from "commander";
import { promises as fs } from "node:fs";

program
  .name("wc")
  .description("Word, line, and byte count")
  .option("-l", "Count lines")
  .option("-w", "Count words")
  .option("-c", "Count bytes")
  .argument("<path...>", "One or more file paths");

program.parse();

const paths = program.args;
const flags = program.opts();

let totalLines = 0;
let totalWords = 0;
let totalBytes = 0;

for (const path of paths) {
  try {
    const content = await fs.readFile(path, "utf-8");

    const lines = content.split("\n").length - 1;
    const words = content.trim().split(/\s+/).filter(Boolean).length;
    const bytes = Buffer.byteLength(content, "utf-8");

    totalLines += lines;
    totalWords += words;
    totalBytes += bytes;

    if (flags.l) {
      console.log(`${String(lines).padStart(8)} ${path}`);
    } else if (flags.w) {
      console.log(`${String(words).padStart(8)} ${path}`);
    } else if (flags.c) {
      console.log(`${String(bytes).padStart(8)} ${path}`);
    } else {
      console.log(`${String(lines).padStart(8)}${String(words).padStart(8)}${String(bytes).padStart(8)} ${path}`);
    }
  } catch (err) {
    console.error(`wc: ${path}: ${err.message}`);
  }
}

if (paths.length > 1) {
  if (flags.l) {
    console.log(`${String(totalLines).padStart(8)} total`);
  } else if (flags.w) {
    console.log(`${String(totalWords).padStart(8)} total`);
  } else if (flags.c) {
    console.log(`${String(totalBytes).padStart(8)} total`);
  } else {
    console.log(`${String(totalLines).padStart(8)}${String(totalWords).padStart(8)}${String(totalBytes).padStart(8)} total`);
  }
}