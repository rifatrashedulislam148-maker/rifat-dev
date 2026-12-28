// Live algorithms, growth chart, LeetCode.
import { hub } from './hub';
import { $, S, esc, safe, shown, still } from './core';
import { lcCard } from './cards';

// Charts
const GR = [
  ['n²', '#8f7ff5', n => n * n],
  ['n log n', '#c98a1a', n => n * Math.log2(n)],
  ['n', '#2f9fd8', n => n],
  ['log n', '#2fa873', n => Math.log2(n)],
];
export function drawCpx() {
  const X = n => 40 + ((n - 1) / 19) * 360,
    Y = v => 250 - (v / 100) * 226;
  $('cpx').innerHTML =
    `<path d="M40 20V250H410" fill="none" stroke="#4a4380"/><text class="ax" x="225" y="280">More items</text><text class="ax" x="22" y="140" transform="rotate(-90 22 140)">More steps</text>` +
    GR.map(([t, c, f]) => {
      const p = [];
      for (let n = 1; n <= 20; n += 0.25) if (f(n) <= 100) p.push([X(n), Y(f(n))]);
      const l = p.at(-1);
      return `<path class="ln1" pathLength="1" style="stroke:${c};stroke-width:3" d="M${p.map(q => q.map(z => z.toFixed(1)).join(' ')).join('L')}"/><text x="${l[0] + 8}" y="${l[1] + 6}" style="text-anchor:start">${t}</text>`;
    }).join('');
}
export const bars2 = () => {
  const n = +$('cr').value;
  $('cn').textContent = n;
  $('cb').innerHTML =
    GR.map(([t, c, f]) => {
      const v = Math.round(f(n));
      return `<p class="cb"><span>${t}</span><i style="--c:${c};width:${(v / (n * n)) * 100}%"></i><b>${v}</b></p>`;
    }).join('') + '<p class="mut" style="font-size:15px">Steps, rounded</p>';
};
$('cr').oninput = bars2;

