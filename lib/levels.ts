export const LEVELS = [
  { name: "Principiante", min: 0 },
  { name: "Observador", min: 80 },
  { name: "Analista", min: 220 },
  { name: "Cyber Defender", min: 400 },
] as const;

export function levelFor(xp: number) {
  let current: (typeof LEVELS)[number] = LEVELS[0];
  for (const level of LEVELS) {
    if (xp >= level.min) current = level;
  }
  const index = LEVELS.findIndex((level) => level.name === current.name);
  const next = LEVELS[index + 1];
  const span = next ? next.min - current.min : 1;
  const into = next ? xp - current.min : span;
  const progress = next ? Math.min(1, into / span) : 1;
  return { current, next, progress };
}
