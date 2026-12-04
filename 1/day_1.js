import { readFileSync } from 'node:fs';

export function readInput(file) {
  return readFileSync(file, 'utf8').trimEnd().split('\n').map((line) => line.trim());
}

export function part1(data) {
  // TODO: Implement part 1 solution
  return 0;
}

export function part2(data) {
  // TODO: Implement part 2 solution
  return 0;
}

// Only runs when executed directly (node X/day_X.js), not when imported by the tests
if (import.meta.main) {
  const data = readInput(new URL('input.txt', import.meta.url));
  console.log(`Part 1 = ${part1(data)}`);
  console.log(`Part 2 = ${part2(data)}`);
}
