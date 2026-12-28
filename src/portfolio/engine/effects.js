// Page change effects, scroll entrances, and parts added by the owner.
import { hub } from './hub';
import { $, S, esc, okImg, safe, shown, still, wait } from './core';
import { ICO, site } from './icons';
import { lb, secName } from './cards';

// Page change: every part has its own cover, then its own way in
export const FXM = {
  research: ['Circle', 'Search'],
  work: ['Swing', 'Link'],
  papers: ['Falling papers', 'Chart'],
  docs: ['Page turn', 'Flag'],
  founder: ['Rocket wipe', 'Bulb'],
  studies: ['Envelope', 'Globe'],
  base: ['Card flips', 'Data'],
  dsa: ['Sorting bars', 'Chart'],
  projects: ['3D doors', 'Server'],
  teach: ['Play button', 'Mic'],
  skills: ['Tiles', 'Key'],
  moments: ['Camera shutter', 'People'],
  about: ['Blinds', 'People'],
  path: ['Road', 'Flag'],
  scores: ['Confetti', 'Check'],
  contact: ['Curtain', 'Chat'],
};
const cols = (n, f) =>
    Array.from({ length: n }, (_, i) => ({
      css: `left:${(i * 100) / n}%;width:${100 / n + 0.2}%;top:0;height:100%`,
      ...f(i, n),
    })),
  rows = (n, f) =>
    Array.from({ length: n }, (_, i) => ({
      css: `top:${(i * 100) / n}%;height:${100 / n + 0.3}%;left:0;width:100%`,
      ...f(i, n),
    }));
const cells = f => {
    const X = innerWidth < 700 ? 5 : 9,
      Y = innerWidth < 700 ? 8 : 5;
    return Array.from({ length: X * Y }, (_, i) => {
      const x = i % X,
        y = (i / X) | 0;
      return {
        css: `left:${(x * 100) / X}%;top:${(y * 100) / Y}%;width:${100 / X + 0.2}%;height:${100 / Y + 0.3}%`,
        ...f(x, y, X, Y, i),
      };
    });
  },
  full = 'inset:0;',
  T3 = t => ({ transform: t }),
  CP = c => ({ clipPath: c });
