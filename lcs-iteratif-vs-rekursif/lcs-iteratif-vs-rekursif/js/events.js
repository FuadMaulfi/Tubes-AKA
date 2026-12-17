/** Membangkitkan urutan kejadian (0=Gol 'G', 1=Kartu kuning 'Y', 2=Kartu merah 'R') untuk satu tim.
 *  Dataset FIFA17 tidak memuat log pertandingan, jadi urutan disimulasikan secara deterministik
 *  (seed = nama klub) dengan peluang berdasarkan rata-rata Finishing (gol) & Aggression (kartu). */
const MAX_SIZE = 1500, SYMBOLS = ["G", "Y", "R"], cache = {};

function mulberry32(a) {
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function hash(s) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h; }

function eventSequence(team) {
  if (cache[team]) return cache[team];
  const p = window.TEAMS[team], rnd = mulberry32(hash(team));
  const w = [p.f, p.a * 0.7, p.a * 0.07], sum = w[0] + w[1] + w[2];
  const seq = new Uint8Array(MAX_SIZE);
  for (let i = 0; i < MAX_SIZE; i++) {
    const x = rnd() * sum;
    seq[i] = x < w[0] ? 0 : x < w[0] + w[1] ? 1 : 2;
  }
  return (cache[team] = seq);
}
const toText = (seq, n) => Array.from(seq.slice(0, n), c => SYMBOLS[c]).join("");
