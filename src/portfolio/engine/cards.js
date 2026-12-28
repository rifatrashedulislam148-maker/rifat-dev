// HTML of every card. Change the look of a card here.
import { hub } from './hub';
import { S, esc, okImg, safe } from './core';
import { GL, IC2, ICO, LOCK, PIC, glyph, ic, site } from './icons';
import { ART, CVR, HB, RA } from './art';

// Content. Lines marked TODO wait for Rifat.
export const lnk3 = (o, L) => {
  const x = L.filter(([k]) => safe(o[k]))
    .map(([k, i, t]) => lb(o[k], i, t))
    .join('');
  return x ? `<div class="cl">${x}</div>` : '';
};

// Cards
const DOC =
  '<svg viewBox="0 0 56 56" aria-hidden="true"><path d="M14 6h20l10 10v34H14z"/><path d="M34 6v10h10M21 26h16M21 33h16M21 40h10"/></svg>';
const img = o => {
  const u = PIC[o.img] || (okImg(o.img) ? o.img : '');
  return `<div class="pic">${u ? `<img src="${u}" alt="${esc(o.title)}">` : DOC}</div>`;
};
const tags = o => {
  const t = (o.tags || '')
    .split(',')
    .map(x => x.trim())
    .filter(Boolean);
  return t.length ? `<div class="tags">${t.map(x => `<span>${esc(x)}</span>`).join('')}</div>` : '';
};
const pimg = o =>
  PIC[o.img] || okImg(o.img)
    ? img(o)
    : `<div class="pic"><svg class="art" viewBox="0 0 320 172" aria-hidden="true">${ART[o.art] || ART.Code}</svg></div>`;