export const FX = {
  Circle: () => [
    {
      css: full,
      a: CP(`circle(0% at ${fxAt[0]}px ${fxAt[1]}px)`),
      m: CP(`circle(150vmax at ${fxAt[0]}px ${fxAt[1]}px)`),
      m2: CP('circle(150vmax at 50% 60%)'),
      b: CP('circle(0% at 50% 60%)'),
    },
  ],
  Swing: () =>
    [0, 1].map(i => ({
      css: 'left:-30vmax;bottom:-30vmax;width:220vmax;height:220vmax;transform-origin:0 100%',
      a: T3('rotate(95deg)'),
      b: T3('rotate(-95deg)'),
      d: i * 110,
    })),
  'Falling papers': () =>
    [-11, 8, -5, 0].map((r, i) => ({
      css: 'left:-15%;top:-15%;width:130%;height:130%;border:2px solid #ffffff30',
      a: T3(`translateY(-125%) rotate(${r * 2}deg)`),
      m: T3(`rotate(${r}deg)`),
      b: T3(`translateY(125%) rotate(${-r * 2}deg)`),
      d: i * 80,
    })),
  'Page turn': () =>
    [0, 1].map(i => ({
      css: full + 'transform-origin:0 50%',
      a: T3('perspective(1800px) rotateY(-100deg)'),
      m: T3('perspective(1800px) rotateY(0deg)'),
      b: T3('perspective(1800px) rotateY(-100deg)'),
      d: i * 120,
    })),
  'Rocket wipe': () =>
    [0, 1, 2].map(i => ({
      css: 'left:-40%;top:0;width:180%;height:100%',
      a: T3('translateX(-125%) skewX(-24deg)'),
      m: T3('skewX(-24deg)'),
      b: T3('translateX(125%) skewX(-24deg)'),
      d: i * 90,
    })),
  Envelope: () =>
    [
      ['0 0,100% 0,100% 42%,50% 62%,0 42%', '0,-105%'],
      ['0 41%,50% 61%,100% 41%,100% 100%,0 100%', '0,105%'],
    ].map(([p, t], i) => ({
      css: full + `clip-path:polygon(${p})`,
      a: T3(`translate(${t})`),
      b: T3(`translate(${t})`),
      d: i * 60,
    })),
  'Card flips': () =>
    cells((x, y, X, Y) => ({
      a: T3('perspective(700px) rotateY(95deg)'),
      m: T3('perspective(700px) rotateY(0deg)'),
      b: T3('perspective(700px) rotateY(-95deg)'),
      d: Math.hypot(x - (X - 1) / 2, y - (Y - 1) / 2) * 55,
    })),
  'Sorting bars': () =>
    cols(innerWidth < 700 ? 8 : 16, (i, n) => ({
      a: T3('translateY(102%)'),
      b: T3('translateY(-102%)'),
      d: ((i * 7) % n) * 22,
    })),
  '3D doors': () =>
    [0, 1].map(i => ({
      css: `${i ? 'right' : 'left'}:0;top:0;width:50.2%;height:100%;transform-origin:${i ? '100%' : '0'} 50%`,
      a: T3(`perspective(1500px) rotateY(${i ? -105 : 105}deg)`),
      m: T3('perspective(1500px) rotateY(0deg)'),
      b: T3(`perspective(1500px) rotateY(${i ? -105 : 105}deg)`),
    })),
  'Play button': () =>
    [0, 1].map(i => ({
      css: 'left:50%;top:50%;width:240vmax;height:240vmax;margin:-120vmax;border-radius:50%',
      a: T3('scale(0)'),
      m: T3('scale(1)'),
      b: { transform: 'scale(1.3)', opacity: 0 },
      d: i * 120,
    })),
  Tiles: () =>
    cells((x, y) => ({
      a: T3('scale(0) rotate(120deg)'),
      m: T3('scale(1.02) rotate(0deg)'),
      b: T3('scale(0) rotate(-120deg)'),
      d: (x + y) * 32,
    })),
  'Camera shutter': () => [
    {
      css: 'left:50%;top:50%;width:0;height:0;border-radius:50%;background:none;box-shadow:0 0 0 160vmax var(--ca)',
      a: { width: '170vmax', height: '170vmax', margin: '-85vmax' },
      m: { width: '0vmax', height: '0vmax', margin: '0vmax' },
      b: { width: '170vmax', height: '170vmax', margin: '-85vmax' },
    },
  ],
  Blinds: () =>
    rows(9, i => ({
      a: T3('perspective(600px) rotateX(-95deg)'),
      m: T3('perspective(600px) rotateX(0deg)'),
      b: T3('perspective(600px) rotateX(95deg)'),
      d: i * 38,
    })),
  Road: () =>
    rows(6, i => ({
      a: T3(`translateX(${i % 2 ? 102 : -102}%)`),
      b: T3(`translateX(${i % 2 ? -102 : 102}%)`),
      d: i * 45,
    })),
  Confetti: () =>
    cells((x, y, X, Y, i) => ({
      c: ['#a02179', '#4b3fd0', '#1f7fb8', '#c98a1a', '#2f8f63'][(i * 7) % 5],
      a: T3(`translateY(-${60 + ((i * 13) % 60)}vh) rotate(${(i * 47) % 360}deg) scale(.3)`),
      m: T3('scale(1.02)'),
      b: T3(`translateY(${70 + ((i * 17) % 50)}vh) rotate(${(-i * 31) % 360}deg) scale(.3)`),
      d: (i * 29) % 260,
    })),
  Curtain: () =>
    cols(8, (i, n) => {
      const L = i < n / 2,
        k = L ? i : n - 1 - i;
      return {
        a: T3(`translateX(${L ? -(i + 1) * 102 : (n - i) * 102}%)`),
        b: T3(`translateX(${L ? -(i + 1) * 102 : (n - i) * 102}%)`),
        d: k * 40,
      };
    }),
};
let fxAt = [innerWidth / 2, 60],
  fxOn = false;
