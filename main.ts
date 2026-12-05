import { writeFileSync, mkdirSync } from "node:fs";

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
  try {
    const p = inputDir();
    const f = p + "/prompt.txt";
    return readFileSync(f, "utf8");
  } catch {
    return "";
  }
}

function main(): void {
  const prompt = readPrompt();
  const payload = {
    line: LINE,
    prompt: prompt.trim(),
    chars: LINE.length,
  };
  const out = outputDir();
  mkdirSync(out, { recursive: true });
  writeFileSync(out + "/entry.json", JSON.stringify(payload, null, 2) + "\n");
  writeFileSync(out + "/entry.txt", LINE + "\n");
}

main();
