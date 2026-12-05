export function randomNumber(a: number, b: number) {
  if (a > b) [a, b] = [b, a];
  return a + Math.random() * (b - a);
}
export function randomInt(a: number, b: number) {
  return Math.floor(randomNumber(a, b));
}