// Algorithms. Each one really runs and records its own steps: [picture, code line, words]
const rnd = n => Math.floor(Math.random() * n);
export const AL = [
  [
    'Selection sort',
    'O(n²)',
    'O(1)',
    'worst time',
    [
      'void selectionSort(vector<int>& a) {',
      '  int n = a.size();',
      '  for (int i = 0; i < n - 1; i++) {',
      '    int min = i;',
      '    for (int j = i + 1; j < n; j++)',
      '      if (a[j] < a[min]) min = j;',
      '    swap(a[i], a[min]);',
      '  }',
      '}',
    ],
    () => {
      const v = Array.from({ length: 11 }, () => 12 + rnd(86)),
        F = [];
      let i = 0;
      const n = v.length,
        snap = (l, t, m = -1, j = -1) =>
          F.push([
            { k: 'bar', v: [...v], m: v.map((_, x) => (x < i ? 'd' : x === m ? 'p' : x === j ? 'c' : '')) },
            l,
            t,
          ]);
      for (; i < n - 1; i++) {
        let m = i;
        snap(3, `Start at place ${i + 1}. The smallest so far is ${v[m]}.`, m);
        for (let j = i + 1; j < n; j++) {
          if (v[j] < v[m]) {
            m = j;
            snap(5, `${v[j]} is smaller. Remember it.`, m);
          } else snap(4, `${v[j]} is not smaller than ${v[m]}.`, m, j);
        }
        [v[i], v[m]] = [v[m], v[i]];
        snap(6, `Put ${v[i]} in place ${i + 1}.`, i);
      }
      i = n;
      snap(8, 'Sorted.');
      return F;
    },
  ],
  [
    'Quick sort',
    'O(n log n)',
    'O(log n)',
    'average time',
    [
      'void quickSort(vector<int>& a, int lo, int hi) {',
      '  if (lo >= hi) return;',
      '  int pivot = a[hi], i = lo;',
      '  for (int j = lo; j < hi; j++)',
      '    if (a[j] < pivot) swap(a[i++], a[j]);',
      '  swap(a[i], a[hi]);',
      '  quickSort(a, lo, i - 1);',
      '  quickSort(a, i + 1, hi);',
      '}',
    ],
    () => {
      const v = Array.from({ length: 13 }, () => 12 + rnd(86)),
        F = [],
        ok = new Set(),
        snap = (l, t, p = -1, c = []) =>
          F.push([
            {
              k: 'bar',
              v: [...v],
              m: v.map((_, i) => (ok.has(i) ? 'd' : i === p ? 'p' : c.includes(i) ? 'c' : '')),
            },
            l,
            t,
          ]);
      const run = (lo, hi) => {
        if (lo >= hi) {
          if (lo === hi) {
            ok.add(lo);
            snap(1, `${v[lo]} is alone, so it is in place.`);
          }
          return;
        }
        snap(2, `Pick ${v[hi]} as the pivot.`, hi);
        let i = lo;
        for (let j = lo; j < hi; j++) {
          snap(3, `Is ${v[j]} smaller than ${v[hi]}?`, hi, [j]);
          if (v[j] < v[hi]) {
            [v[i], v[j]] = [v[j], v[i]];
            snap(4, 'Yes, so it goes to the left side.', hi, [i, j]);
            i++;
          }
        }
        [v[i], v[hi]] = [v[hi], v[i]];
        ok.add(i);
        snap(5, `${v[i]} has found its final place.`);
        run(lo, i - 1);
        run(i + 1, hi);
      };
      run(0, v.length - 1);
      snap(8, 'Sorted.');
      return F;
    },
  ],
  [
    'Binary search',
    'O(log n)',
    'O(1)',
    'worst time',
    [
      'int search(vector<int>& a, int target) {',
      '  int lo = 0, hi = a.size() - 1;',
      '  while (lo <= hi) {',
      '    int mid = lo + (hi - lo) / 2;',
      '    if (a[mid] == target) return mid;',
      '    if (a[mid] < target) lo = mid + 1;',
      '    else hi = mid - 1;',
      '  }',
      '  return -1;',
      '}',
    ],
    () => {
      let x = 0;
      const v = Array.from({ length: 26 }, () => (x += 1 + rnd(4))),
        q = Math.random() < 0.75 ? v[rnd(26)] : v[8 + rnd(10)] + 1,
        F = [];
      let lo = 0,
        hi = 25;
      const snap = (l, t, mid = -1, hit) =>
        F.push([
          { k: 'cell', v, m: v.map((_, i) => (i === mid ? (hit ? 'd' : 'p') : i < lo || i > hi ? 'x' : '')) },
          l,
          t,
        ]);
      snap(1, `Find ${q} in 26 sorted numbers.`);
      while (lo <= hi) {
        const m = lo + ((hi - lo) >> 1);
        snap(3, `Look at the middle: ${v[m]}.`, m);
        if (v[m] === q) {
          snap(4, `Found ${q} at index ${m}.`, m, 1);
          return F;
        }
        if (v[m] < q) {
          lo = m + 1;
          snap(5, `${v[m]} is too small. Drop the left part.`);
        } else {
          hi = m - 1;
          snap(6, `${v[m]} is too big. Drop the right part.`);
        }
      }
      snap(8, `${q} is not here. The answer is -1.`);
      return F;
    },
  ],
  [
    'Shortest path (BFS)',
    'O(V + E)',
    'O(V)',
    'worst time',
    [
      'int bfs(Grid& g, Cell start, Cell goal) {',
      '  queue<Cell> q; q.push(start);',
      '  while (!q.empty()) {',
      '    Cell c = q.front(); q.pop();',
      '    if (c == goal) return dist[c];',
      '    for (Cell n : g.neighbours(c))',
      '      if (!seen[n]) { seen[n] = true;',
      '        from[n] = c; q.push(n); }',
      '  }',
      '  return -1;',
      '}',
    ],
    () => {
      const W = 14,
        H = 7,
        S0 = 3 * W,
        E0 = 3 * W + 13;
      for (;;) {
        const w = new Set();
        for (let i = 0; i < W * H; i++) if (i !== S0 && i !== E0 && Math.random() < 0.27) w.add(i);
        const F = [],
          seen = new Set([S0]),
          from = {},
          Q = [S0],
          path = new Set(),
          snap = (l, t, c = -1) =>
            F.push([
              {
                k: 'grid',
                v: Array.from({ length: W * H }, (_, i) => (i === S0 ? 'A' : i === E0 ? 'B' : '')),
                m: Array.from({ length: W * H }, (_, i) =>
                  w.has(i)
                    ? 'w'
                    : path.has(i)
                      ? 'd'
                      : i === c
                        ? 'p'
                        : Q.includes(i)
                          ? 'c'
                          : seen.has(i)
                            ? 'v'
                            : i === S0 || i === E0
                              ? 'p'
                              : '',
                ),
              },
              l,
              t,
            ]);
        snap(1, 'Find the shortest way from A to B.');
        while (Q.length) {
          const c = Q.shift();
          if (c === E0) {
            let p = c,
              n = 0;
            while (p !== S0) {
              path.add(p);
              p = from[p];
              n++;
            }
            path.add(S0);
            snap(4, `Reached B in ${n} steps. No shorter way exists.`);
            return F;
          }
          const x = c % W,
            y = (c / W) | 0;
          for (const [a2, b2] of [
            [1, 0],
            [0, 1],
            [0, -1],
            [-1, 0],
          ]) {
            const X = x + a2,
              Y = y + b2,
              k = Y * W + X;
            if (X >= 0 && X < W && Y >= 0 && Y < H && !w.has(k) && !seen.has(k)) {
              seen.add(k);
              from[k] = c;
              Q.push(k);
            }
          }
          snap(6, `Visit a cell, then line up its neighbours. ${Q.length} waiting.`, c);
        }
      }
    },
  ],
  [
    'Coin change (DP)',
    'O(n × coins)',
    'O(n)',
    'worst time',
    [
      'int coinChange(vector<int>& coins, int n) {',
      '  vector<int> dp(n + 1, INF);',
      '  dp[0] = 0;',
      '  for (int x = 1; x <= n; x++)',
      '    for (int c : coins)',
      '      if (c <= x)',
      '        dp[x] = min(dp[x], dp[x - c] + 1);',
      '  return dp[n];',
      '}',
    ],
    () => {
      const C2 = [
          [1, 3, 4],
          [1, 4, 6],
          [1, 5, 7],
        ][rnd(3)],
        n = 12,
        dp = Array(13).fill(Infinity),
        F = [],
        snap = (l, t, x = -1, y = -1, end) =>
          F.push([
            {
              k: 'cell',
              v: dp.map(d => (d === Infinity ? '∞' : d)),
              m: dp.map((d, i) => (end && i === n ? 'd' : i === x ? 'p' : i === y ? 'c' : '')),
              dp: 1,
            },
            l,
            t,
          ]);
      dp[0] = 0;
      snap(2, `Coins ${C2.join(', ')}. Fewest coins for each amount from 0 to ${n}.`, 0);
      for (let x = 1; x <= n; x++)
        for (const c of C2)
          if (c <= x && dp[x - c] + 1 < dp[x]) {
            dp[x] = dp[x - c] + 1;
            snap(6, `Amount ${x}: use a ${c}, then the answer for ${x - c}. That is ${dp[x]}.`, x, x - c);
          }
      snap(7, `Amount ${n} needs ${dp[n]} coins.`, -1, -1, 1);
      return F;
    },
  ],
];
const algTabs = () =>
  ($('at').innerHTML = AL.map((x, j) =>
    S.alg.includes(x[0]) ? '' : `<button data-a="${j}" aria-pressed="${j === al}">${x[0]}</button>`,
  ).join(''));
