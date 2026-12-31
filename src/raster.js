// Drawing on a pixel grid, using whole numbers only.

// Bresenham: step from one pixel to the next, keeping track of how far off the true line we are.
export function line(x0, y0, x1, y1) {
  const pixels = [];
  const dx = Math.abs(x1 - x0);
  const dy = Math.abs(y1 - y0);
  const sx = x0 < x1 ? 1 : -1;
  const sy = y0 < y1 ? 1 : -1;
  let error = dx - dy;
  for (;;) {
    pixels.push([x0, y0]);
    if (x0 === x1 && y0 === y1) return pixels;
    const twice = 2 * error;
    if (twice > -dy) { error -= dy; x0 += sx; }
    if (twice < dx) { error += dx; y0 += sy; }
  }
}

// Midpoint circle: work out one eighth of the circle. The mirror copies give the rest.
export function circleEighth(radius) {
  const pixels = [];
  let x = radius;
  let y = 0;
  let decide = 1 - radius;
  while (x >= y) {
    pixels.push([x, y]);
    y += 1;
    if (decide < 0) decide += 2 * y + 1;
    else { x -= 1; decide += 2 * (y - x) + 1; }
  }
  return pixels;
}

// Eight copies of a pixel around the centre: four turns, each with its mirror image.
export function eightCopies([x, y]) {
  return [[x, y], [-x, y], [x, -y], [-x, -y], [y, x], [-y, x], [y, -x], [-y, -x]];
}
