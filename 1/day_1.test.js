import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readInput, part1, part2 } from './day_1.js';

const example = readInput(new URL('test.txt', import.meta.url));

describe('Day 1', () => {
  test('part 1 example', () => {
    // TODO: replace with the example answer from the puzzle description
    assert.equal(part1(example), 186276);
  });

  test('part 2 example', () => {
    // TODO: replace with the example answer from the puzzle description
    assert.equal(part2(example), 'TODO');
  });
});
