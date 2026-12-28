// Globes, orbiting logos, dust and the frame loop.
import { hub } from './hub';
import { $, still } from './core';
import { gx } from './icons';
import { drawMap } from './startup';
import { CY, cy, cyAt, set_cyAt } from './howiwork';
import { HE, OE, dg, idle, place, rx, ry, set_rx, set_ry, set_tx, tx, ty } from './skills';
import { dIdle, da, dr2, dt, dx, set_da, set_dt } from './moments';
import { LAND_DOTS } from './land';

// Globe, orbiting logos, dust
const LAND = LAND_DOTS,
  D = Math.PI / 180,
  V = [],
  vec = (lo, la) => [
    Math.cos(la * D) * Math.sin(lo * D),
    Math.sin(la * D),
    Math.cos(la * D) * Math.cos(lo * D),
  ];
for (let r = 0; r < 71; r++) {
  const la = 82 - r * 2,
    st = Math.max(1, Math.round(1 / Math.cos(la * D)));
  for (let c = 0; c < 180; c += st)
    if ((parseInt(LAND[r * 45 + (c >> 2)], 16) >> (3 - (c % 4))) & 1) V.push(vec(c * 2 - 180, la));
}
const g = $('globe').getContext('2d'),
  R = 208,
  C = 220,
  ball = g.createRadialGradient(150, 130, 10, C, C, R);
ball.addColorStop(0, '#8d83ff');
ball.addColorStop(0.6, '#3d3396');
ball.addColorStop(1, '#12103a');
const at = (v, lo, la) => {
  const x = v[0] * Math.cos(lo) - v[2] * Math.sin(lo),
    z = v[0] * Math.sin(lo) + v[2] * Math.cos(lo);
  return [
    C + R * x,
    C - R * (v[1] * Math.cos(la) - z * Math.sin(la)),
    v[1] * Math.sin(la) + z * Math.cos(la),
  ];
};
const ORB = [
  [45, 10, -0.3, 5200],
  [47, 15, 0.34, -6600],
];
const mk = (x, host) => {
  const e = document.createElement('i');
  e.className = 'si';
  e.style.color = x[2];
  e.title = x[0];
  e.innerHTML = gx(x[1]);
  host.append(e);
  return e;
};
const LES = ['C++', '{ }', 'Aa', 'অ', '3D', 'O(n)', '10101'].map(t => {
    const e = document.createElement('i');
    e.textContent = t;
    e.style.fontSize = '14px';
    e.style.fontWeight = 700;
    e.style.fontStyle = 'normal';
    $('hd3').append(e);
    return e;
  }),
  g2 = $('globe2').getContext('2d');
const around = (L, t, X0, Y0) =>
  L.forEach((e, i) => {
    const q = (i / L.length) * 2 * Math.PI + (still ? 0.3 : t / 3600),
      z = Math.sin(q),
      X = 24 * Math.cos(q),
      Y = 8 * z;
    e.style.left = X0 + X * 0.96 - Y * 0.28 + '%';
    e.style.top = Y0 + X * 0.28 + Y * 0.96 + '%';
    e.style.transform = `scale(${0.78 + 0.26 * z})`;
    e.style.opacity = 0.75 + 0.25 * z;
    e.style.zIndex = z > 0 ? 4 : 1;
  });
const dc = $('dust'),
  dg2 = dc.getContext('2d');
let DU = [],
  mx = 0;
export const size = () => {
  dc.width = dc.clientWidth;
  dc.height = dc.clientHeight;
  DU = Array.from({ length: Math.min(150, (dc.width / 9) | 0) }, (_, i) => [
    (i * 97.3) % dc.width,
    (i * 61.7) % dc.height,
    0.6 + (i % 4) * 0.45,
  ]);
};
addEventListener('resize', size);
addEventListener('pointermove', e => (mx = e.clientX / innerWidth - 0.5));
const see = new Map(),
  eye = new IntersectionObserver(es => es.forEach(x => see.set(x.target.id, x.isIntersecting)));
