/**
 * Zero-dependency ISO/IEC 18004 QR Code Generator (Byte Mode, ECC Level L, Versions 1–5, up to 106 bytes).
 * Outputs crisp inline SVG with 2-module quiet zone for broadcast screens & mobile phone scanning.
 */

// GF(256) with primitive polynomial 0x11D
const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
})();

function gfMul(a, b) {
  return (a === 0 || b === 0) ? 0 : GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(deg) {
  let poly = [1];
  for (let i = 0; i < deg; i++) {
    const next = new Array(poly.length + 1).fill(0);
    const factor = GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], factor);
    }
    poly = next;
  }
  return poly;
}

function rsCompute(data, ecLen) {
  const gen = rsGeneratorPoly(ecLen);
  const rem = new Uint8Array(ecLen);
  for (let i = 0; i < data.length; i++) {
    const factor = data[i] ^ rem[0];
    rem.copyWithin(0, 1);
    rem[ecLen - 1] = 0;
    for (let j = 0; j < ecLen; j++) {
      rem[j] ^= gfMul(gen[j + 1], factor);
    }
  }
  return rem;
}

// Version specs for ECC Level L (single block for V1..V5 -> super clean & reliable!)
// [version, size, totalDataBytes, ecBytesPerBlock, alignCenters]
const QR_SPECS = [
  { v: 1, size: 21, dataBytes: 19, ecBytes: 7, align: [] },
  { v: 2, size: 25, dataBytes: 34, ecBytes: 10, align: [6, 18] },
  { v: 3, size: 29, dataBytes: 55, ecBytes: 15, align: [6, 22] },
  { v: 4, size: 33, dataBytes: 80, ecBytes: 20, align: [6, 26] },
  { v: 5, size: 37, dataBytes: 108, ecBytes: 26, align: [6, 30] },
];

// Format info strings for ECC Level L (01) and masks 0..7 (pre-XORed with 0x5412)
const FORMAT_BITS_L = [0x77c4, 0x72f3, 0x7daa, 0x789d, 0x662f, 0x6318, 0x6c41, 0x6976];

function pickSpec(byteLen) {
  // Overhead: 4 bits mode + 8 bits length = 12 bits + 4 bits terminator -> ceil((16 + 8*n)/8) = n + 2
  const needed = byteLen + 2;
  for (const s of QR_SPECS) {
    if (needed <= s.dataBytes) return s;
  }
  return QR_SPECS[QR_SPECS.length - 1];
}

function encodeCodewords(bytes, spec) {
  const maxBytes = spec.dataBytes - 2;
  const payload = bytes.slice(0, maxBytes);
  const bits = [];
  const pushBits = (val, n) => {
    for (let i = n - 1; i >= 0; i--) bits.push((val >> i) & 1);
  };
  // Mode 0100 (Byte), 8-bit count
  pushBits(0b0100, 4);
  pushBits(payload.length, 8);
  for (const b of payload) pushBits(b, 8);
  // Terminator up to 4 zero bits
  const capBits = spec.dataBytes * 8;
  for (let i = 0; i < 4 && bits.length < capBits; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);

  const data = new Uint8Array(spec.dataBytes);
  for (let i = 0; i < bits.length / 8; i++) {
    let v = 0;
    for (let b = 0; b < 8; b++) v = (v << 1) | bits[i * 8 + b];
    data[i] = v;
  }
  const padBytes = [0xec, 0x11];
  for (let i = bits.length / 8, p = 0; i < spec.dataBytes; i++, p++) {
    data[i] = padBytes[p & 1];
  }
  const ec = rsCompute(data, spec.ecBytes);
  const full = new Uint8Array(spec.dataBytes + spec.ecBytes);
  full.set(data, 0);
  full.set(ec, spec.dataBytes);
  return full;
}

