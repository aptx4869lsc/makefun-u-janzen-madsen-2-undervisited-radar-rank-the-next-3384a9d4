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
  return "/output";
}

function readPrompt(): string {
  const dir = inputDir();
  const candidates = ["prompt.txt", "prompt.md", "input.txt", "task.txt"];
  for (const name of candidates) {
    const p = join(dir, name);
    if (existsSync(p)) {
      try {
        return readFileSync(p, "utf8").trim();
      } catch {
        /* try next */
      }
    }
  }
  return "";
}

function main(): void {
  const prompt = readPrompt();
  const payload = { line: LINE, prompt };
  const outDir = outputDir();
  try {
    mkdirSync(outDir, { recursive: true });
  } catch {
    /* directory may already exist */
  }
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
  writeFileSync(join(outDir, "payload.json"), JSON.stringify(payload, null, 2) + "\n", "utf8");
}

main();
