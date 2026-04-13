import { program } from "commander";
import { promises as fs } from "node:fs";

program
  .name("ls")
  .description("List directory contents")
  .option("-1", "List one entry per line")
  .option("-a", "Include hidden files starting with .")
  .argument("[path]", "Directory to list", ".");

program.parse();

const dir = program.args[0] ?? ".";
const flags = program.opts();

try {
  let entries = await fs.readdir(dir);

  if (!flags.a) {
    entries = entries.filter((e) => !e.startsWith("."));
  } else {
    entries = [".", "..", ...entries];
  }

  const sorted = entries.sort();

  for (const entry of sorted) {
    console.log(entry);
  }
} catch (err) {
  console.error(`ls: ${dir}: ${err.message}`);
}