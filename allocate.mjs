export function allocate(width, weights) {
  if (![width, ...weights].every(x => Number.isSafeInteger(x) && x >= 0)) {
    throw new RangeError("nonnegative safe integers required");
  }
  const total = weights.reduce((sum, w) => sum + BigInt(w), 0n);
  if (!total) throw new RangeError("zero total weight");
  const amounts = weights.map(w => BigInt(width) * BigInt(w));
  const result = amounts.map(v => Number(v / total));
  const order = amounts.map((v, i) => ({ i, remainder: v % total }));
  order.sort((a, b) => a.remainder === b.remainder ? a.i - b.i :
    a.remainder > b.remainder ? -1 : 1);
  const spare = width - result.reduce((a, b) => a + b, 0);
  for (let i = 0; i < spare; i++) result[order[i].i]++;
  return result;
}
