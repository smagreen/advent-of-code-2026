# Advent of Code 2026 🎄

My solutions for [Advent of Code 2026](https://adventofcode.com/2026) implemented in JavaScript (Node.js).

## Structure

Each day has its own directory with:
- `day_X.js` - Main solution file
- `day_X.test.js` - Test cases
- `input.txt` - Puzzle input (not tracked in git)
- `test.txt` - Sample test data from puzzle descriptions

```
advent-of-code-2026/
├── 1/
│   ├── day_1.js
│   ├── day_1.test.js
│   └── test.txt
├── 2/
│   └── ...
├── CODING_GUIDELINES.md
├── create_day.js
└── package.json
```

## Requirements

Node.js 24 or later. No packages to install: tests use Node's built-in test runner (`node:test`).

## Running Solutions

### Individual Days
```bash
node X/day_X.js   # works from any directory: input.txt is found next to the script
```

### Running Tests
```bash
# All tests
npm test

# Re-run on every save
npm run test:watch

# Specific day
node --test X/*.test.js
```

In VS Code, install the recommended **Node.js Test Runner** extension
(`connor4312.nodejs-testing`) to run and debug tests from the Testing panel.

## Daily Workflow

1. **Create new day**
   ```bash
   npm run new -- X   # where X is the day number (safe to re-run: never overwrites)
   ```

2. **Add your puzzle input**
   - Paste your personal puzzle input into `X/input.txt`
   - Paste the example from the puzzle description into `X/test.txt`
   - Put the example answers into `day_X.test.js` (the tests fail until you do)

## Coding Guidelines

This project follows specific coding principles documented in [CODING_GUIDELINES.md](CODING_GUIDELINES.md):

1. **Correctness** > Readability > Minimal code > No premature optimization
2. Start with the **simplest possible approach**
3. Use **plain functions** over classes unless absolutely necessary
4. **Question every line** - "Is this really needed?"

## Progress

| Day | Part 1 | Part 2 | Notes |
|-----|--------|--------|--------|
| 1   | ⭐     | ⭐    | Frequency counting with a Map - product of most / least common values |
| 2   | ⭐     | ⭐    | Walking a repeating track with modular arithmetic - Part 2 maximises distance by grouping letters in reverse track order |
| 3   | ⭐     | ⭐    | Counting squares of trees on a grid - Part 2 adds rotated squares by turning each side 90° |
| 4   | ⭐     | ⭐    | Shortest repeating colour pattern with ? wildcards - Part 2 runs the same check on the whole input as one string |
| 5   | ⭐     | ⭐    | Button calculator - sum of unique numbers reachable in 3 presses; Part 2 explores every number that fits a 4 digit display |


## Notes

- Input files (`input.txt`) are excluded from git for privacy
- Sample test files (`test.txt`) contain example data from puzzle descriptions
- Code prioritizes clarity and simplicity over premature optimization
