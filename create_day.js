#!/usr/bin/env node
/**
 * Script to create a new Advent of Code day structure
 * Usage: node create_day.js <day_number>   (or: npm run new -- <day_number>)
 */

import { existsSync, mkdirSync, writeFileSync } from 'node:fs';

const dayTemplate = () => `import { readFileSync } from 'node:fs';

export function readInput(file) {
  return readFileSync(file, 'utf8').trimEnd().split('\\n').map((line) => line.trim());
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
  console.log(\`Part 1 = \${part1(data)}\`);
  console.log(\`Part 2 = \${part2(data)}\`);
}
`;

const testTemplate = (n) => `import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readInput, part1, part2 } from './day_${n}.js';

const example = readInput(new URL('test.txt', import.meta.url));

describe('Day ${n}', () => {
  test('part 1 example', () => {
    // TODO: replace with the example answer from the puzzle description
    assert.equal(part1(example), 'TODO');
  });

  test('part 2 example', () => {
    // TODO: replace with the example answer from the puzzle description
    assert.equal(part2(example), 'TODO');
  });
});
`;

/** Write a file only if it doesn't exist, so re-running never clobbers work */
function writeIfMissing(url, name, content) {
  if (existsSync(url)) {
    console.log(`   ⏭️  ${name} already exists, left untouched`);
    return;
  }
  writeFileSync(url, content, 'utf8');
  console.log(`   📄 ${name}`);
}

function createDay(n) {
  const dayDir = new URL(`${n}/`, import.meta.url);
  mkdirSync(dayDir, { recursive: true });
  console.log(`✅ Day ${n} structure in ${n}/:`);
  writeIfMissing(new URL(`day_${n}.js`, dayDir), `day_${n}.js`, dayTemplate());
  writeIfMissing(new URL(`day_${n}.test.js`, dayDir), `day_${n}.test.js`, testTemplate(n));
  // Paste your puzzle input / the example data from the puzzle into these
  writeIfMissing(new URL('input.txt', dayDir), 'input.txt', '');
  writeIfMissing(new URL('test.txt', dayDir), 'test.txt', '');
}

const args = process.argv.slice(2);
if (args.length !== 1) {
  console.log('Usage: node create_day.js <day_number>');
  process.exit(1);
}
const day = Number(args[0]);
if (!Number.isInteger(day)) {
  console.log('Day number must be an integer');
  process.exit(1);
}
if (day < 1 || day > 25) {
  console.log('Day number must be between 1 and 25');
  process.exit(1);
}
createDay(day);
