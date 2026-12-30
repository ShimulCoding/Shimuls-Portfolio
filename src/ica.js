// FastICA for two microphones and two speakers.
// The signals are made up here, mixed, and then separated without
// telling the algorithm how they were mixed.

const N = 4800;

// A voice-like signal: a pitch with a few harmonics, switched on and off by syllables.
function voice(pitch, syllables, phase) {
  const out = new Float64Array(N);
  for (let i = 0; i < N; i++) {
    const t = i / N;
    let loud = 0;
    for (const [centre, width, height] of syllables) {
      const d = (t - centre) / width;
      loud += height * Math.exp(-d * d * 4);
    }
    const p = 2 * Math.PI * pitch * t + phase + 2.2 * Math.sin(2 * Math.PI * 1.7 * t + phase);
    out[i] = loud * (Math.sin(p) + 0.55 * Math.sin(2 * p + 0.6) + 0.3 * Math.sin(3 * p + 1.1));
  }
  return out;
}

const speakerA = [
  [0.05, 0.05, 0.8], [0.12, 0.06, 1], [0.2, 0.05, 0.6], [0.36, 0.07, 0.95], [0.45, 0.05, 0.7],
  [0.52, 0.05, 1], [0.7, 0.06, 0.75], [0.77, 0.05, 1], [0.94, 0.06, 0.7],
];
const speakerB = [
  [0.09, 0.05, 0.6], [0.24, 0.07, 1], [0.31, 0.05, 0.75], [0.41, 0.05, 0.5], [0.58, 0.07, 1],
  [0.65, 0.05, 0.8], [0.8, 0.05, 0.55], [0.86, 0.07, 1], [0.97, 0.04, 0.6],
];

const mean = (x) => x.reduce((s, v) => s + v, 0) / x.length;

export function normalise(x) {
  const m = mean(x);
  const sd = Math.sqrt(mean(x.map((v) => (v - m) ** 2)));
  return x.map((v) => (v - m) / sd);
}

export function correlation(a, b) {
  const x = normalise(a);
  const y = normalise(b);
  let s = 0;
  for (let i = 0; i < x.length; i++) s += x[i] * y[i];
  return s / x.length;
}

export function makeMixtures() {
  const a = normalise(voice(83, speakerA, 0.4));
  const b = normalise(voice(131, speakerB, 2.1));
  // Each microphone hears both speakers, at different strengths.
  const mic1 = a.map((v, i) => 0.8 * v + 0.65 * b[i]);
  const mic2 = a.map((v, i) => 0.6 * v + 0.85 * b[i]);
  return { a, b, mic1, mic2 };
}

export function fastICA(mic1, mic2) {
  const n = mic1.length;
  const m1 = mean(mic1);
  const m2 = mean(mic2);
  const x1 = mic1.map((v) => v - m1);
  const x2 = mic2.map((v) => v - m2);

  // 1. Whiten: remove the correlation between the microphones.
  let c11 = 0, c12 = 0, c22 = 0;
  for (let i = 0; i < n; i++) {
    c11 += x1[i] * x1[i];
    c12 += x1[i] * x2[i];
    c22 += x2[i] * x2[i];
  }
  c11 /= n; c12 /= n; c22 /= n;
  const angle = 0.5 * Math.atan2(2 * c12, c11 - c22);
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const e1 = c11 * cos * cos + 2 * c12 * cos * sin + c22 * sin * sin;
  const e2 = c11 * sin * sin - 2 * c12 * cos * sin + c22 * cos * cos;
  const z1 = new Float64Array(n);
  const z2 = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    z1[i] = (cos * x1[i] + sin * x2[i]) / Math.sqrt(e1);
    z2[i] = (-sin * x1[i] + cos * x2[i]) / Math.sqrt(e2);
  }

  // 2. Rotate until the output is as far from Gaussian as possible.
  let w1 = 1;
  let w2 = 0.3;
  for (let step = 0; step < 100; step++) {
    let g1 = 0, g2 = 0, slope = 0;
    for (let i = 0; i < n; i++) {
      const g = Math.tanh(w1 * z1[i] + w2 * z2[i]);
      g1 += z1[i] * g;
      g2 += z2[i] * g;
      slope += 1 - g * g;
    }
    let v1 = (g1 - slope * w1) / n;
    let v2 = (g2 - slope * w2) / n;
    const len = Math.hypot(v1, v2);
    v1 /= len; v2 /= len;
    const same = Math.abs(v1 * w1 + v2 * w2);
    w1 = v1; w2 = v2;
    if (1 - same < 1e-10) break;
  }

  // 3. With two speakers, the second direction is at a right angle to the first.
  const first = new Float64Array(n);
  const second = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    first[i] = w1 * z1[i] + w2 * z2[i];
    second[i] = -w2 * z1[i] + w1 * z2[i];
  }
  return [first, second];
}

// ICA cannot know which voice is which, so match the outputs to the speakers for display.
export function separate() {
  const { a, b, mic1, mic2 } = makeMixtures();
  const [p, q] = fastICA(mic1, mic2);
  const straight = Math.abs(correlation(p, a)) > Math.abs(correlation(q, a));
  let voiceA = straight ? p : q;
  let voiceB = straight ? q : p;
  if (correlation(voiceA, a) < 0) voiceA = voiceA.map((v) => -v);
  if (correlation(voiceB, b) < 0) voiceB = voiceB.map((v) => -v);
  return { a, b, mic1: normalise(mic1), mic2: normalise(mic2), voiceA, voiceB };
}
