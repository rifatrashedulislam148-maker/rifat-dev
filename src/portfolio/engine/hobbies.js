// Hobbies and the photo gallery.
import { $, esc, shown, still } from './core';
import { hobCard, pu2 } from './cards';

let gt2 = 'All',
  gAll = false,
  gL = [],
  gi = 0;
export function drawHob() {
  $('hb').hidden = !shown('hob').length;
  $('hb').innerHTML = shown('hob').map(hobCard).join('');
  const L = shown('pics').filter(pu2),
    B2 = [...new Set(L.map(o => o.album || 'Other'))];
  if (!B2.includes(gt2)) gt2 = 'All';
  gL = L.filter(o => gt2 === 'All' || (o.album || 'Other') === gt2);
  $('glw').hidden = !L.length;
  $('glt').hidden = B2.length < 2;
  $('glt').innerHTML = ['All', ...B2]
    .map(
      t =>
        `<button data-gt="${esc(t)}" aria-pressed="${t === gt2}">${esc(t)}: ${t === 'All' ? L.length : L.filter(o => (o.album || 'Other') === t).length}</button>`,
    )
    .join('');
  $('glg').innerHTML = gL
    .slice(0, gAll ? 999 : 12)
    .map(
      (o, i) =>
        `<button data-gi="${i}" aria-label="Open photo: ${esc(o.title)}"><img src="${pu2(o)}" alt="" loading="lazy"><span>${esc(o.title)}${o.about ? `<small>${esc(o.about)}</small>` : ''}</span></button>`,
    )
    .join('');
  $('gla').hidden = gL.length <= 12;
  $('gla').textContent = gAll ? 'Show fewer' : `See all ${gL.length} photos`;
}
const lbx = i => {
  gi = (i + gL.length) % gL.length;
  const o = gL[gi];
  $('lbi').src = pu2(o);
  $('lbi').alt = o.title;
  $('lbc').textContent = o.title + (o.about ? '. ' + o.about : '');
  $('lbp').hidden = $('lbn').hidden = gL.length < 2;
  if (!still)
    $('lbi').animate(
      [
        { transform: 'perspective(1400px) rotateY(35deg) scale(.8)', opacity: 0 },
        { transform: 'none', opacity: 1 },
      ],
      { duration: 420, easing: 'cubic-bezier(.2,.9,.3,1)' },
    );
  if (!$('lbx').open) $('lbx').showModal();
};
$('glg').onclick = e => {
  const b = e.target.closest('button');
  if (b) lbx(+b.dataset.gi);
};
$('glt').onclick = e => {
  const t = e.target.dataset.gt;
  if (t) {
    gt2 = t;
    drawHob();
  }
};
$('gla').onclick = () => {
  gAll = !gAll;
  drawHob();
};
$('lbp').onclick = () => lbx(gi - 1);
$('lbn').onclick = () => lbx(gi + 1);
$('lbq').onclick = () => $('lbx').close();
$('lbx').onclick = e => {
  if (e.target === $('lbx')) $('lbx').close();
};
$('lbx').onkeydown = e => {
  if (e.key === 'ArrowLeft') lbx(gi - 1);
  if (e.key === 'ArrowRight') lbx(gi + 1);
};
