import { readLines } from "../lib/io.js";

const inputFile = process.argv[2] ?? "input.txt";
const lines = readLines(import.meta.dirname, inputFile);

function tryWithLength(line: string, length: number): boolean {
  const buckets: Array<Set<string>> = Array.from({ length }, () => new Set());

  for (let i = 0; i < line.length; i++) {
    const bucketIndex = i % length;
    const char = line[i];

    if (char === undefined) {
      throw new Error("Invalid character...");
    }

    if (char === "?") {
      continue;
    }

    if (buckets[bucketIndex].size === 0) {
      buckets[bucketIndex].add(char);
    } else if (!buckets[bucketIndex].has(char)) {
      return false;
    }
  }

  return true;
}

function countInstructions(line: string): number {
  for (let minLength = 1; minLength <= line.length; minLength++) {
    if (tryWithLength(line, minLength)) {
      return minLength;
    }
  }

  throw new Error("No instruction found");
}

function part1(data: string[]): number {
  let instructionCount = 0;

  data.forEach((line) => {
    let c = countInstructions(line);
    console.log(`line: [${line}], min instruction count: ${c}`);
    instructionCount += c;
  });
  return instructionCount;
}

function part2(data: string[]): number {
  const line = data.join("");
  const c = countInstructions(line);
  console.log(`line: [${line}], min instruction count: ${c}`);
  return c;
}

console.log("Part 1:", part1(lines));
console.log("Part 2:", part2(lines));
