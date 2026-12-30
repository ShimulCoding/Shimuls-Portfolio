import { separate, correlation } from './ica';

test('FastICA recovers both speakers from the two mixtures', () => {
  const { a, b, mic1, mic2, voiceA, voiceB } = separate();
  // Before: each microphone contains a lot of both speakers.
  expect(Math.abs(correlation(mic1, b))).toBeGreaterThan(0.5);
  expect(Math.abs(correlation(mic2, a))).toBeGreaterThan(0.5);
  // After: each output follows one speaker and not the other.
  expect(correlation(voiceA, a)).toBeGreaterThan(0.98);
  expect(correlation(voiceB, b)).toBeGreaterThan(0.98);
  expect(Math.abs(correlation(voiceA, b))).toBeLessThan(0.15);
});