function buildMatrix(text) {
  const bytes = Array.from(Buffer.from(String(text || 'https://nullai.tech'), 'utf8'));
  const spec = pickSpec(bytes.length);
  const N = spec.size;
  const codewords = encodeCodewords(bytes, spec);

  // modules: -1 = unset, 0 = light, 1 = dark; isFunc: 1 if reserved function pattern
  const mod = Array.from({ length: N }, () => new Int8Array(N).fill(-1));
  const isFunc = Array.from({ length: N }, () => new Uint8Array(N));

  const setFn = (r, c, dark) => {
    if (r >= 0 && r < N && c >= 0 && c < N) {
      mod[r][c] = dark ? 1 : 0;
      isFunc[r][c] = 1;
    }
  };

  // Finder patterns + separators
  const drawFinder = (r0, c0) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const r = r0 + dr, c = c0 + dc;
        if (r < 0 || r >= N || c < 0 || c >= N) continue;
        const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        const dark = inOuter && (
          dr === 0 || dr === 6 || dc === 0 || dc === 6 ||
          (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4)
        );
        setFn(r, c, dark);
      }
    }
  };
  drawFinder(0, 0);
  drawFinder(0, N - 7);
  drawFinder(N - 7, 0);

  // Alignment patterns
  for (const ar of spec.align) {
    for (const ac of spec.align) {
      if (isFunc[ar][ac]) continue;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
          setFn(ar + dr, ac + dc, dark);
        }
      }
    }
  }

  // Timing patterns
  for (let i = 8; i < N - 8; i++) {
    if (!isFunc[6][i]) setFn(6, i, i % 2 === 0);
    if (!isFunc[i][6]) setFn(i, 6, i % 2 === 0);
  }

  // Dark module & reserve format info areas
  setFn(N - 8, 8, true);
  for (let i = 0; i < 9; i++) {
    if (!isFunc[8][i]) setFn(8, i, false);
    if (!isFunc[i][8]) setFn(i, 8, false);
  }
  for (let i = 0; i < 8; i++) {
    setFn(8, N - 1 - i, false);
    setFn(N - 1 - i, 8, false);
  }

  // Zigzag data placement
  let bitIdx = 0;
  const totalBits = codewords.length * 8;
  for (let col = N - 1; col >= 1; col -= 2) {
    if (col === 6) col--;
    const upward = (((N - 1 - col) >> 1) & 1) === 0;
    for (let step = 0; step < N; step++) {
      const r = upward ? (N - 1 - step) : step;
      for (let dc = 0; dc < 2; dc++) {
        const c = col - dc;
        if (isFunc[r][c]) continue;
        let bit = 0;
        if (bitIdx < totalBits) {
          bit = (codewords[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1;
          bitIdx++;
        }
        mod[r][c] = bit;
      }
    }
  }

  // Choose lowest-penalty mask (0..7)
  const maskPred = [
    (r, c) => ((r + c) & 1) === 0,
    (r) => (r & 1) === 0,
    (_, c) => c % 3 === 0,
    (r, c) => (r + c) % 3 === 0,
    (r, c) => (((r >> 1) + Math.floor(c / 3)) & 1) === 0,
    (r, c) => ((r * c) & 1) + ((r * c) % 3) === 0,
    (r, c) => ((((r * c) & 1) + ((r * c) % 3)) & 1) === 0,
    (r, c) => ((((r + c) & 1) + ((r * c) % 3)) & 1) === 0,
  ];

  const applyFormat = (grid, maskId) => {
    const bits = FORMAT_BITS_L[maskId];
    for (let i = 0; i <= 5; i++) grid[8][i] = (bits >> (14 - i)) & 1;
    grid[8][7] = (bits >> 8) & 1;
    grid[8][8] = (bits >> 7) & 1;
    grid[7][8] = (bits >> 6) & 1;
    for (let i = 0; i <= 5; i++) grid[5 - i][8] = (bits >> (5 - i)) & 1;
    for (let i = 0; i < 8; i++) grid[8][N - 1 - i] = (bits >> i) & 1;
    for (let i = 0; i < 7; i++) grid[N - 1 - i][8] = (bits >> (14 - i)) & 1;
  };

  let bestGrid = null;
  let bestScore = Infinity;
  for (let m = 0; m < 8; m++) {
    const g = mod.map((row, r) => {
      const out = new Uint8Array(N);
      for (let c = 0; c < N; c++) {
        out[c] = isFunc[r][c] ? row[c] : (row[c] ^ (maskPred[m](r, c) ? 1 : 0));
      }
      return out;
    });
    applyFormat(g, m);
    // Quick balance + run-length penalty score
    let darkCount = 0;
    let runs = 0;
    for (let r = 0; r < N; r++) {
      let streak = 1;
      for (let c = 0; c < N; c++) {
        darkCount += g[r][c];
        if (c > 0 && g[r][c] === g[r][c - 1]) {
          streak++;
          if (streak === 5) runs += 3;
          else if (streak > 5) runs += 1;
        } else streak = 1;
      }
    }
    const ratioPenalty = Math.abs(darkCount * 100 / (N * N) - 50) * 2;
    const score = runs + ratioPenalty;
    if (score < bestScore) {
      bestScore = score;
      bestGrid = g;
    }
  }
  return { size: N, grid: bestGrid };
}

const svgCache = new Map();

export function renderQrSvg(text, opts = {}) {
  const key = `${text}|${opts.fg || '#050706'}|${opts.bg || '#F5F5F2'}|${opts.quiet ?? 2}`;
  if (svgCache.has(key)) return svgCache.get(key);
  const { size, grid } = buildMatrix(text);
  const q = Number.isFinite(opts.quiet) ? opts.quiet : 2;
  const fg = opts.fg || '#050706';
  const bg = opts.bg || '#F5F5F2';
  const vb = size + q * 2;
  let d = '';
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (grid[r][c]) {
        d += `M${c + q},${r + q}h1v1h-1z`;
      }
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vb} ${vb}" shape-rendering="crispEdges" role="img" aria-label="QR Code for ${String(text).replace(/"/g, '')}"><rect width="${vb}" height="${vb}" fill="${bg}"/><path d="${d}" fill="${fg}"/></svg>`;
  if (svgCache.size > 128) svgCache.clear();
  svgCache.set(key, svg);
  return svg;
}
