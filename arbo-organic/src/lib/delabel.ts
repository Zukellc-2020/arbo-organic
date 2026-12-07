/**
 * Removes the supplier's neck labels (Stanley/Stella brand + size tags) from the front packshots.
 * Each box is [x, y, width, height] in the 1500×1875 original, checked by eye for every photo.
 * The box is refilled from the fabric around it (smooth blend from all four edges, plus matching grain).
 */
export const LABEL_BOXES: Record<string, [number, number, number, number]> = {
  PFM0_SATU001_C054: [708, 373, 112, 40],
  PFM0_SATU001_C002: [725, 350, 129, 49],
  PFM0_SATU001_C727: [727, 350, 121, 50],
  PFM0_SATU001_C149: [705, 322, 155, 75],
  PFM0_SATU001_C116: [725, 353, 124, 49],
  PFM0_SATU018_C028: [697, 258, 170, 79],
  PFM0_SATU018_C002: [732, 339, 128, 53],
  PFM0_SATU018_C153: [717, 345, 137, 71],
  PFM0_SATU018_C036: [727, 339, 121, 53],
  PFM0_SATU018_C085: [726, 294, 126, 54],
  PFM0_SASU028_C028: [718, 334, 122, 54],
  PFM0_SASU028_C138: [718, 334, 122, 54],
  PFM0_SATU007_C002: [723, 331, 127, 52],
  PFM0_SATU007_C001: [691, 313, 115, 39],
  PFM0_SATU007_C054: [693, 325, 118, 41],
  PFM0_SATU039_C002: [723, 394, 142, 49],
  PFM0_SATU039_C361: [720, 384, 115, 39],
  PFM0_SATU039_C135: [725, 375, 121, 54],
  PFM0_SASU029_C002: [724, 283, 132, 55],
  PFM0_SASU029_C028: [728, 287, 116, 49],
  PFM0_SATU020_C002: [728, 354, 128, 56],
  PFM0_SATU020_C054: [722, 362, 114, 46],
  PFM0_SATW031_C002: [724, 429, 122, 49],
  PFM0_SATW031_C001: [726, 426, 116, 46],
  PFM0_SATU022_C002: [710, 212, 175, 69],
  PFM0_SATU022_C001: [722, 222, 134, 63],
  PFM0_SATU022_C727: [706, 215, 179, 70],
  PFM0_SATW030_C002: [712, 449, 132, 48],
  PFM0_SATW030_C054: [713, 464, 115, 45],
  PFM0_SATW030_C144: [717, 447, 117, 47],
  PFM0_SATW002_C002: [734, 412, 120, 51],
  PFM0_SATW002_C001: [731, 400, 115, 45],
  PFM0_SATW002_C144: [730, 411, 116, 50],
  PFM0_SATU023_C002: [726, 305, 129, 48],
  PFM0_SATU023_C054: [720, 328, 126, 51],
  PFM0_SATU041_C140: [722, 412, 130, 60],
  PFM0_SATU041_C165: [732, 434, 118, 51],
};

type Pixels = { width: number; data: Uint8Array | Uint8ClampedArray | Buffer };

/** Refill one box in an RGBA buffer from the surrounding fabric (Coons blend of the four edges + grain). */
export function inpaint(img: Pixels, box: [number, number, number, number]) {
  const W = img.width, p = img.data;
  const bx = Math.round(box[0]), by = Math.round(box[1]), bw = Math.round(box[2]), bh = Math.round(box[3]);
  const x0 = bx, y0 = by, x1 = bx + bw - 1, y1 = by + bh - 1;
  const BAND = 6, SM = 8;
  const px = (x: number, y: number, c: number) => p[(y * W + x) * 4 + c];
  const med = (a: number[]) => { a.sort((q, r) => q - r); return a[a.length >> 1]; };
  const smooth = (a: number[]) => a.map((_, i) => { let s = 0, n = 0; for (let k = -SM; k <= SM; k++) { const j = i + k; if (j >= 0 && j < a.length) { s += a[j]; n++; } } return s / n; });
  let seed = ((bx * 73856093) ^ (by * 19349663)) >>> 0;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  for (let c = 0; c < 3; c++) {
    let L: number[] = [], R: number[] = [], T: number[] = [], B: number[] = [];
    for (let y = y0; y <= y1; y++) { const a = [], b = []; for (let k = 1; k <= BAND; k++) { a.push(px(x0 - k, y, c)); b.push(px(x1 + k, y, c)); } L.push(med(a)); R.push(med(b)); }
    for (let x = x0; x <= x1; x++) { const a = [], b = []; for (let k = 1; k <= BAND; k++) { a.push(px(x, y0 - k, c)); b.push(px(x, y1 + k, c)); } T.push(med(a)); B.push(med(b)); }
    L = smooth(L); R = smooth(R); T = smooth(T); B = smooth(B);
    const dev: number[] = [];
    for (let x = x0; x <= x1; x++) for (let k = 2; k <= 4; k++) dev.push(Math.abs(px(x, y1 + k, c) - B[x - x0]));
    const sd = Math.min(12, 1.9 * med(dev));
    const tl = (T[0] + L[0]) / 2, tr = (T[bw - 1] + R[0]) / 2, bl = (B[0] + L[bh - 1]) / 2, br = (B[bw - 1] + R[bh - 1]) / 2;
    for (let y = y0; y <= y1; y++) {
      const v = bh > 1 ? (y - y0) / (bh - 1) : 0;
      for (let x = x0; x <= x1; x++) {
        const u = bw > 1 ? (x - x0) / (bw - 1) : 0;
        const val = (1 - u) * L[y - y0] + u * R[y - y0] + (1 - v) * T[x - x0] + v * B[x - x0]
          - ((1 - u) * (1 - v) * tl + u * (1 - v) * tr + (1 - u) * v * bl + u * v * br);
        const g = (rnd() + rnd() + rnd() - 1.5) * sd;
        p[(y * W + x) * 4 + c] = Math.max(0, Math.min(255, Math.round(val + g)));
      }
    }
  }
}
