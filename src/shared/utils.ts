export function randomBetween(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function humanDelay(baseMs: number, jitterPct = 0.3) {
  const jitter = Math.floor(baseMs * jitterPct);
  return baseMs + randomBetween(-jitter, jitter);
}

export function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
