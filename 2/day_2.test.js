import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { part1, part2 } from './day_2.js';

describe('Day 2', () => {
  describe('part 1', () => {
    test('obbvb', () => {
      assert.equal(part1('obbvb'), 16);
    });

    test('roygbv', () => {
      assert.equal(part1('roygbv'), 11);
    });

    test('vbgyor', () => {
      assert.equal(part1('vbgyor'), 30);
    });

    test('vvvvvv', () => {
      assert.equal(part1('vvvvvv'), 35);
    });
  });

  describe('part 2', () => {
    test('vrvbvg', () => {
      assert.equal(part2('vrvbvg'), 33);
    });

    test('groovyyoyo', () => {
      assert.equal(part2('groovyyoyo'), 55);
    });

    test('roygbvroygbvroygbv', () => {
      assert.equal(part2('roygbvroygbvroygbv'), 103);
    });
  });
});
