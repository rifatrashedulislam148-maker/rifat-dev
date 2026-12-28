// The turning wheel of photos.
import { $, esc, okImg, shown } from './core';
import { ICG, PIC } from './icons';
import { hid } from './sections';

// Moments: six photo cards
export let dt = 0,
  da = 0,
  dx = null,
  dIdle = 0,
  dn = 6,
  dr2 = 1.02;
export function drawDrum() {
  const L = shown('gal');
  hid('moments', !L.length && !shown('hob').length && !shown('pics').length);
  $('whh').hidden = $('drm').hidden = !L.length;
  $('db').parentElement.hidden = L.length < 2;
  dn = Math.max(L.length, 1);
  dr2 = L.length < 3 ? 0.6 : (0.5 / Math.tan(Math.PI / dn)) * 1.18;
  $('dr').innerHTML = L.map((o, i) => {
    const u = PIC[o.img] || (okImg(o.img) ? o.img : '');
    return `<figure style="--h:hsl(${[252, 285, 215, 268, 235, 200][i % 6]} 60% 48%);transform:rotateY(${(i * 360) / dn}deg) translateZ(calc(var(--w)*${dr2}))">${u ? `<img src="${u}" alt="${esc(o.title)}">` : `<svg viewBox="0 0 64 64" aria-hidden="true">${ICG[o.icon] || ICG.Person}</svg>`}<figcaption>${esc(o.title)}<small>${esc(o.about)}</small></figcaption></figure>`;
  }).join('');
}
const turn = d => {
  dt = (Math.round(dt / (360 / dn)) * 360) / dn + (d * 360) / dn;
  dIdle = performance.now() + 5000;
};
$('dn').onclick = () => turn(-1);
$('db').onclick = () => turn(1);
const dm = $('drm');
dm.onpointerdown = e => {
  dx = e.clientX;
  dm.setPointerCapture(e.pointerId);
};
dm.onpointermove = e => {
  if (dx === null) return;
  dt += (e.clientX - dx) * 0.35;
  dx = e.clientX;
};
dm.onpointerup = dm.onpointercancel = () => {
  dx = null;
  turn(0);
};
export const set_dt = v => {
  dt = v;
};
export const set_da = v => {
  da = v;
};