export function drawAlg() {
  if (S.alg.length >= AL.length) S.alg.pop();
  if (S.alg.includes(AL[al][0])) algo(AL.findIndex(x => !S.alg.includes(x[0])));
  else algTabs();
}
let al = 0,
  FR = [],
  fi = 0,
  play = !still,
  aT;
function frame() {
  const [d, l, t] = FR[fi],
    V2 = $('av');
  V2.className = 'av' + (d.k === 'cell' ? ' cells' : d.k === 'grid' ? ' grid' : '');
  if (V2.children.length !== d.v.length || V2.dataset.k !== d.k) {
    V2.innerHTML = '<i></i>'.repeat(d.v.length);
    V2.dataset.k = d.k;
  }
  [...V2.children].forEach((e, i) => {
    e.className = d.m[i];
    if (e.textContent !== String(d.v[i])) e.textContent = d.v[i];
    e.style.height = d.k === 'bar' ? d.v[i] * 2.6 + 'px' : '';
  });
  [...$('ak').children].forEach((e, i) => e.classList.toggle('on', i === l));
  $('ae').textContent = t;
  $('ac').textContent = `Step ${fi + 1} of ${FR.length}`;
}
export function algo(i) {
  al = i;
  const [, tm, sp, w, code] = AL[i];
  algTabs();
  $('ak').innerHTML = code.map(x => `<span>${esc(x)}</span>`).join('');
  $('af').innerHTML = `<p><b>${tm}</b>${w}</p><p><b>${sp}</b>extra memory</p>`;
  $('aw').innerHTML = i
    ? ''
    : '<a href="https://www.youtube.com/watch?v=V2qpRKn2_aQ">Watch me teach this one in Bangla</a>';
  fresh();
}
export const fresh = () => {
    FR = AL[al][5]();
    fi = 0;
    frame();
  },
  btn = () => ($('ap').textContent = play ? 'Pause' : 'Play');
