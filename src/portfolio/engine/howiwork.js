// The work circle and the example flow.
import { $, esc, shown, still } from './core';

// How I work: circle
export let CY = [],
  CA = [];
export function drawCyc() {
  CY = shown('cyc');
  $('cyc').closest('.cyc').hidden = !CY.length;
  if (!CY.length) return;
  CA = CY.map((_, i) => {
    const a = (i * 2 * Math.PI) / CY.length - Math.PI / 2;
    return [220 + 165 * Math.cos(a), 220 + 165 * Math.sin(a)];
  });
  $('cyc').innerHTML =
    `<circle class="ln" cx="220" cy="220" r="165"/><circle class="pk" id="cpk" r="9" cx="220" cy="55"/><text class="mid" x="220" y="222" id="cym"></text><text class="ms" x="220" y="250">of ${CY.length} steps</text>${CY.map((c, i) => `<g data-i="${i}" role="button" tabindex="0" aria-label="${esc(c.title)}"><circle cx="${CA[i][0]}" cy="${CA[i][1]}" r="${CY.length > 7 ? 40 : 47}"/><text x="${CA[i][0]}" y="${CA[i][1] + 5}">${esc(c.title)}</text></g>`).join('')}`;
  cyc(Math.min(cy, CY.length - 1));
}
export function drawFlow() {
  const L = shown('fl');
  $('fl').style.setProperty('--n', L.length || 1);
  $('fl').hidden = $('fl').previousElementSibling.hidden = !L.length;
  $('fl').innerHTML = L.map(o => `<li><b>${esc(o.title)}</b><span>${esc(o.about)}</span></li>`).join('');
}
export let cy = 0,
  cyAt = 0,
  cyT;
function cyc(i, hand) {
  if (i === 0 && cy === CY.length - 1 && cy) cyAt -= CY.length;
  cy = i;
  $('cyc')
    .querySelectorAll('g')
    .forEach((g, j) => g.classList.toggle('on', j === i));
  $('cym').textContent = i + 1;
  $('cyt').textContent = CY[i].head;
  $('cyp').textContent = CY[i].about;
  if (!still)
    for (const e of [$('cyt'), $('cyp')])
      e.animate(
        { transform: ['translateX(30px)', 'none'], opacity: [0, 1] },
        { duration: 420, easing: 'cubic-bezier(.2,.9,.3,1)' },
      );
  clearTimeout(cyT);
  if (!still) cyT = setTimeout(() => cyc((cy + 1) % CY.length), hand ? 9000 : 3800);
}
$('cyc').onclick = e => {
  const g = e.target.closest('g');
  if (g) cyc(+g.dataset.i, 1);
};
$('cyc').onkeydown = e => {
  const g = e.target.closest('g');
  if (g && (e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault();
    cyc(+g.dataset.i, 1);
  }
};
$('cyn').onclick = () => cyc((cy + 1) % CY.length, 1);
let fl = 0;
export const flow = () => {
  [...$('fl').children].forEach((e, i) => e.classList.toggle('on', i === fl));
  fl = (fl + 1) % ($('fl').children.length || 1);
};
if (!still) setInterval(flow, 1500);
export const set_cyAt = v => {
  cyAt = v;
};
