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
  if (!existsSync(dir)) return "";
  for (const name of ["prompt.txt", "input.txt", "prompt.md"]) {
    const p = join(dir, name);
    if (existsSync(p)) {
      try {
        return readFileSync(p, "utf8").trim();
      } catch {
        /* ignore */
      }
    }
  }
  return "";
}

function main(): void {
  const prompt = readPrompt();
  const out = outputDir();
  if (!existsSync(out)) mkdirSync(out, { recursive: true });

  writeFileSync(join(out, "line.txt"), LINE + "\n");
  writeFileSync(
    join(out, "payload.json"),
    JSON.stringify(
      { line: LINE, prompt: prompt || null, chars: LINE.length },
      null,
      2,
    ) + "\n",
  );
}

main();
