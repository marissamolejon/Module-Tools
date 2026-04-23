import { program } from "commander";
import { promises as fs } from "node:fs";

program
  .name("cat")
  .description("Concatenate and print files")
  .option("-n", "Number all output lines")
  .option("-b", "Number non-blank output lines")
  .argument("<path...>", "One or more file paths to read");

program.parse();

const paths = program.args;
const flags = program.opts();

for (const path of paths) {
  try {
    const content = await fs.readFile(path, "utf-8");
    const lines = content.split("\n");
    lines.pop();

    let lineNum = 1;

    for (const line of lines) {
      if (flags.n) {
        console.log(`${String(lineNum).padStart(6)}\t${line}`);
        lineNum++;
      } else if (flags.b) {
        if (line !== "") {
          console.log(`${String(lineNum).padStart(6)}\t${line}`);
          lineNum++;
        } else {
          console.log("");
        }
      } else {
        console.log(line);
      }
    }
  } catch (err) {
    console.error(`cat: ${path}: ${err.message}`);
  }
}