const techs = o => {
  const L = (o.tech || '')
    .split(',')
    .map(x => x.trim())
    .filter(Boolean)
    .map(n => S.c.skill.find(k => k.title.toLowerCase() === n.toLowerCase()) || { title: n });
  return L.length
    ? `<ul class="tg" aria-label="Built with">${L.map(k => `<li title="${esc(k.title)}">${GL[k.logo] ? glyph(k.logo, /^#[0-9a-f]{3,6}$/i.test(k.color) ? k.color : '#fff') : ''}<span class="${GL[k.logo] ? 'vh' : ''}">${esc(k.title)}</span></li>`).join('')}</ul>`
    : '';
};
const names = a => esc(a).replace(/Rashedul Islam Rifat/g, '<b>Rashedul Islam Rifat</b>');
const files = o =>
  [
    ['pdf', 'File', 'PDF'],
    ['pptx', 'Slides', 'PPTX'],
    ['html', 'Html', 'HTML'],
    ['live', 'Web', 'Live'],
  ]
    .filter(([k]) => safe(o[k]))
    .map(([k, i, t]) => lb(o[k], i, t))
    .join('');
export const lb = (u, i, t, c = '') =>
  `<a class="btn ${c}" href="${esc(u)}"${/^http/.test(u) ? ' target="_blank" rel="noopener"' : ''}>${ic(i)}${esc(t)}</a>`;
const link = o =>
  o.kind === 'paper'
    ? (safe(o.link) ? lb(o.link, 'Paper', 'Read the paper') : '') +
      (safe(o.git) ? lb(o.git, 'github', 'Code') : '')
    : (safe(o.link)
        ? lb(
            o.link,
            site(o.link),
            { youtube: 'Watch the demo', github: 'See the code', Web: 'Live site' }[site(o.link)],
          )
        : '') +
      (safe(o.git) ? lb(o.git, 'github', 'GitHub') : '') +
      (safe(o.vid) ? lb(o.vid, 'youtube', 'Video') : '') +
      files(o);
export function card(o) {
  if (o.kind === 'project')
    return `<article class="proj tilt">${o.badge ? `<em class="pil n bdg">${esc(o.badge)}</em>` : ''}${pimg(o)}<div class="bd"><h3>${esc(o.title)}</h3><p>${esc(o.about)}</p>${techs(o)}${link(o) || o.priv ? `<div class="row">${link(o)}${o.priv ? `<span class="pv2">${LOCK}Private code</span>` : ''}</div>` : ''}</div></article>`;
  const n = { 'In progress': 1, 'Under review': 2, Accepted: 3, Published: 4 }[o.status],
    v = o.venue && !(o.hv && o.status === 'Under review');
  return `<article class="paper tilt">${img(o)}<div><span class="st s-${o.status.split(' ')[0]}">${esc(o.status)}</span><h3>${o.todo ? `<span class="todo">${esc(o.title)}</span>` : esc(o.title)}</h3><p class="mut">${names(o.authors)}</p>${v ? `<p class="mut">${esc(o.venue)}</p>` : ''}<p>${esc(o.about)}</p>${o.role ? `<p class="mut">My part: ${esc(o.role)}</p>` : ''}<div class="trk">${['Writing', 'Under review', 'Accepted', 'Published'].map((t, i) => `<span class="${i < n ? 'on' : ''}">${t}</span>`).join('')}</div>${tags(o)}${link(o) ? `<div class="row" style="margin-top:14px">${link(o)}</div>` : ''}</div></article>`;
}
export const tl = (t, a) =>
  `<div><h2>${t}</h2><ul class="tl">${a.map(r => `<li><b>${esc(r.title)}</b><span>${esc(r.about)}</span></li>`).join('')}</ul></div>`;
const TMP = '<span class="todo" style="font-size:14px;font-weight:500">Rifat to update</span>';
export const achCard = r =>
  `<article class="tilt ${r.v ? 'full2' : ''}"><svg viewBox="0 0 48 48" aria-hidden="true">${IC2[r.icon] || IC2.Awards}</svg><h3>${esc(r.title)}</h3>${r.v ? `<p class="val">${esc(r.v)}</p>${r.tmp ? TMP : ''}${r.d ? `<p>${esc(r.d)}</p>` : ''}` : `<span class="sk1" aria-hidden="true"></span><span class="sk1" aria-hidden="true"></span><p>${esc(r.hint)}</p>`}</article>`;
export const hobCard = o =>
  `<article class="tilt"><svg viewBox="0 0 300 150" aria-hidden="true">${HB[o.art] || HB.Thinking}</svg><div><h3>${esc(o.title)}</h3><p>${esc(o.about)}</p>${safe(o.link) ? `<div class="cl" style="padding:10px 0 0">${lb(o.link, site(o.link), 'See more')}</div>` : ''}</div></article>`;
export const pu2 = o => PIC[o.img] || (okImg(o.img) ? o.img : '');
export const areaCard = o =>
  `<article class="tilt"><svg viewBox="0 0 300 150" aria-hidden="true">${RA[o.art] || RA.Network}</svg><div><h3>${esc(o.title)}</h3><p>${esc(o.about)}</p></div></article>`;
export const intCard = o =>
  `<div><svg viewBox="0 0 44 44" aria-hidden="true">${ICO[o.icon] || ICO.Bulb}</svg><h3>${esc(o.title)}</h3><p>${esc(o.about)}</p></div>`;
export const stuCard = o =>
  `<article><h3>${esc(o.title)}</h3><dl><dt>Method</dt><dd>${esc(o.method)}</dd><dt>Limit</dt><dd>${esc(o.limit)}</dd></dl>${+o.of ? `<p class="big">${esc(o.n)}/${esc(o.of)}<span class="dots" aria-hidden="true">${Array.from({ length: Math.min(20, +o.of) }, (_, i) => `<i style="animation-delay:${i * 0.13}s${i < o.n * Math.min(1, 20 / o.of) ? '' : ';background:var(--line)'}"></i>`).join('')}</span><small>${esc(o.unit)}</small></p>` : ''}</article>`;
export const isTodo = x => /TODO/.test(x || ''),
  li3 = L =>
    L.filter(x => x && !isTodo(x))
      .map(x => '• ' + x)
      .join('\n'),
  secName = id => S.sec[id]?.t || hub.BASE[id].t;

// BellaRossa: map and flip cards
const PL = o =>
  `<em class="pil ${o.state === 'Done' ? '' : /now/i.test(o.state) ? 'n' : 'p'}">${esc(o.state)}</em>`;
export const futCard = o => {
  const st = o.state || '';
  return `<article class="${/test|live/i.test(st) ? 'dn' : ''}"><em class="pil ${/test|live/i.test(st) ? '' : /progress/i.test(st) ? 'n' : 'p'}">${esc(st)}</em><h3>${esc(o.title)}</h3><ul>${(
    o.items || ''
  )
    .split('\n')
    .map(x => x.trim())
    .filter(Boolean)
    .map(x => `<li>${esc(x)}</li>`)
    .join('')}</ul></article>`;
};
export const docCard = o => {
  const u = okImg(o.img) ? o.img : '',
    st = /TODO/.test(o.title);
  return `<article class="tilt">${o.badge ? `<em class="pil n bdg">${esc(o.badge)}</em>` : ''}${u ? `<img class="cvr" src="${u}" alt="Cover of ${esc(o.title)}">` : `<svg class="cvr" viewBox="0 0 320 170" aria-hidden="true">${CVR[o.type] || CVR.Report}</svg>`}<div class="bd"><span class="ty">${esc(o.type)}</span><h3>${st ? `<span class="todo">${esc(o.title)}</span>` : esc(o.title)}</h3><p>${esc(o.about)}</p>${files(o) || o.ask ? `<div class="row">${files(o) || `<button data-askd="${esc(`${o.type}: ${o.title}`)}">${ic('Mail')}Ask for a copy</button>`}</div>` : ''}</div></article>`;
};
export const edCard = o =>
  `<button aria-pressed="false" aria-label="${esc([o.title, o.at, o.year, o.res, o.about].filter(Boolean).join('. '))}"><span class="f">${o.state ? PL(o) : ''}<span class="ar"><i></i><svg viewBox="0 0 48 48" aria-hidden="true">${IC2[o.icon] || IC2.Awards}</svg></span><b>${esc(o.title)}</b><small>${esc(o.at)}</small><small>${esc(o.year)}</small>${o.res ? `<span class="res">${esc(o.res)}</span>` : ''}${o.tmp ? TMP : ''}</span><span class="f"><b>${esc(o.title)}</b><span>${esc(o.about)}</span></span></button>`;
export const barRow = (L, u) => {
  const m = Math.max(...L.map(x => x[1]));
  return `<div class="bars">${L.map(([t, v]) => `<p><span>${esc(t)}</span><i style="width:${(v / m) * 100}%"></i><b>${v} ${u}</b></p>`).join('')}</div>`;
};
export const lcCard = o =>
  `<article class="lcc tilt"><div class="tp"><em class="pil ${o.level === 'Medium' ? 'n' : o.level === 'Hard' ? 'hd' : ''}">${esc(o.level)}</em>${o.topic ? `<span>${esc(o.topic)}</span>` : ''}</div><h3>${/TODO/.test(o.title) ? `<span class="todo">${esc(o.title)}</span>` : esc(o.title)}</h3>${o.about ? `<p>${esc(o.about)}</p>` : ''}${o.time || o.space ? `<div class="tp">${o.time ? `<span>Time ${esc(o.time)}</span>` : ''}${o.space ? `<span>Memory ${esc(o.space)}</span>` : ''}</div>` : ''}${lnk3(
    o,
    [
      ['link', 'leetcode', 'Problem'],
      ['git', 'github', 'My code'],
      ['vid', 'youtube', 'Video'],
    ],
  )}</article>`;
const VH = { Algorithms: '#5b50d6', English: '#1f7fb8', Projects: '#a0419c' };
export const yid = u =>
  (u || '').match(
    /^https:\/\/(?:(?:www\.|m\.)?youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/,
  )?.[1] || '';
export const vCard = v =>
  `<a class="vd" href="${yid(v.link) ? 'https://www.youtube.com/watch?v=' + yid(v.link) : '#teach'}"><span class="cv" style="--h:${VH[v.topic] || '#5b50d6'}"><b>${esc(v.topic || 'Lessons')}</b><em>${esc(v.len)}</em></span><span>${esc(v.title)}<br><small>Watch on YouTube</small></span></a>`;
export const mins = v => {
  const p = (v.len || '').split(':').map(Number);
  return p.some(isNaN) || !v.len ? 0 : p.reduce((a, b) => a * 60 + b, 0) / 60;
};
