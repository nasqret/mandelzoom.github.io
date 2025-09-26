const combos = [
  { k: 1, n: 2 },
  { k: 2, n: 2 },
  { k: 2, n: 3 },
  { k: 3, n: 2 },
  { k: 3, n: 3 },
  { k: 3, n: 4 },
  { k: 4, n: 2 },
  { k: 4, n: 3 },
  { k: 4, n: 4 },
  { k: 5, n: 1 },
  { k: 5, n: 2 },
  { k: 5, n: 3 },
  { k: 6, n: 1 },
  { k: 6, n: 2 },
  { k: 7, n: 1 },
  { k: 7, n: 2 },
  { k: 8, n: 1 }
];

const MAX_ITER_NEWTON = 80;
const TOL = 1e-14;
const UNIQUE_TOL = 1e-10;

function complex(re, im = 0) {
  return { re, im };
}

function add(a, b) {
  return complex(a.re + b.re, a.im + b.im);
}

function sub(a, b) {
  return complex(a.re - b.re, a.im - b.im);
}

function mul(a, b) {
  return complex(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
}

function div(a, b) {
  const denom = b.re * b.re + b.im * b.im;
  return complex((a.re * b.re + a.im * b.im) / denom, (a.im * b.re - a.re * b.im) / denom);
}

function abs2(a) {
  return a.re * a.re + a.im * a.im;
}

function abs(a) {
  return Math.sqrt(abs2(a));
}

function iterateWithDerivative(c, steps) {
  let z = complex(0, 0);
  let dz = complex(0, 0);
  const zVals = [complex(z.re, z.im)];
  const dzVals = [complex(dz.re, dz.im)];
  for (let i = 0; i < steps; i++) {
    const zNext = add(mul(z, z), c);
    const dzNext = add(mul(complex(2 * z.re, 2 * z.im), dz), complex(1, 0));
    z = zNext;
    dz = dzNext;
    zVals.push(complex(z.re, z.im));
    dzVals.push(complex(dz.re, dz.im));
  }
  return { zVals, dzVals };
}

function evaluate(c, k, n) {
  const { zVals, dzVals } = iterateWithDerivative(c, k + n);
  return {
    F: zVals[k],
    dF: dzVals[k],
    G: zVals[k + n],
    dG: dzVals[k + n],
    zVals
  };
}

function newtonSolve(k, n, seed) {
  let c = seed;
  for (let i = 0; i < MAX_ITER_NEWTON; i++) {
    const { F, G, dF, dG } = evaluate(c, k, n);
    const f = sub(G, F);
    if (abs2(f) < TOL * TOL) {
      return { root: c, converged: true };
    }
    const df = sub(dG, dF);
    const dfNorm = abs(df);
    if (dfNorm < 1e-12) {
      return { root: c, converged: false };
    }
    c = sub(c, div(f, df));
  }
  return { root: c, converged: false };
}

function isDuplicate(roots, candidate) {
  return roots.some((r) => abs(sub(r, candidate)) < UNIQUE_TOL);
}

function detectPreperiodPeriod(c, maxIter = 1024, tol = 1e-9) {
  const seen = [];
  let z = complex(0, 0);
  for (let i = 0; i < maxIter; i++) {
    for (let j = 0; j < seen.length; j++) {
      if (abs(sub(z, seen[j].value)) < tol) {
        const preperiod = j;
        const period = i - j;
        return { preperiod, period };
      }
    }
    seen.push({ step: i, value: complex(z.re, z.im) });
    z = add(mul(z, z), c);
  }
  return null;
}

function formatComplex(c) {
  const re = c.re;
  const im = c.im;
  const reStr = re.toFixed(12);
  const imStr = Math.abs(im).toFixed(12);
  return `${reStr}${im >= 0 ? ' + ' : ' - '} ${imStr}i`;
}

function generateSeeds(k, n) {
  const seeds = [];
  const count = 720;
  const radius = 2.0 + 0.25 * (k + n);
  for (let i = 0; i < count; i++) {
    const angle = (2 * Math.PI * i) / count;
    seeds.push(complex(radius * Math.cos(angle), radius * Math.sin(angle)));
  }
  return seeds;
}

function uniqueRootsForCombo(k, n) {
  const seeds = generateSeeds(k, n);
  const roots = [];
  seeds.forEach((seed) => {
    const { root, converged } = newtonSolve(k, n, seed);
    if (!converged) return;
    if (!Number.isFinite(root.re) || !Number.isFinite(root.im)) return;
    if (abs(root) > 5) return;
    if (!isDuplicate(roots, root)) {
      const orbitInfo = detectPreperiodPeriod(root);
      if (!orbitInfo) return;
      if (orbitInfo.preperiod !== k || orbitInfo.period !== n) {
        return;
      }
      roots.push(root);
    }
  });
  return roots;
}

function main() {
  const results = [];
  combos.forEach(({ k, n }) => {
    const roots = uniqueRootsForCombo(k, n);
    if (roots.length === 0) return;
    roots.forEach((root, index) => {
      results.push({
        k,
        n,
        re: root.re,
        im: root.im,
        label: `M_{${k},${n}}` + (roots.length > 1 ? `#${index + 1}` : '')
      });
    });
  });
  results.sort((a, b) => {
    if (a.k !== b.k) return a.k - b.k;
    if (a.n !== b.n) return a.n - b.n;
    return a.re - b.re;
  });
  console.log(JSON.stringify(results, null, 2));
}

main();
