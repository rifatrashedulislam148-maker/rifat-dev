// Teaching videos.
import { hub } from './hub';
import { $, esc, shown } from './core';
import { barRow, mins, vCard } from './cards';
import { hid } from './sections';

// Teaching: videos
let vt = 'All';
export function drawVid() {
  const V3 = shown('vid'),
    tp = [...new Set(V3.map(v => v.topic || 'Lessons'))],
    k = ['All', ...tp];
  if (!k.includes(vt)) vt = 'All';
  hid('teach', !V3.length);
  $('vt').innerHTML = k
    .map(
      t =>
        `<button data-v="${esc(t)}" aria-pressed="${t === vt}">${esc(t)}: ${t === 'All' ? V3.length : V3.filter(v => (v.topic || 'Lessons') === t).length}</button>`,
    )
    .join('');
  $('vds').innerHTML = V3.filter(v => vt === 'All' || (v.topic || 'Lessons') === vt)
    .map(vCard)
    .join('');
  const M = tp
    .map(t => [t, Math.round(V3.filter(v => (v.topic || 'Lessons') === t).reduce((a, v) => a + mins(v), 0))])
    .filter(x => x[1]);
  $('tch2').innerHTML =
    M.length > 1 ? '<h3 style="margin-top:30px">Minutes of video by topic</h3>' + barRow(M, 'min') : '';
}
$('vt').onclick = e => {
  const t = e.target.dataset.v;
  if (t) {
    vt = t;
    drawVid();
    hub.watch();
  }
};
