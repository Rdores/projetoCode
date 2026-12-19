export function tokens(text) {
  return text.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').match(/[a-z0-9]+/g) || [];
}

export function anchor(scene, phrase, fallback) {
  const words = scene.lines.flatMap((line) => line.words);
  const numbers = { 2: 'dois', 4: 'quatro', 47: 'quarenta e sete', 100: 'cem' };
  const spoken = (value) => tokens(value).flatMap((token) => numbers[token]?.split(' ') ?? [token]);
  const seek = spoken(phrase);
  const known = words.flatMap((word) => spoken(word.w).map((token) => ({ token, time: word.s })));
  const index = known.findIndex((_, i) =>
    seek.every((token, j) => known[i + j]?.token === token));
  if (index >= 0) return known[index].time;
  if (seek.length > 2) {
    const selections = known.map((word, i) => ({ i, matches: seek.filter(
      (token, j) => known[i + j]?.token === token).length, time: word.time }));
    const nearby = selections.filter((word) => word.matches >= seek.length - 1 &&
      Math.abs(word.time - fallback) < scene.duration * 0.24);
    if (nearby.length) return nearby.sort((a, b) =>
      b.matches - a.matches || Math.abs(a.time - fallback) - Math.abs(b.time - fallback))[0].time;
  }
  return fallback;
}