export const beat = () => {
  clearTimeout(aT);
  aT = setTimeout(
    () => {
      if (play && hub.see.get('dsa') && !$('site').hidden) {
        if (fi < FR.length - 1) {
          fi++;
          frame();
        } else fresh();
      }
      beat();
    },
    fi === FR.length - 1 ? 2600 : [210, 230, 1300, 170, 750][al],
  );
};
$('at').onclick = e => {
  const k = e.target.dataset.a;
  if (k) {
    algo(+k);
    $('at').querySelector(`[data-a="${k}"]`).focus();
  }
};
$('ap').onclick = () => {
  play = !play;
  btn();
};
$('as').onclick = () => {
  play = false;
  btn();
  if (fi < FR.length - 1) {
    fi++;
    frame();
  }
};
$('an').onclick = fresh;
let lv = 'All',
  lcA = false;
export function drawLcp() {
  const L = shown('lcp'),
    V = ['Easy', 'Medium', 'Hard'].filter(v => L.some(o => o.level === v));
  if (!V.includes(lv)) lv = 'All';
  const M = L.filter(o => lv === 'All' || o.level === lv);
  $('lch').hidden = $('lcg').hidden = !L.length;
  $('lct').hidden = V.length < 2;
  $('lct').innerHTML = ['All', ...V]
    .map(
      v =>
        `<button data-lv="${v}" aria-pressed="${v === lv}">${v}: ${v === 'All' ? L.length : L.filter(o => o.level === v).length}</button>`,
    )
    .join('');
  $('lcg').innerHTML = M.slice(0, lcA ? 999 : 6)
    .map(lcCard)
    .join('');
  $('lca').hidden = M.length <= 6;
  $('lca').textContent = lcA ? 'Show fewer' : `See all ${M.length} problems`;
}
$('lct').onclick = e => {
  const v = e.target.dataset.lv;
  if (v) {
    lv = v;
    drawLcp();
    hub.watch();
  }
};
$('lca').onclick = () => {
  lcA = !lcA;
  drawLcp();
};
export function drawLc() {
  const L = S.lc,
    n = [+L.easy || 0, +L.medium || 0, +L.hard || 0],
    sum = n[0] + n[1] + n[2],
    u = safe(L.url);
  $('lc').innerHTML =
    `<div><h3>LeetCode</h3><p class="mut" style="color:#d9d5f3;margin-top:4px">${sum ? `${sum} problems solved${L.date ? `, checked on ${esc(L.date)}` : ''}.` : 'Real numbers only, taken from the public profile.'}</p><div class="row" style="margin-top:12px">${u ? `<a class="btn" href="${esc(u)}">See the profile</a>` : '<span class="todo">Add your profile and numbers in admin</span>'}</div></div>` +
    (sum
      ? ['Easy', 'Medium', 'Hard']
          .map(
            (t, i) =>
              `<svg viewBox="0 0 100 100" role="img" aria-label="${t}: ${n[i]}"><circle cx="50" cy="50" r="42"/><circle class="v" cx="50" cy="50" r="42" pathLength="100" stroke-dasharray="${(n[i] / sum) * 100} 100" style="stroke:${['#5fd6a0', '#ffc95e', '#ff8f8f'][i]}"/><text x="50" y="53">${n[i]}</text><text class="t" x="50" y="70">${t}</text></svg>`,
          )
          .join('')
      : '');
}

// Other files reach these through the hub, because they load earlier
Object.assign(hub, { AL });
