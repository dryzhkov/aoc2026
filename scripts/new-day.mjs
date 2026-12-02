import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const dayArg = process.argv[2];

if (!dayArg) {
  console.error("Usage: npm run new -- <day>");
  console.error("Example: npm run new -- 2");
  process.exit(1);
}

const dayFolder = /^\d+$/.test(dayArg)
  ? `day${String(Number(dayArg)).padStart(2, "0")}`
  : dayArg;

const dir = resolve(root, "src", dayFolder);
if (existsSync(dir)) {
  console.error(`Directory src/${dayFolder} already exists.`);
  process.exit(1);
}

mkdirSync(dir, { recursive: true });

const template = `import { readLines } from "../lib/io.js";

const inputFile = process.argv[2] ?? "input.txt";
const lines = readLines(import.meta.dirname, inputFile);

export function part1(data: string[]): number | string {
  return data.length;
}

export function part2(data: string[]): number | string {
  return 0;
}

console.log("Part 1:", part1(lines));
console.log("Part 2:", part2(lines));
`;

writeFileSync(resolve(dir, "index.ts"), template);
writeFileSync(resolve(dir, "input.txt"), "");
writeFileSync(resolve(dir, "example.txt"), "");

console.log(`Created src/${dayFolder}/`);
console.log(`  - src/${dayFolder}/index.ts`);
console.log(`  - src/${dayFolder}/input.txt`);
console.log(`  - src/${dayFolder}/example.txt`);
