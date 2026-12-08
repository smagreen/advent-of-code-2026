import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readInput, parseButtons, pressAll, part1, part2 } from './day_5.js';

// Each line of test.txt is "<number>: <buttons pressed>", e.g. "36: [9][/2][*9]"
const sequences = readInput(new URL('test.txt', import.meta.url)).map((line) => {
  const [number, buttons] = line.split(': ');
  return { number, buttons: parseButtons(buttons) };
});

describe('Day 5', () => {
  describe('button sequences from test.txt', () => {
    for (const { number, buttons } of sequences) {
      const name = buttons.length ? buttons.map((b) => `[${b}]`).join('') : '(no buttons pushed)';
      test(`${name} = ${number}`, () => {
        assert.equal(pressAll(buttons), number);
      });
    }
  });

  describe('part 1', () => {
    test('example calculator', () => {
      assert.equal(part1('[9] [*9] [/2] [1->9] [oct] [bksp]'), 4268);
    });
  });

  describe('part 2', () => {
    test('example calculator, 4 digit display', () => {
      assert.equal(part2('[9] [*9] [/2] [1->9] [oct] [bksp]'), 35332647);
    });
  });
});
