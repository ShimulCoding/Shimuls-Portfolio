import React, { useEffect, useRef, useState } from 'react';
import { line, circleEighth, eightCopies } from './raster';

const HALF = 32; // the grid runs from -32 to 32
const CELLS = HALF * 2 + 1;
const SIZE = CELLS * 10;

const path = (...points) => points.slice(1).flatMap((p, i) => line(...points[i], ...p));

// The design that is there when the page opens, and the strokes the button adds.
const OPENING = [
  circleEighth(5),
  path([5, 0], [12, 6], [19, 0]),
  path([19, 0], [23, 5], [21, 9], [16, 16]),
  path([8, 8], [13, 9], [16, 16]),
  circleEighth(28),
];
const EXTRA = [
  path([23, 5], [28, 0]),
  path([10, 0], [13, 2], [16, 0]),
  circleEighth(31),
  path([21, 9], [25, 12], [20, 20]),
  path([9, 3], [11, 0]),
  path([28, 4], [31, 0]),
];

export default function AlponaDemo() {
  const canvas = useRef(null);
  const last = useRef(null);
  const [strokes, setStrokes] = useState(OPENING);
  const [added, setAdded] = useState(0);

  useEffect(() => {
    const c = canvas.current.getContext('2d');
    c.fillStyle = '#21124a';
    c.fillRect(0, 0, SIZE, SIZE);
    const dot = ([x, y], colour) => {
      if (Math.abs(x) > HALF || Math.abs(y) > HALF) return;
      c.fillStyle = colour;
      c.fillRect((x + HALF) * 10 + 1, (y + HALF) * 10 + 1, 8, 8);
    };
    strokes.forEach((s) => s.forEach((p) => eightCopies(p).forEach((q) => dot(q, '#ffffff'))));
    // The stroke that was actually drawn is red. The other seven are copies.
    strokes.forEach((s) => s.forEach((p) => dot(p, '#ff6b8b')));
  }, [strokes]);

  const cell = (e) => {
    const box = canvas.current.getBoundingClientRect();
    const at = (v, start, size) =>
      Math.max(-HALF, Math.min(HALF, Math.floor(((v - start) / size) * CELLS) - HALF));
    return [at(e.clientX, box.left, box.width), at(e.clientY, box.top, box.height)];
  };

  return (
    <div className="alpona">
      <canvas
        ref={canvas}
        width={SIZE}
        height={SIZE}
        role="img"
        aria-label="A pixel drawing with eight-way symmetry. Drag to add a stroke."
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          last.current = cell(e);
          const start = last.current;
          setStrokes((s) => [...s, [start]]);
        }}
        onPointerMove={(e) => {
          if (!last.current) return;
          const next = cell(e);
          if (next[0] === last.current[0] && next[1] === last.current[1]) return;
          const piece = line(...last.current, ...next);
          last.current = next;
          setStrokes((s) => [...s.slice(0, -1), [...s[s.length - 1], ...piece]]);
        }}
        onPointerUp={() => { last.current = null; }}
        onPointerCancel={() => { last.current = null; }}
      />
      <div className="demo-side">
        <p>Drag on the floor. Each line is worked out pixel by pixel, in whole numbers. Your stroke is red, and the seven white copies come from symmetry.</p>
        <div className="buttons">
          <button
            type="button"
            onClick={() => {
              setStrokes((s) => [...s, EXTRA[added % EXTRA.length]]);
              setAdded((n) => n + 1);
            }}
          >
            Add a stroke
          </button>
          <button type="button" onClick={() => { setStrokes([]); setAdded(0); }}>Clear the floor</button>
        </div>
      </div>
    </div>
  );
}
