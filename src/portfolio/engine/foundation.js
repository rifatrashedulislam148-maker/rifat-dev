// Course stages and course cards.
import { hub } from './hub';
import { $, esc, safe, shown, still } from './core';
import { ST } from './icons';
import { lb } from './cards';
import { sn } from './sections';

let stg = 0,
  stT;
export const drawSt = () => {
  const k = ST.map((_, i) => sn(i)).join('|');
  if (drawSt.k === k) return;
  drawSt.k = k;
  $('st5').innerHTML = ST.map(
    ([, p], i) =>
      `<li><button data-i="${i}" aria-pressed="${i === stg}"><span><svg viewBox="0 0 50 50" aria-hidden="true">${p}</svg></span>${esc(sn(i))}</button><i style="animation-delay:${i * 0.5}s"></i></li>`,
  ).join('');
};
export function drawDeal() {
  const L = shown('course').filter(c => c.group === ST[stg][0]);
  $('deal').style.setProperty('--n', Math.max(3, L.length));
  $('deal').innerHTML =
    L.map(o => {
      const t = esc(o.title),
        d = esc(o.about),
        m = o.mark === 'No label' ? '' : esc(o.mark);
      const lk = [
        ['git', 'github', 'GitHub'],
        ['notes', 'File', 'Notes'],
        ['vid', 'youtube', 'Video'],
      ]
        .filter(([k]) => safe(o[k]))
        .map(([k, i, t]) => lb(o[k], i, t))
        .join('');
      return `<div class="cx"><button aria-pressed="false" aria-label="${t}. ${d}"><span><svg viewBox="0 0 50 50" aria-hidden="true">${ST[stg][1]}</svg><b style="font-weight:600">${t}</b>${m ? `<em class="${m === 'Completed' ? '' : 'now'}">${m}</em>` : ''}</span><span>${d}<small style="font-size:14px">Turn back</small></span></button>${lk ? `<div class="cl">${lk}</div>` : ''}</div>`;
    }).join('') || '<p class="mut">Nothing shown here yet</p>';
}
export function stage(i, hand) {
  stg = i;
  [...$('st5').querySelectorAll('button')].forEach((b, j) => b.setAttribute('aria-pressed', j === i));
  drawDeal();
  if (!still) {
    const c = $('deal').children,
      w = $('deal').getBoundingClientRect();
    [...c].forEach((e, j) => {
      const r = e.getBoundingClientRect();
      e.animate(
        [
          {
            transform: `translate(${w.left + w.width / 2 - r.left - r.width / 2}px,-130px) rotate(${(j - 2.5) * 9}deg) rotateY(90deg) scale(.3)`,
            opacity: 0,
          },
          { transform: 'none', opacity: 1 },
        ],
        { duration: 800, delay: j * 90, easing: 'cubic-bezier(.2,.9,.25,1)', fill: 'backwards' },
      );
    });
  }
  clearInterval(stT);
  if (!still && !hand)
    stT = setInterval(() => {
      if (hub.see.get('base') && !$('site').hidden) stage((stg + 1) % 5);
    }, 6500);
}
$('st5').onclick = e => {
  const b = e.target.closest('button');
  if (b) stage(+b.dataset.i, 1);
};
$('deal').onclick = e => {
  const b = e.target.closest('button');
  if (b) {
    clearInterval(stT);
    b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
  }
};
