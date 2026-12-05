import { readFileSync } from 'node:fs';

export function readInput(file) {
  return readFileSync(file, 'utf8').trimEnd().split('\n').map((line) => line.trim());
}

export function part1(data) {
  // TODO: Implement part 1 solution
// 1. Count occurrences
  const counts = new Map();
  for (const n of data) {
    counts.set(n, (counts.get(n) ?? 0) + 1);
  }

// 2. Top 3 values by frequency -> [57, 43, 76]
  const topThreeValues = [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([value]) => +value);

  return topThreeValues[0] * topThreeValues[1] * topThreeValues[2]
}

export function part2(data) {
  // TODO: Implement part 2 solution
    const counts = new Map();
  for (const n of data) {
    counts.set(n, (counts.get(n) ?? 0) + 1);
  }

// 2. Top 3 values by frequency -> [57, 43, 76]
  const bottomThreeValues = [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(-3)
    .map(([value]) => +value);

  return bottomThreeValues[0] * bottomThreeValues[1] * bottomThreeValues[2]

}

// Only runs when executed directly (node X/day_X.js), not when imported by the tests
if (import.meta.main) {
  const data = readInput(new URL('input.txt', import.meta.url));
  console.log(`Part 1 = ${part1(data)}`);
  console.log(`Part 2 = ${part2(data)}`);
}
