// Section names, order, colour and hiding.
import { hub } from './hub';
import { $, S, T0, okImg } from './core';
import { ST } from './icons';
import { drawName } from './name';

// Sections: names, order, shown or hidden
export const SECS = [...document.querySelectorAll('#site section[id]')].filter(e => e.id !== 'contact'),
  BASE = Object.fromEntries(
    [...SECS, $('contact')].map(e => [
      e.id,
      {
        t: e.querySelector('h2').textContent,
        l: [...(e.querySelector('.lead')?.childNodes || [])].find(n => n.nodeType === 3)?.data.trim() || '',
      },
    ]),
  );
export const TX = [
  ...document.querySelectorAll('#site h3, #site figcaption, .hero .btn, #cyn, #ap, #as, #an, #db, #dn'),
]
  .filter(e => e.textContent.trim() && !['ap', 'cyt', 'yn', 'qh'].includes(e.id))
  .map(e => [e.textContent.trim(), e, e.textContent.trim()]);
export const BIG = [
  ['hero', 'First screen: both hands under the globe', '#pic0'],
  ['sun', 'Sunglasses: Projects and Tools', '#hd2>img,#hd4>img'],
  ['lap', 'Laptop: Teaching and Contact', '#hd3>img,#hd5>img'],
  ['fnd', 'Startup page', '#fdp'],
].map(x => [
  ...x,
  [...document.querySelectorAll(x[2])].find(e => e.src)?.src || $('hd3').querySelector('img').src,
]);
export const gn = i => S.txt['g' + i] || T0[i][0],
  sn = i => S.txt['s' + i] || ST[i][0];
export const hid = (id, empty) => {
  const h = !!S.sec[id]?.off || !!empty;
  $(id).hidden = h;
  const n = document.querySelector(`header nav a[href="#${id}"]`);
  if (n) n.hidden = h;
};
export function drawSec() {
  for (const id of Object.keys(BASE)) {
    const e = $(id),
      o = S.sec[id] || {},
      h2 = e.querySelector('h2');
    if (h2.textContent !== (o.t || BASE[id].t)) h2.textContent = o.t || BASE[id].t;
    const l = [...(e.querySelector('.lead')?.childNodes || [])].find(n => n.nodeType === 3),
      w = (o.l ?? BASE[id].l) + ' ';
    if (l && l.data !== w) l.data = w;
    e.classList.toggle('pk', o.c === 'pink');
    hid(id);
  }
  hub.set_MP(null);
  drawName(S.prof.name || 'Rashedul Islam Rifat');
  TX.forEach(([k, e, t]) => {
    const v = S.txt[k] || t;
    if (e.textContent !== v) e.textContent = v;
  });
  BIG.forEach(([k, , sel, d]) =>
    document.querySelectorAll(sel).forEach(e => {
      const u = okImg(S.big[k]) ? S.big[k] : d;
      if (e.src !== u) e.src = u;
    }),
  );
  const w = S.order.length ? S.order : SECS.map(e => e.id),
    now = [...document.querySelectorAll('#site section[id]')].map(e => e.id).filter(i => i !== 'contact');
  if (w.join() !== now.join()) {
    w.forEach(i => $('site').insertBefore($(i), $('contact')));
    const n = document.querySelector('header nav');
    w.forEach(i => {
      const x = n.querySelector(`a[href="#${i}"]`);
      if (x) n.insertBefore(x, n.lastElementChild);
    });
  }
}

// Other files reach these through the hub, because they load earlier
Object.assign(hub, { BASE });
