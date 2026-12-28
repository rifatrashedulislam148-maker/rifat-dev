// Tool cube, ring, moving logos and the written skill list.
import { hub } from './hub';
import { $, S, T0, esc, shown, still } from './core';
import { GL, glyph, gx } from './icons';
import { barRow } from './cards';
import { gn } from './sections';

let T = [];
$('yt').innerHTML = $('ytb').innerHTML = gx('youtube');
const AT = [
  [0, 0],
  [0, 90],
  [0, 180],
  [0, -90],
  [90, 0],
  [-90, 0],
];
export let OE = [],
  HE = [],
  grp = 0,
  pick = 0,
  rx = -14,
  ry = 24,
  tx = null,
  ty = 0,
  dg = null,
  idle = 0;
export function drawTools() {
  const sig = JSON.stringify([shown('skill'), S.txt]);
  if (drawTools.s === sig) return;
  drawTools.s = sig;
  T = T0.map(([g]) => [
    g,
    shown('skill')
      .filter(o => o.group === g)
      .map(o => [o.title, o.logo, /^#[0-9a-f]{3,6}$/i.test(o.color) ? o.color : '#fff', o.where, o.note]),
  ]);
  $('cube').innerHTML = T.map(
    ([, a], i) =>
      `<div style="transform:rotateY(${AT[i][1]}deg) rotateX(${AT[i][0]}deg) translateZ(calc(var(--c)/2))">${esc(gn(i))}<p>${a
        .filter(x => GL[x[1]])
        .slice(0, 6)
        .map(x => glyph(x[1], x[2]))
        .join('')}</p></div>`,
  ).join('');
  const all = T.flatMap(x => x[1]).filter(x => GL[x[1]]),
    pickd = [
      'react',
      'nextdotjs',
      'nodedotjs',
      'postgresql',
      'typescript',
      'firebase',
      'tailwindcss',
      'mongodb',
      'git',
    ],
    few = pickd.map(n => all.find(x => x[1] === n)).filter(Boolean);
  OE.forEach(e => e.remove());
  HE.forEach(e => e.remove());
  OE = [...all.filter(x => x[3] || x[4]), ...all.filter(x => !x[3] && !x[4])]
    .slice(0, 26)
    .map(x => hub.mk(x, $('orb')));
  {
    const row = L =>
        `<ul>${L.map(x => `<li>${GL[x[1]] ? glyph(x[1], x[2]) : ''}<span>${esc(x[0])}</span>${x[4] ? '<b class="fv">★ Favourite</b>' : ''}</li>`).join('')}</ul>`,
      A2 = T.map(x => x[1]),
      r1 = [A2[3], A2[5], A2[2]].flat(),
      r2 = [A2[0], A2[1], A2[4]].flat();
    $('mq').innerHTML = [r1, r2]
      .filter(r => r.length)
      .map(r => {
        const c = Math.max(2, Math.ceil(16 / r.length) * 2);
        return `<div style="--t:${Math.max(30, ((r.length * c) / 2) * 2.6)}s">${row(r)}${
          still
            ? ''
            : row(r)
                .replace('<ul', '<ul aria-hidden="true"')
                .repeat(c - 1)
        }</div>`;
      })
      .join('');
  }
  HE = few.map(x => hub.mk(x, $('hd2')));
  $('skh').hidden = !shown('skill').length;
  $('skl').innerHTML = T0.map(([g], i) => {
    const L = shown('skill').filter(o => o.group === g);
    return L.length
      ? `<article><h4>${esc(gn(i))}</h4><ul>${L.map(o => `<li>${GL[o.logo] ? glyph(o.logo, /^#[0-9a-f]{3,6}$/i.test(o.color) ? o.color : '#fff') : '<i class="no2"></i>'}<span>${esc(o.title)}</span>${o.level && o.level !== 'No level' ? `<em class="pil ${o.level === 'Learning' ? 'n' : ''}">${esc(o.level)}</em>` : '<span></span>'}${o.note || o.where ? `<small>${esc([o.note, o.where && 'Used in ' + o.where].filter(Boolean).join('. '))}</small>` : ''}</li>`).join('')}</ul></article>`
      : '';
  }).join('');
  const PR = {};
  shown('skill').forEach(o =>
    (o.where || '')
      .split(',')
      .map(x => x.trim())
      .filter(Boolean)
      .forEach(w => (PR[w] = (PR[w] || 0) + 1)),
  );
  delete PR['Every project'];
  const L = Object.entries(PR).sort((a, b) => b[1] - a[1]);
  $('tls').innerHTML =
    L.length > 1 ? '<h3 style="margin-top:44px">Tools used in each project</h3>' + barRow(L, 'tools') : '';
  drawRing();
}
let ringB = [];
function drawRing() {
  const a = T[grp][1];
  pick = Math.min(pick, Math.max(0, a.length - 1));
  const s = a[pick];
  $('gt').innerHTML = T.map(
    (_, i) => `<button data-g="${i}" aria-pressed="${i === grp}">${esc(gn(i))}</button>`,
  ).join('');
  $('ring').innerHTML =
    `<div class="mid2" aria-live="polite">${s ? `<b>${esc(s[0])}</b>${s[4] ? `<span style="color:var(--wait);font-weight:600">★ ${esc(s[4])}</span>` : ''}${s[3] ? `<span>Used in ${esc(s[3])}</span>` : ''}` : '<span>Nothing shown here yet</span>'}</div>` +
    a
      .map(
        (x, i) =>
          `<button data-p="${i}" class="${i === pick ? 'on' : ''}" aria-label="${esc(x[0])}" title="${esc(x[0])}">${glyph(x[1], x[2], x[0])}</button>`,
      )
      .join('');
  ringB = [...$('ring').querySelectorAll('button')];
  place(performance.now());
}
export const place = t =>
  ringB.forEach((b, i) => {
    const a = (i / ringB.length) * 2 * Math.PI - Math.PI / 2 + (still ? 0 : t / 9000);
    b.style.left = `calc(50% + ${145 * Math.cos(a)}px)`;
    b.style.top = `calc(50% + ${145 * Math.sin(a)}px)`;
  });
$('gt').onclick = e => {
  const g = e.target.dataset.g;
  if (g === undefined) return;
  grp = +g;
  pick = 0;
  drawRing();
  $('gt').children[grp].focus();
  tx = -AT[grp][0] - (grp > 3 ? 0 : 10);
  ty = -AT[grp][1] + (grp > 3 ? 0 : 14);
  ry = ty + ((((ry - ty + 180) % 360) + 360) % 360) - 180;
  idle = performance.now() + 5000;
};
$('ring').onclick = e => {
  const b = e.target.closest('button');
  if (b) {
    pick = +b.dataset.p;
    drawRing();
    ringB[pick]?.focus();
  }
};
const sg = $('stage');
sg.onpointerdown = e => {
  dg = [e.clientX, e.clientY];
  tx = null;
  sg.setPointerCapture(e.pointerId);
};
sg.onpointermove = e => {
  if (!dg) return;
  ry += (e.clientX - dg[0]) * 0.5;
  rx = Math.max(-80, Math.min(80, rx - (e.clientY - dg[1]) * 0.4));
  dg = [e.clientX, e.clientY];
};
sg.onpointerup = sg.onpointercancel = () => {
  dg = null;
  idle = performance.now() + 2500;
};
export const set_rx = v => {
  rx = v;
};
export const set_ry = v => {
  ry = v;
};
export const set_tx = v => {
  tx = v;
};

// Other files reach these through the hub, because they load earlier
Object.assign(hub, {});
Object.defineProperty(hub, 'T', { get: () => T, configurable: true });
