import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readInput, parseGrid, part1, part2 } from './day_3.js';

const example = readInput(new URL('test.txt', import.meta.url));

describe('Day 3', () => {
  test('parseGrid finds every tree and the grid size', () => {
    const grid = parseGrid([
      '#..',
      '..#',
      '.#.',
    ]);
    assert.deepEqual(grid, {
      size: 3,
      trees: [
        { x: 0, y: 0 },
        { x: 2, y: 1 },
        { x: 1, y: 2 },
      ],
    });
  });

  describe('part 1', () => {
    test('Example 1 - contains one square', () => {
      const grid = parseGrid([
        '#...#',
        '.....',
        '.....',
        '.....',
        '#...#'
      ]);

      assert.equal(part1(grid), 1);
    });

    test('Example 2 - contains two squares', () => {
      const grid = parseGrid([
        '.##...',
        '.##.#',
        '.....',
        '#.##.',
        '..##.'
      ]);

      assert.equal(part1(grid), 2);
    });

    test('Example 3 - contains thirty squares', () => {
      const grid = parseGrid([
        '#####',
        '#####',
        '#####',
        '#####',
        '#####'
      ]);

      assert.equal(part1(grid), 30);
    });
  });

  describe('part 2', () => {
    
    test('Example 1 - contains one squares', () => {
      const grid = parseGrid([
        '.#...',
        '....#',
        '.....',
        '#....',
        '...#.'
      ]);

      assert.equal(part2(grid), 1);
    });  
    
    test('Example 2 - contains five squares', () => {
      const grid = parseGrid([
        '#.###',
        '.##.#',
        '##.##',
        '.#.#.',
        '.##.#'
      ]);

      assert.equal(part2(grid), 5);
    });  


    test('Example 3 - contains 196 squares', () => {
      const grid = parseGrid([
        '#######',
        '#######',
        '#######',
        '#######',
        '#######',
        '#######',
        '#######'
      ]);

      assert.equal(part2(grid), 196);
    });
  });
});
