import { readFileSync } from 'node:fs';

export function readInput(file) {
  return readFileSync(file, 'utf8').trimEnd().split('\n').map((line) => line.trim());
}

// '[9] [*9] [1->9]' or '[9][*9][1->9]' -> ['9', '*9', '1->9']
export function parseButtons(line) {
  return (line.match(/\[[^\]]*\]/g) ?? []).map((button) => button.slice(1, -1));
}

// The display is kept as a string of digits: typing, -> and bksp are text operations,
// only the maths and oct need it as a number
export function press(display, button) {
  // [n] types the digit(s), replacing the starting zero
  if (/^\d+$/.test(button)) return display === '0' ? button : display + button;

  // [a->b] replaces every a with b (Number() then drops any leading zeros)
  if (button.includes('->')) {
    const [from, to] = button.split('->');
    return String(Number(display.replaceAll(from, to)));
  }

  // [oct] shows the number's octal digits: 9 -> 11
  if (button === 'oct') return Number(display).toString(8);

  // [bksp] removes the last digit, back to 0 when nothing is left
  if (button === 'bksp') return display.length > 1 ? display.slice(0, -1) : '0';

  // [*9], [/2], ...: apply the maths to the displayed number (division rounds down: 9 / 2 = 4)
  const value = Number(display);
  const n = Number(button.slice(1));
  switch (button[0]) {
    case '+': return String(value + n);
    case '-': return String(value - n);
    case '*': return String(value * n);
    case '/': return String(Math.floor(value / n));
  }
  throw new Error(`Unknown button: [${button}]`);
}

// Press a sequence of buttons, starting from a display of 0
export function pressAll(buttons) {
  return buttons.reduce(press, '0');
}

export function part1(line, maxPresses = 3) {
  // This goal of this puzzle is to implement a calculator
  // - the calculator initially displays a zero (like a normal calculator)
  // - this calculator has only the buttons presented in the puzzle input
  // - each button function is surrounded by square brackets
  // - A button like [n] types that number on the display - replacing the zero
  // - a button command containing ->, replaces all instances of LHS with RHS
  // - a button with a number preceeded by a mathematical symbol means apply that to the displayed number
  // - oct means convert the display to octal
  // - The objective is to find all the unique numbers reachable by pressing 0 to 3 buttons
  // - Order matters ([9][*9][/2] = 40, [9][/2][*9] = 36), so these are sequences with repetition
  // - the result is the sum of all unique numbers
  // for a calculator with buttons [9] [*9] [/2] [1->9] [oct] [bksp] the total is 4268
  // The sequences for each number are provided in the test.txt file
  const buttons = parseButtons(line);
  const seen = new Set(['0']); // 0 presses
  let displays = ['0'];

  // Each round presses every button on every display reached in the previous round
  for (let presses = 1; presses <= maxPresses; presses++) {
    displays = displays.flatMap((display) => buttons.map((button) => press(display, button)));
    displays.forEach((display) => seen.add(display));
  }

  return [...seen].reduce((sum, display) => sum + Number(display), 0);
}

export function part2(line, maxDigits = 4) {
  // For the second part check every sequence upto the point where the 4 digit display would overflow
  // - a press that would need more than 4 digits isn't allowed; carry on from everything else
  // - with no limit on presses there are endless sequences, so track the numbers reached instead:
  //   a 4 digit display can only show 10,000 numbers, so this always finishes
  // - Given the original example the total of all reachable numbers is now 35332647
  const buttons = parseButtons(line);
  const seen = new Set(['0']);
  let newDisplays = ['0'];

  // Each round presses every button on the numbers first reached in the previous round,
  // until a round finds nothing new
  while (newDisplays.length > 0) {
    const next = [];
    for (const display of newDisplays) {
      for (const button of buttons) {
        const result = press(display, button);
        if (result.length > maxDigits || seen.has(result)) continue;
        seen.add(result);
        next.push(result);
      }
    }
    newDisplays = next;
  }

  return [...seen].reduce((sum, display) => sum + Number(display), 0);
}

// Only runs when executed directly (node X/day_X.js), not when imported by the tests
if (import.meta.main) {
  const data = readInput(new URL('input.txt', import.meta.url));
  console.log(`Part 1 = ${part1(data[0])}`);
  console.log(`Part 2 = ${part2(data[0])}`);
}
