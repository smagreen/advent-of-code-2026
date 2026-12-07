import { readFileSync } from 'node:fs';

export function readInput(file) {
  return readFileSync(file, 'utf8').trimEnd().split('\n').map((line) => line.trim());
}

// Can a pattern of `length` colours, repeated, produce the target?
// Split the target into `length` groups: positions r, r + length, r + 2*length, ...
// Each group must be a single colour (ignoring ?), because the same pattern colour lands on all of them.
// Compare against every letter seen in the group, not just the neighbour: a ? in between doesn't link o to v.
function patternFits(target, length) {
  for (let r = 0; r < length; r++) {
    let colour = null;
    for (let i = r; i < target.length; i += length) {
      if (target[i] === '?') continue;
      if (colour && target[i] !== colour) return false;
      colour = target[i];
    }
  }
  return true;
}

export function part1(target) {
  // For this puzzle, we are attempting to find the shortest series of patterns that can be repeated through the series
  // - the options are once again ROYGBV, representing colours
  // - we are attempting to find the shortest combination of colours that, repeated, matches the target
  //   (the answer is the pattern's length)
  // - the input contains question marks ?, these are essentially wild cards
  // - rather than replacing each ? with one of ROYGBV (6 choices per ?, too many to try), ? matches any colour
  // - the pattern can overflow the target string, so its length doesn't have to divide the target's length
  for (let length = 1; length < target.length; length++) {
    if (patternFits(target, length)) return length;
  }
  return target.length; // the whole target always works as its own pattern
}

export function part2(lines) {
  // Treat the entire input as one target string, then run the same check as part 1
  return part1(lines.join(''));
}

// Only runs when executed directly (node X/day_X.js), not when imported by the tests
if (import.meta.main) {
  const data = readInput(new URL('input.txt', import.meta.url));
  // One target per line: total the shortest pattern length for every target
  const total = data.reduce((sum, target) => sum + part1(target), 0);
  console.log(`Part 1 = ${total}`);
  console.log(`Part 2 = ${part2(data)}`);
}
