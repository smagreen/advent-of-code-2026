# Advent of Code 2026 - Coding Guidelines

## Priority Order for All Solutions:
1. **Correctness** - Solution must work
2. **Readability** - Code should be immediately understandable
3. **Minimal code** - Fewest lines that still maintain clarity
4. **No premature optimization** - Don't optimize until it works

## Implementation Rules:
- Start with the **simplest possible approach**
- Use **plain functions** over classes unless absolutely necessary
- Avoid **unnecessary abstractions** or design patterns
- **Question every line** - "Is this really needed?"
- **Direct path to solution** - map logic directly to problem description
- Eliminate **duplicate code** and redundant operations

## Red Flags to Avoid:
- Classes when functions would suffice
- Passing the same parameters repeatedly
- Multiple functions doing similar things
- Complex inheritance or abstractions
- More than ~50 lines for simple problems

## Good Patterns:
- Single responsibility functions
- Array methods (`map`, `filter`, `reduce`) where appropriate
- Direct `Set` / `Map` operations
- `const` by default, `let` only when reassigning
- Minimal parameter passing
- Clear variable names

## JavaScript Gotchas for AoC:
- **Big numbers:** plain numbers lose precision above 2^53 (~9 × 10^15).
  If an answer might get that large, use `BigInt` (`10n`, `BigInt(x)`).
- **Numeric sort:** `arr.sort()` sorts as strings; use `arr.sort((a, b) => a - b)`.
- **Set/Map keys:** arrays compare by reference, so `new Set([[1, 2]]).has([1, 2])` is false.
  Use string keys like `` `${x},${y}` ``.
- **Modulo:** `-1 % 5` is `-1`; use `((n % m) + m) % m` to wrap negatives.

## Example Structure:
```js
export function readInput(file) {
  // Simple file reading
}

export function part1(data) {
  // Direct solution approach
}

export function part2(data) {
  // Build on part1 or use shared utilities
}

if (import.meta.main) {
  // Simple execution
}
```

Remember: **Simple and correct beats complex and clever**
