import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You call it a breakout; Roblox calls it a Tuesday, and the game you're " +
  "pitching is already dead on arrival because you checked the charts instead " +
  "of the server list.";

function inputDir(): string {
  const env = process.env.MAKEFUN_INPUT_DIR;
  if (env && env.trim().length > 0) return env;
  return "/input";
}

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env && env.trim().length > 0) return env;
  return "/output";
}

function readInput(): string {
  const dir = inputDir();
  if (!existsSync(dir)) return "";
  try {
    const entries = readFileSync(join(dir, "prompt.txt"), "utf8");
    return entries.trim();
  } catch {
    return "";
  }
}

function writeOutput(text: string): void {
  const dir = outputDir();
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), text + "\n", "utf8");
  writeFileSync(
    join(dir, "entry.json"),
    JSON.stringify({ line: text, bytes: Buffer.byteLength(text, "utf8") }) + "\n",
    "utf8"
  );
}

const prompt = readInput();
const line = prompt ? prompt : LINE;
writeOutput(line);