['globe', 'stage', 'ring', 'drm', 'cyc', 'base', 'dsa', 'hd2', 'hd3', 'jm', 'about'].forEach(i =>
  eye.observe($(i)),
);
const world = (g, t) => {
  const lo = (85 + (still ? 0 : (t / 50) % 360)) * D,
    la = 18 * D;
  g.clearRect(0, 0, 440, 440);
  g.fillStyle = ball;
  g.beginPath();
  g.arc(C, C, R, 0, 7);
  g.fill();
  g.strokeStyle = '#b9e3ff';
  g.lineWidth = 3;
  g.stroke();
  g.fillStyle = '#e4f3ff';
  for (const v of V) {
    const p = at(v, lo, la);
    if (p[2] > 0.06) g.fillRect(p[0] - 1.6, p[1] - 1.6, 3.2, 3.2);
  }
};
export function tick(t) {
  if (see.get('hd2')) {
    world(g2, t);
    around(HE, t, 87, 27.5);
  }
  if (see.get('jm')) drawMap(t);
  if (see.get('hd3')) around(LES, t, 87, 29);
  if (see.get('globe')) {
    world(g, t);
    OE.forEach((e, i) => {
      const [rx2, ry2, tl2, sp] = ORB[i % 2],
        n = Math.ceil(OE.length / 2),
        q = ((i >> 1) / n) * 2 * Math.PI + (still ? 0.3 : t / sp),
        X = rx2 * Math.cos(q),
        Y = ry2 * Math.sin(q),
        z = Math.sin(q);
      e.style.left = 50.9 + X * Math.cos(tl2) - Y * Math.sin(tl2) + '%';
      e.style.top = 60 + X * Math.sin(tl2) + Y * Math.cos(tl2) + '%';
      e.style.transform = `scale(${0.78 + 0.26 * z})`;
      e.style.opacity = 0.72 + 0.28 * z;
      e.style.zIndex = z > 0 ? 4 : 1;
    });
  }
  if (!$('site').hidden) {
    dg2.clearRect(0, 0, dc.width, dc.height);
    dg2.fillStyle = '#b3acff';
    for (const d of DU) {
      const x = (((d[0] + (still ? 0 : t * 0.008 * d[2]) + mx * 30 * d[2]) % dc.width) + dc.width) % dc.width,
        y = d[1] + Math.sin(t / 2600 + d[0]) * 10;
      dg2.globalAlpha = 0.25 + 0.2 * d[2];
      dg2.fillRect(x, y, d[2] * 1.5, d[2] * 1.5);
    }
  }
  if (see.get('stage')) {
    if (tx !== null) {
      set_rx(rx + (tx - rx) * 0.09);
      set_ry(ry + (ty - ry) * 0.09);
    }
    if (!dg && t > idle && !still) {
      set_tx(null);
      set_ry(ry + 0.3);
      set_rx(rx + (-14 - rx) * 0.02);
    }
    $('cube').style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
  }
  if (see.get('ring')) place(t);
  if (see.get('drm')) {
    if (dx === null && t > dIdle && !still) set_dt(dt - 0.12);
    set_da(da + (dt - da) * 0.1);
    $('dr').style.transform = `translateZ(calc(var(--w)*${-dr2})) rotateX(-4deg) rotateY(${da}deg)`;
  }
  if (see.get('cyc') && CY.length) {
    set_cyAt(cyAt + (cy - cyAt) * (still ? 1 : 0.05));
    const a = (cyAt * 2 * Math.PI) / CY.length - Math.PI / 2;
    $('cpk').setAttribute('cx', 220 + 100 * Math.cos(a));
    $('cpk').setAttribute('cy', 220 + 100 * Math.sin(a));
  }
  const mxs = document.documentElement.scrollHeight - innerHeight;
  $('bar').style.transform = `scaleX(${mxs > 0 ? scrollY / mxs : 0})`;
  requestAnimationFrame(tick);
}

// Other files reach these through the hub, because they load earlier
Object.assign(hub, { LAND, mk, see });
