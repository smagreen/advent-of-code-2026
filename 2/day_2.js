import { readFileSync } from 'node:fs';

export function readInput(file) {
  return readFileSync(file, 'utf8').trimEnd().split('\n').map((line) => line.trim());
}

const WAYPOINTS = 'roygbv';

export function part1(program) {
  let pointer = 0; // start on the first 'r'
  let count = 0;

  for (const c of program) {
    const target = WAYPOINTS.indexOf(c);
    // Steps forward to indexOf c, wrapping past 'v' back to 'r'.
    // 0 means we're already on c, so we must go a full lap to the next one.
    const distance = (target - pointer + WAYPOINTS.length) % WAYPOINTS.length || WAYPOINTS.length;
    count += distance;
    pointer = target;
  }

  return count;
}

export function part2(program) {
  // Need to order the program to maximise the distance travelled:
  // - group repeated letters together: each repeat costs a full lap
  // - order the groups backwards round the track (v, b, g, y, o, r): stepping back one letter costs
  //   nearly a full lap, stepping forward costs 1
  // - try each letter as the starting group and keep the best
  let best = 0;

  for (const start of WAYPOINTS) {
    const s = WAYPOINTS.indexOf(start);
    // How many letters back from `start` c is, wrapping past 'r' back to 'v'
    const stepsBack = (c) => (s - WAYPOINTS.indexOf(c) + WAYPOINTS.length) % WAYPOINTS.length;
    const rearranged = [...program].sort((a, b) => stepsBack(a) - stepsBack(b)).join('');
    best = Math.max(best, part1(rearranged));
  }

  return best;
}

// Only runs when executed directly (node X/day_X.js), not when imported by the tests
if (import.meta.main) {
  const data = readInput(new URL('input.txt', import.meta.url));
  console.log(`Part 1 = ${part1(data.join(''))}`);
  console.log(`Part 2 = ${part2(data.join(''))}`);
}
