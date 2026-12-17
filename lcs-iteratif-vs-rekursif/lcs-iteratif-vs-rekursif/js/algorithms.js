/** LCS ITERATIF: dynamic programming bottom-up, O(n*n) waktu, O(n) memori (2 baris). */
function lcsIterative(a, b, n) {
  let prev = new Uint16Array(n + 1), cur = new Uint16Array(n + 1);
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= n; j++)
      cur[j] = a[i - 1] === b[j - 1] ? prev[j - 1] + 1 : Math.max(prev[j], cur[j - 1]);
    [prev, cur] = [cur, prev];
  }
  return prev[n];
}

/** LCS REKURSIF: top-down dengan memoization, O(n*n) waktu, kedalaman rekursi O(2n). */
function lcsRecursive(a, b, n) {
  const w = n + 1, memo = new Int32Array(w * w).fill(-1);
  function f(i, j) {
    if (i === 0 || j === 0) return 0;
    const k = i * w + j;
    if (memo[k] >= 0) return memo[k];
    const r = a[i - 1] === b[j - 1] ? f(i - 1, j - 1) + 1 : Math.max(f(i - 1, j), f(i, j - 1));
    return (memo[k] = r);
  }
  return f(n, n);
}

/** Waktu rata-rata (ms) fn selama `reps` pengulangan (+1 pemanasan). Mengembalikan null jika stack overflow. */
function measure(fn, reps) {
  try {
    let result = fn();
    const t0 = performance.now();
    for (let r = 0; r < reps; r++) result = fn();
    return { ms: (performance.now() - t0) / reps, result };
  } catch (e) {
    if (e instanceof RangeError) return null;
    throw e;
  }
}
