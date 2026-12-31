import React, { useState } from 'react';

// The first part of examples/valid/full_language.mc in the compiler repository,
// with the output the compiler gives for it (examples/output/full_language.stdout).
const OUTPUT = [
  'x = 3', 'total = 0', 't1 = 1.5 + 0.5', 'scale = t1', 'active = true', '.L1:', 't2 = x > 0',
  't3 = active && t2', 'ifFalse t3 goto .L2', 't4 = x * 2', 't5 = total + t4', 'total = t5', 't6 = x % 2',
  'total@2 = t6', 'print total@2', 't7 = x - 1', 'x = t7', 't8 = x == 0', 't9 = ! t8', 'active = t9', 'goto .L1', '.L2:',
];

const SOURCE = [
  ['int x = 3;', 0, 0, 'A simple assignment needs one instruction.'],
  ['int total;', null, null, 'A declaration produces no instruction. It only adds total to the symbol table.'],
  ['total = 0;', 1, 1, 'total is in the symbol table, so the assignment is allowed.'],
  ['float scale = 1.5 + 0.5;', 2, 3, 'The sum is worked out first and kept in a temporary, t1.'],
  ['bool active = true;', 4, 4, 'A simple assignment needs one instruction.'],
  ['while (active && x > 0) {', 5, 8, 'The loop becomes a label to come back to, a condition, and a jump out when it is false.'],
  ['    total = total + x * 2;', 9, 11, 'Multiplication comes before addition, so it gets the first step.'],
  ['    {', null, null, 'A new block opens a new scope in the symbol table.'],
  ['        int total = x % 2;', 12, 13, 'Same name, different variable. The symbol table sees that this block has its own total, so it becomes total@2.'],
  ['        print total;', 14, 14, 'print uses the nearest total, which is the inner one.'],
  ['    }', null, null, 'The block closes, and the inner total can no longer be used.'],
  ['    x = x - 1;', 15, 16, 'The new value is worked out in t7, then stored in x.'],
  ['    active = !(x == 0);', 17, 19, 'The comparison comes first, then the not, then the assignment.'],
  ['}', 20, 21, 'The end of the loop jumps back to .L1. The label .L2 marks what comes after.'],
];

export default function CompilerDemo() {
  const [chosen, setChosen] = useState(8);
  const [, from, to, note] = SOURCE[chosen];
  return (
    <div className="compiler">
      <div className="code">
        <p id="source-title">Program</p>
        <ol aria-labelledby="source-title">
          {SOURCE.map(([text], i) => (
            <li key={i}>
              <button type="button" aria-pressed={i === chosen} onClick={() => setChosen(i)}>{text}</button>
            </li>
          ))}
        </ol>
      </div>
      <div className="code">
        <p id="output-title">Three-address code</p>
        <ol aria-labelledby="output-title">
          {OUTPUT.map((text, i) => (
            <li key={i} className={from !== null && i >= from && i <= to ? 'lit' : undefined}>
              {text.startsWith('.') ? text : `  ${text}`}
            </li>
          ))}
        </ol>
      </div>
      <p className="note" aria-live="polite">{note}</p>
      <p className="hint">Choose a line of the program to see what it turns into. This is real output from our compiler.</p>
    </div>
  );
}
