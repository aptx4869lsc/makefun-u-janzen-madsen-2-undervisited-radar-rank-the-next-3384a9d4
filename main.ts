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

function readPrompt(): string {
  const dir = inputDir();
  const file = join(dir, "prompt.txt");
  if (existsSync(file)) {
    return readFileSync(file, "utf8").trim();
  }
  return "";
}

function writeOutputs(prompt: string): void {
  const dir = outputDir();
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "line.txt"), LINE + "\n", "utf8");
  writeFileSync(join(dir, "payload.json"), JSON.stringify({ line: LINE, prompt }), "utf8");
}

writeOutputs(readPrompt());
