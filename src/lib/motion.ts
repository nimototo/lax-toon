export function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

export function lerp(from: number, to: number, t: number) {
  return from + (to - from) * t;
}

export function easeOut(t: number) {
  const x = clamp(t);
  return 1 - (1 - x) ** 3;
}

export function easeInOut(t: number) {
  const x = clamp(t);
  return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2;
}

export function span(t: number, start: number, end: number) {
  if (end <= start) return t >= end ? 1 : 0;
  return clamp((t - start) / (end - start));
}

export function appear(t: number, start: number, duration = 0.12) {
  return easeOut(span(t, start, start + duration));
}
