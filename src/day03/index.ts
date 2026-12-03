import { readLines } from "../lib/io.js";

const inputFile = process.argv[2] ?? "example.txt";
const lines = readLines(import.meta.dirname, inputFile);

export function part1(data: string[]): number {
  const n = data.length;

  let countSquares = 0;

  for (let size = 2; size <= n; size++) {
    for (let r = 0; r <= n - size; r++) {
      for (let c = 0; c <= n - size; c++) {
        const topLeft = [r, c];
        const topRight = [r, c + size - 1];
        const bottomLeft = [r + size - 1, c];
        const bottomRight = [r + size - 1, c + size - 1];

        if (
          data[topLeft[0]][topLeft[1]] === "#" &&
          data[topRight[0]][topRight[1]] === "#" &&
          data[bottomLeft[0]][bottomLeft[1]] === "#" &&
          data[bottomRight[0]][bottomRight[1]] === "#"
        ) {
          countSquares++;
        }
      }
    }
  }
  return countSquares;
}

export function part2(data: string[]): number | string {
  const n = data.length;

  let countSquares = 0;

  for (let size = 2; size <= n; size++) {
    for (let r = 0; r <= n - size; r++) {
      for (let c = 0; c <= n - size; c++) {
        for (let k = 0; k < size - 1; k++) {
          const top = [r, c + k];
          const right = [r + k, c + size - 1];
          const bottom = [r + size - 1, c + size - 1 - k];
          const left = [r + size - 1 - k, c];

          if (
            data[top[0]][top[1]] === "#" &&
            data[right[0]][right[1]] === "#" &&
            data[bottom[0]][bottom[1]] === "#" &&
            data[left[0]][left[1]] === "#"
          ) {
            countSquares++;
          }
        }
      }
    }
  }
  return countSquares;
}

console.log("Part 1:", part1(lines));
console.log("Part 2:", part2(lines));