addEventListener('pointerdown', e => (fxAt = [e.clientX, e.clientY]));
export const fxOf = id => S.sec[id]?.fx || FXM[id]?.[0] || 'Circle';
export async function cover(name, title, icon, pink, mid) {
  if (still || !S.fxOn || !FX[name]) return mid();
  if (fxOn) return;
  fxOn = true;
  const L = $('fx0'),
    P0 = FX[name](),
    [A0, B0] = pink ? ['#7a1a63', '#3a0b3c'] : ['#4236ad', '#171238'];
  L.style.setProperty('--ca', A0);
  L.innerHTML =
    P0.map(
      (p, i) =>
        `<i style="${p.css};${/background/.test(p.css) ? '' : `background:${p.c || `linear-gradient(150deg,${i % 2 ? B0 : A0},${i % 2 ? A0 : B0})`}`}"></i>`,
    ).join('') +
    `<b><svg viewBox="0 0 44 44" aria-hidden="true">${ICO[icon] || ICO.Bulb}</svg><span>${esc(title)}</span></b>`;
  L.hidden = false;
  const E = [...L.querySelectorAll('i')],
    tag = L.querySelector('b'),
    M0 = T3('none'),
    run = (e, k, o) => e.animate(k, { fill: 'both', ...o }).finished.catch(() => {});
  try {
    tag.animate(
      [
        { opacity: 0, transform: 'scale(.6) translateY(30px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 300, delay: 180, fill: 'both', easing: 'cubic-bezier(.2,.9,.3,1.3)' },
    );
    await Promise.all(
      E.map((e, i) =>
        run(e, [P0[i].a, P0[i].m || M0], {
          duration: 400,
          delay: (P0[i].d || 0) * 0.8,
          easing: 'cubic-bezier(.6,0,.2,1)',
        }),
      ),
    );
    mid();
    await wait(220);
    tag.animate(
      [
        { opacity: 1, transform: 'none' },
        { opacity: 0, transform: 'scale(1.35)' },
      ],
      { duration: 260, fill: 'both' },
    );
    await Promise.all(
      E.map((e, i) =>
        run(e, [P0[i].m2 || P0[i].m || M0, P0[i].b], {
          duration: 440,
          delay: (P0[i].d || 0) * 0.8,
          easing: 'cubic-bezier(.6,0,.3,1)',
        }),
      ),
    );
  } finally {
    L.hidden = true;
    L.innerHTML = '';
    fxOn = false;
  }
}
function pageGo(id, quick) {
  const e = $(id);
  if (!e) return;
  const jump = () => {
    quiet = performance.now() + 900;
    e.scrollIntoView({ behavior: 'instant', block: 'start' });
  };
  if (quick) return jump();
  cover(fxOf(id), secName(id), FXM[id]?.[1], S.sec[id]?.c === 'pink', jump);
}
document.addEventListener('click', e => {
  const x = e.target.closest?.('a[href^="#"]');
  if (!x || e.ctrlKey || e.metaKey) return;
  const id = x.getAttribute('href').slice(1);
  if (!id || !$(id)) return;
  e.preventDefault();
  if (id === 'home')
    cover('Swing', x.textContent, 'Globe', false, () => {
      quiet = performance.now() + 900;
      scrollTo({ top: 0, behavior: 'instant' });
    });
  else if ($(id).tagName === 'SECTION') pageGo(id);
  else if ($(id).dataset.ownt)
    cover(
      Object.keys(FX)[$(id).dataset.ownt % 16],
      x.textContent,
      'Bulb',
      $(id).closest('section').classList.contains('pk'),
      () => {
        quiet = performance.now() + 900;
        $(id).closest('section').scrollIntoView({ behavior: 'instant' });
      },
    );
});

// Scrolling into a part: a different entrance for each one
let quiet = 0;
const pv = 'perspective(1600px) ',
  SF = {
    research: 'scale(.86)',
    work: 'translateX(140px) rotate(3deg)',
    papers: pv + 'rotateX(32deg)',
    docs: pv + 'rotateY(-28deg)',
    founder: 'translateY(170px) scale(.92)',
    studies: 'translateX(-150px) skewX(8deg)',
    base: pv + 'rotateY(28deg)',
    dsa: 'scaleY(.55)',
    projects: 'translateX(180px)',
    teach: 'scale(1.14)',
    skills: pv + 'rotate3d(1,1,0,24deg)',
    moments: pv + 'rotateX(-30deg)',
    about: 'translateX(-180px)',
    path: 'translateY(120px) skewY(4deg)',
    scores: 'scale(.68)',
    contact: pv + 'translateY(140px) rotateX(18deg)',
  },
  SV = Object.values(SF);
const sio = new IntersectionObserver(
  es =>
    es.forEach(x => {
      const e = x.target,
        was = e._in;
      e._in = x.isIntersecting;
      if (!x.isIntersecting || was || still || !S.fxOn || performance.now() < quiet) return;
      const r = e.getBoundingClientRect(),
        y = Math.max(0, Math.min(r.height, innerHeight * 0.6 - r.top));
      e.style.transformOrigin = `50% ${y}px`;
      e.animate(
        [
          { transform: SF[e.id] || SV[(e.dataset.k || 0) % 16], opacity: 0.15 },
          { transform: 'none', opacity: 1 },
        ],
        { duration: 850, easing: 'cubic-bezier(.16,.9,.25,1)' },
      );
    }),
  { rootMargin: '-10% 0px -10% 0px' },
);

// Parts that Rifat adds himself
export function drawOwn() {
  const L = shown('own');
  $('own').innerHTML = L.map((o, k) => {
    const u = okImg(o.img) ? o.img : '',
      it = (o.items || '')
        .split('\n')
        .map(x => x.trim())
        .filter(Boolean)
        .map(x => {
          const c = x.indexOf(':');
          return c < 1 || /^https?:/.test(x) ? [x, ''] : [x.slice(0, c), x.slice(c + 1).trim()];
        });
    return `<section class="w ${o.look === 'Maroon pink' ? 'pk' : ''}" data-k="${k + 3}"><h2 id="own-${o.id}" data-ownt="${o.id}">${esc(o.title)}</h2>${o.about ? `<p class="lead">${esc(o.about)}</p>` : ''}${u ? `<img class="owi" src="${u}" alt="${esc(o.title)}">` : ''}${it.length ? `<div class="owg">${it.map(([a, b]) => `<article class="tilt"><h3>${esc(a)}</h3>${b ? `<p>${esc(b)}</p>` : ''}</article>`).join('')}</div>` : ''}${safe(o.link) ? `<div class="row" style="margin-top:18px">${lb(o.link, site(o.link), 'Open it')}</div>` : ''}</section>`;
  }).join('');
  const n = document.querySelector('header nav');
  n.querySelectorAll('[data-own]').forEach(x => x.remove());
  L.filter(o => o.menu).forEach(o => {
    const x = document.createElement('a');
    x.href = '#own-' + o.id;
    x.dataset.own = 1;
    x.textContent = o.title;
    n.insertBefore(x, n.lastElementChild);
  });
  document.querySelectorAll('#site section').forEach(e => {
    if (!e._s) {
      e._s = 1;
      sio.observe(e);
    }
  });
}

// Other files reach these through the hub, because they load earlier
Object.assign(hub, { pageGo });
