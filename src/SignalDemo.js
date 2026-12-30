import React, { useEffect, useMemo, useRef, useState } from 'react';
import { separate } from './ica';

const BARS = 120;
const W = 1200;
const H = 300;

// Loudest point of the signal inside each bar.
function peaks(from, to, t) {
  const size = Math.floor(from.length / BARS);
  const out = [];
  for (let b = 0; b < BARS; b++) {
    let top = 0;
    for (let i = b * size; i < (b + 1) * size; i++) {
      const v = Math.abs((1 - t) * from[i] + t * to[i]);
      if (v > top) top = v;
    }
    out.push(top);
  }
  return out;
}

function Voice({ heights, centre, scale, className }) {
  const step = W / BARS;
  return (
    <g className={className}>
      {heights.map((h, i) => {
        const size = Math.max(3, h * scale);
        return <rect key={i} x={i * step + 1.5} y={centre - size} width={step - 3} height={size * 2} rx="2" />;
      })}
    </g>
  );
}

export default function SignalDemo() {
  const signals = useMemo(separate, []);
  const [amount, setAmount] = useState(0);
  const touched = useRef(false);

  // Play the separation once when the page opens, unless the visitor prefers less motion.
  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let frame;
    let start;
    const run = (now) => {
      if (touched.current) return;
      if (start === undefined) start = now;
      const p = Math.min(Math.max((now - start - 900) / 2200, 0), 1);
      setAmount(Math.round((p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2) * 100));
      if (p < 1) frame = requestAnimationFrame(run);
    };
    frame = requestAnimationFrame(run);
    return () => cancelAnimationFrame(frame);
  }, []);

  const t = amount / 100;
  const blue = peaks(signals.mic1, signals.voiceA, t);
  const red = peaks(signals.mic2, signals.voiceB, t);
  const gap = 76 * t;
  // Fill the height when mixed, and half of it each when separated.
  const scale = (146 - 74 * t) / Math.max(...blue, ...red);

  return (
    <figure className="demo">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label="Two overlapping voice signals that move apart as they are separated">
        <Voice heights={blue} centre={H / 2 - gap} scale={scale} className="voice-blue" />
        <Voice heights={red} centre={H / 2 + gap} scale={scale} className="voice-red" />
      </svg>
      <div className="demo-control">
        <label htmlFor="separation">Mixed</label>
        <input
          id="separation"
          type="range"
          min="0"
          max="100"
          value={amount}
          aria-label="Separate the two voices"
          aria-valuetext={`${amount}% separated`}
          onChange={(e) => {
            touched.current = true;
            setAmount(Number(e.target.value));
          }}
        />
        <span>Separated</span>
      </div>
      <figcaption>
        Drag the slider. Two made-up voice signals are mixed into two microphones, then separated in your browser by
        FastICA, one of the classical methods my thesis will compare. Real rooms, with echo and noise, are much harder.
      </figcaption>
    </figure>
  );
}
