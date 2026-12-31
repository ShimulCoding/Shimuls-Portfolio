import { line, circleEighth, eightCopies } from './raster';

test('a line has no gaps and reaches both ends', () => {
  for (const [a, b, c, d] of [[0, 0, 9, 4], [5, 5, -3, 11], [0, 0, 0, -6], [2, 2, 2, 2]]) {
    const p = line(a, b, c, d);
    expect(p[0]).toEqual([a, b]);
    expect(p[p.length - 1]).toEqual([c, d]);
    for (let i = 1; i < p.length; i++) {
      expect(Math.max(Math.abs(p[i][0] - p[i - 1][0]), Math.abs(p[i][1] - p[i - 1][1]))).toBe(1);
    }
  }
});

test('every pixel of a circle is within one pixel of the radius', () => {
  for (const r of [4, 11, 26]) {
    for (const [x, y] of circleEighth(r).flatMap(eightCopies)) {
      expect(Math.abs(Math.hypot(x, y) - r)).toBeLessThan(1);
    }
  }
});
