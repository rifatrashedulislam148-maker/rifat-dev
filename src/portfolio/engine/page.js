// Draws every part of the page from S.
import { $, LK, S, allP, blank, esc, okImg, safe, set_allP, set_tab, shown, still, tab } from './core';
import { ORDER, PIC, gx, ic } from './icons';
import { achCard, areaCard, card, docCard, edCard, futCard, intCard, lb, lnk3, stuCard, tl } from './cards';
import { drawNow } from './status';
import { drawSec, hid } from './sections';
import { drawHob } from './hobbies';
import { drawForm } from './contact';
import { drawBot } from './rossa';
import { drawOwn } from './effects';
import { drawJr, drawPho } from './startup';
import { drawDeal, drawSt } from './foundation';
import { drawAlg, drawLc, drawLcp } from './dsa';
import { drawVid } from './videos';
import { drawCyc, drawFlow } from './howiwork';
import { drawTools } from './skills';
import { drawDrum } from './moments';
import { watch } from './motion';

let sc = 0;
const scr = () => {
  const c = $('scr').children;
  [...c].forEach((e, i) => e.classList.toggle('on', i === sc % c.length));
  sc++;
};
if (!still) setInterval(scr, 2600);
function drawAch() {
  const L = shown('ach').filter(r => S.empty || r.v);
  hid('scores', !L.length);
  $('acg').innerHTML = L.map(achCard).join('');
}
function drawYr() {
  const L = shown('yr');
  $('yr').hidden = !L.length;
  $('yr').innerHTML = L.map(
    (o, i) =>
      `<li style="animation-delay:${i * 0.3}s"><b>${esc(o.year)}</b><span>${esc(o.title)}</span><small>${esc(o.about)}</small></li>`,
  ).join('');
}
export function draw() {
  drawSec();
  $('open').textContent = S.prof.open;
  $('open').hidden = !S.prof.open;
  $('say').textContent = S.prof.say;
  $('cv').hidden = !S.link.cv;
  $('cv').innerHTML = S.link.cv
    ? `<a class="btn" href="${esc(S.link.cv)}" target="_blank" rel="noopener">${ic('File')}My CV</a>`
    : '';
  const K = LK(),
    bt = [
      ['linkedin', 'LinkedIn', 'linkedin'],
      ['github', 'GitHub', 'github'],
      ['scholar', 'Google Scholar', 'googlescholar'],
      ['orcid', 'ORCID', 'orcid'],
    ].filter(([k]) => safe(K[k])),
    ml = /^[^\s@]+@[^\s@]+$/.test(K.email);
  $('ct2').innerHTML =
    (ml ? lb('mailto:' + K.email, 'Mail', K.email) : '') +
    bt.map(([k, t, l]) => lb(K[k], l, t)).join('') +
    (S.link.scholar || S.link.orcid ? '' : '<span class="todo">Google Scholar, ORCID</span>');
  $('soc').innerHTML =
    [...bt, ...(safe(K.yurl) ? [['yurl', 'YouTube', 'youtube']] : [])]
      .map(([k, t, l]) => `<a href="${esc(K[k])}" aria-label="${t}" title="${t}">${gx(l)}</a>`)
      .join('') +
    (ml ? `<a href="mailto:${esc(K.email)}" aria-label="Email" title="Email">${ic('Mail')}</a>` : '');
  $('ghc').hidden = !safe(K.github);
  $('ghc').href = safe(K.github) || '#';
  $('ghc').innerHTML =
    `<span>${gx('github')}</span><b>More on my GitHub<small>${esc(K.github.replace(/^https?:\/\//, ''))}</small></b>`;
  $('yn').textContent = K.yname;
  $('yd').textContent = K.yabout;
  $('yl').hidden = !safe(K.yurl);
  $('yl').href = safe(K.yurl);
  const P = shown('paper').map(o => ({ ...o, kind: 'paper' })),
    have = ORDER.filter(s => P.some(o => o.status === s));
  if (tab !== 'All' && !have.includes(tab)) set_tab('All');
  hid('papers', !P.length);
  $('tabs').innerHTML = ['All', ...have]
    .map(
      t =>
        `<button data-t="${t}" aria-pressed="${t === tab}">${t}: ${t === 'All' ? P.length : P.filter(o => o.status === t).length}</button>`,
    )
    .join('');
  $('pub').innerHTML = P.filter(o => tab === 'All' || o.status === tab)
    .sort((a, b) => ORDER.indexOf(a.status) - ORDER.indexOf(b.status))
    .map(card)
    .join('');
  {
    const u = shown('project')
      .map(o => PIC[o.img] || (okImg(o.img) ? o.img : ''))
      .filter(Boolean);
    $('scr').hidden = !u.length;
    $('scr').innerHTML = u.map(x => `<img src="${x}" alt="">`).join('');
    sc = 0;
    scr();
  }
  {
    const has = !$('papers').hidden;
    $('hbtn').href = has ? '#papers' : '#projects';
    if (!has) $('hbtn').textContent = 'See my projects';
  }
  hid('projects', !shown('project').length);
  $('all').hidden = shown('project').length <= 6;
  $('all').textContent = allP ? 'Show fewer' : `See all ${shown('project').length} projects`;
  $('pj').innerHTML = shown('project')
    .slice(0, allP ? 999 : 6)
    .map(o => card({ ...o, kind: 'project' }))
    .join('');
  {
    const f = blank(S.fnd);
    $('wm').innerHTML = okImg(f.logo)
      ? `<img src="${f.logo}" alt="${esc(f.n1)} ${esc(f.n2)}">`
      : `<i></i><span>${esc(f.n1)}</span><em>${esc(f.n2)}</em>`;
    $('fx').innerHTML = esc(f.text).replace(/\*([^*]+)\*/g, '<mark>$1</mark>');
    $('fc').innerHTML = f.facts
      .split('\n')
      .map(x => x.trim())
      .filter(Boolean)
      .map(x => `<li>${esc(x)}</li>`)
      .join('');
    $('fl2').hidden = !safe(f.link);
    $('fl2').innerHTML = safe(f.link) ? lb(f.link, 'Web', 'Visit the platform') : '';
  }
  {
    const L = shown('fut');
    $('fuh').hidden = $('fu').hidden = !L.length;
    $('rd').style.display = L.length === 3 ? '' : 'none';
    $('fu').innerHTML = L.map(futCard).join('');
  }
  hid('docs', !shown('doc').length);
  $('dc').innerHTML = shown('doc').map(docCard).join('');
  drawNow();
  drawLcp();
  drawHob();
  drawOwn();
  drawForm();
  drawBot();
  drawPho();
  drawJr();
  $('abl').innerHTML = shown('about')
    .map(o => `<div><dt>${esc(o.title)}</dt><dd>${esc(o.about)}</dd></div>`)
    .join('');
  hid('research', !shown('int').length && !shown('area').length);
  $('ra').innerHTML = shown('area').map(areaCard).join('');
  $('arh').hidden = !shown('area').length;
  $('qh').hidden = !shown('int').length;
  $('int').innerHTML = shown('int').map(intCard).join('');
  $('stu').innerHTML = shown('stu').map(stuCard).join('');
  $('pat').innerHTML = shown('pat')
    .map(
      o =>
        `<article class="tilt"><div><b>${esc(o.title)}</b>${esc(o.about)}</div>${lnk3(o, [
          ['git', 'github', 'GitHub'],
          ['notes', 'File', 'Notes'],
          ['vid', 'youtube', 'Video'],
        ])}</article>`,
    )
    .join('');
  $('pat').previousElementSibling.hidden = !shown('pat').length;
  $('lists').innerHTML =
    ['education', 'experience']
      .filter(k => shown(k).length)
      .map(
        k =>
          `<h2 style="margin-top:44px">${{ education: 'Education', experience: 'Experience' }[k]}</h2><p class="mut" style="margin-top:6px">Pick a card to turn it.</p><div class="ed">${shown(k).map(edCard).join('')}</div>`,
      )
      .join('') +
    (shown('notes').length
      ? '<div style="margin-top:44px">' + tl('Reading notes', shown('notes')) + '</div>'
      : '');
  $('waits').innerHTML = shown('notes').length
    ? ''
    : '<div><h3>Reading notes</h3><p>Short notes on papers you read</p></div>';
  drawYr();
  drawCyc();
  drawFlow();
  drawAch();
  drawVid();
  drawLc();
  drawSt();
  drawDeal();
  drawTools();
  drawDrum();
  drawAlg();
  watch();
}
$('all').onclick = () => {
  set_allP(!allP);
  draw();
  if (!allP) $('projects').scrollIntoView();
};
$('tabs').onclick = e => {
  const t = e.target.dataset.t;
  if (t) {
    set_tab(t);
    draw();
  }
};
