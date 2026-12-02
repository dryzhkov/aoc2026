import { existsSync, readFileSync } from "node:fs";
import { relative, resolve } from "node:path";

/**
 * Resolves a data file (e.g. input.txt) from either the day directory directly
 * (when run with tsx) or its corresponding src/ directory (when run from dist/).
 */
export function resolveDayFile(dayDir: string, filename = "input.txt"): string {
  const direct = resolve(dayDir, filename);
  if (existsSync(direct)) {
    return direct;
  }

  const distRoot = resolve(process.cwd(), "dist");
  const relFromDist = relative(distRoot, dayDir);
  if (!relFromDist.startsWith("..") && relFromDist !== "") {
    const srcPath = resolve(process.cwd(), "src", relFromDist, filename);
    if (existsSync(srcPath)) {
      return srcPath;
    }
  }

  throw new Error(`Could not find ${filename} for ${dayDir}`);
}

/** Reads the raw text of a day's input file with trailing newlines trimmed. */
export function readInput(dayDir: string, filename = "input.txt"): string {
  return readFileSync(resolveDayFile(dayDir, filename), "utf8").replace(/\r?\n$/, "");
}

/** Reads a day's input file as an array of lines. */
export function readLines(dayDir: string, filename = "input.txt"): string[] {
  const text = readInput(dayDir, filename);
  return text === "" ? [] : text.split(/\r?\n/);
}
