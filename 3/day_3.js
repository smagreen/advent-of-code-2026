import { readFileSync } from 'node:fs';

export function readInput(file) {
  return readFileSync(file, 'utf8').trimEnd().split('\n').map((line) => line.trim());
}

// Turn the grid lines into { size, trees: [{ x, y }, ...] }
// x = column (left to right), y = row (top to bottom), both from 0
export function parseGrid(lines) {
  const trees = [];
  lines.forEach((row, y) => {
    [...row].forEach((cell, x) => {
      if (cell === '#') trees.push({ x, y });
    });
  });
  return { size: lines.length, trees };
}

export function part1({ trees }) {
  // For each tree (top-left corner)
  //  - find each tree to its right on the same row (top-right corner): the gap is the side length
  //  - check for trees the same distance down the Y axis below both (bottom-left and bottom-right)
  //  - count the number of hits where a tree is found at all four coordinates
  const isTree = new Set(trees.map(({ x, y }) => `${x},${y}`));
  let count = 0;

  for (const topLeft of trees) {
    for (const topRight of trees) {
      if (topRight.y !== topLeft.y || topRight.x <= topLeft.x) continue;

      const side = topRight.x - topLeft.x;
      const bottomY = topLeft.y + side;
      if (isTree.has(`${topLeft.x},${bottomY}`) && isTree.has(`${topRight.x},${bottomY}`)) {
        count++;
      }
    }
  }

  return count;
}

export function part2({ trees }) {
  // We're now looking for squares that might be rotated in addition to standard aligned squares
  // - this means we need to check for trees, with equal sides,
  // - at any degree of rotation (all four corners are trees, so the square can't go out of bounds)
  const isTree = new Set(trees.map(({ x, y }) => `${x},${y}`));
  let count = 0;

  for (const a of trees) {
    for (const b of trees) {
      // One side of the square runs from a to b.
      // Only use sides pointing right (or right and down), so each square is counted once
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      if (dx <= 0 || dy < 0) continue;

      // Turn that side 90° to find the other two corners, below a and b
      // (when dy is 0 this is the same axis-aligned check as part 1)
      if (isTree.has(`${a.x - dy},${a.y + dx}`) && isTree.has(`${b.x - dy},${b.y + dx}`)) {
        count++;
      }
    }
  }

  return count;
}

// Only runs when executed directly (node X/day_X.js), not when imported by the tests
if (import.meta.main) {
  const data = readInput(new URL('input.txt', import.meta.url));
  console.log(`Part 1 = ${part1(parseGrid(data))}`);
  console.log(`Part 2 = ${part2(parseGrid(data))}`);
}
