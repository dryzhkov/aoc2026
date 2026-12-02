import { readLines } from "../lib/io.js";

const inputFile = process.argv[2] ?? "input.txt";
const lines = readLines(import.meta.dirname, inputFile);

export function part1(data: string[]): number {
  const pairs = new Map<number, number>();
  data.forEach(line => {
    const n = Number(line);
    if (Number.isNaN(n)) {
      throw new Error("invalid number")
    }

    if (!pairs.has(n)) {
      pairs.set(n, 1);
    } else {
      pairs.set(n, pairs.get(n)! + 1)
    }
  });

  const results = pickTopK(pairs, 3);

  return results[0] * results[1] * results[2];

}

function pickTopK(pairs: Map<number, number>, k: number): number[] {
  const result: [number, number][] = [];

  for (const [key, val] of pairs) {
    if (result.length === k && val <= result[k - 1][1]) {
      continue;
    }

    result.push([key, val]);

    result.sort((a, b) => b[1] - a[1]);

    if (result.length > k) {
      result.pop();
    }
  }

  return result.map(([key]) => key);
}

export function part2(data: string[]): number {
  const pairs = new Map<number, number>();
  data.forEach(line => {
    const n = Number(line);
    if (Number.isNaN(n)) {
      throw new Error("invalid number")
    }

    if (!pairs.has(n)) {
      pairs.set(n, 1);
    } else {
      pairs.set(n, pairs.get(n)! + 1)
    }
  });

  const results = pickBottomK(pairs, 3);

  return results[0] * results[1] * results[2];
}

function pickBottomK(pairs: Map<number, number>, k: number): number[] {
  const result: [number, number][] = [];

  for (const [key, val] of pairs) {
    if (result.length === k && val > result[k - 1][1]) {
      continue;
    }

    result.push([key, val]);

    result.sort((a, b) => a[1] - b[1]);

    if (result.length > k) {
      result.pop();
    }
  }

  return result.map(([key]) => key);
}

console.log("Part 1:", part1(lines));
console.log("Part 2:", part2(lines));
