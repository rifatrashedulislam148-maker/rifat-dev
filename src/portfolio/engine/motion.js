// Cards tilt to the mouse and come in when seen.
import { hub } from './hub';
import { still } from './core';

// Cards tilt to the mouse and come in with their own effect
document.addEventListener('pointermove', e => {
  const c = e.pointerType !== 'touch' && !still && e.target.closest?.('.tilt');
  if (!c) return;
  const r = c.getBoundingClientRect(),
    x = (e.clientX - r.left) / r.width,
    y = (e.clientY - r.top) / r.height;
  c.style.setProperty('--b', (x - 0.5) * 7 + 'deg');
  c.style.setProperty('--a', (0.5 - y) * 7 + 'deg');
  c.style.setProperty('--x', x * 100 + '%');
  c.style.setProperty('--y', y * 100 + '%');
});
document.addEventListener('pointerout', e => {
  const c = e.target.closest?.('.tilt');
  if (c && !c.contains(e.relatedTarget)) {
    c.style.setProperty('--a', '0deg');
    c.style.setProperty('--b', '0deg');
  }
});
const P3 = 'perspective(1200px) ',
  IN = {
    '.ra article': [P3 + 'rotateY(-60deg)', P3 + 'rotateX(60deg)', P3 + 'rotateY(60deg)'],
    '.int>div': ['translateY(50px)'],
    '.paper': [P3 + 'rotateX(-50deg) translateY(40px)'],
    '.ac article': ['scale(.5) translateY(60px)', P3 + 'rotateY(70deg)'],
    '.vd': [P3 + 'rotateY(-60deg) translateX(-60px)'],
    '.hd2': ['translateX(120px)'],
    '.fr': ['rotate(-25deg) scale(.5)'],
    '.abl div': ['translateX(80px)'],
    '.lab': [P3 + 'rotateX(25deg) translateY(60px)'],
    '.skl article': ['translateY(70px)', 'scale(.8)'],
    '.lcc': [P3 + 'rotateY(50deg)', 'translateY(60px)', P3 + 'rotateY(-50deg)'],
    '.pat article': ['translateX(-40px)'],
    '.st5 li': ['translateY(-50px) scale(.5)'],
    '.stu article': [P3 + 'rotateY(60deg)', P3 + 'rotateX(-50deg)', P3 + 'rotateY(-60deg)'],
    '.proj': [P3 + 'rotateY(50deg)', P3 + 'rotateY(-50deg)'],
    '.tl li': ['translateX(-40px)'],
    '.jm': ['scale(.85)'],
    '.fu article': ['translateY(70px)'],
    '.dc article': [
      P3 + 'rotateY(-55deg) translateX(-60px)',
      P3 + 'rotateX(-55deg)',
      P3 + 'rotateY(55deg) translateX(60px)',
    ],
    '.fd': [P3 + 'rotateX(28deg) translateY(80px)'],
    '#md button': [P3 + 'rotateY(-80deg)'],
    '.ed button': [P3 + 'rotateY(-70deg) translateY(50px)', P3 + 'rotateX(60deg) translateY(50px)'],
    '.wait>div': ['scale(.6)'],
    '.fl li': ['translateY(-40px)'],
    '.gr2 figure': [P3 + 'rotateX(30deg) translateY(50px)'],
    '.yr li': ['translateY(60px)'],
    '.bars p': ['translateX(-60px)'],
    '.stage,.ring': ['scale(.4) rotate(-40deg)', 'scale(.4) rotate(40deg)'],
    '.drm': ['scale(.7)'],
    '#site h2': ['translateY(60%) rotate(3deg)'],
  };
const io = new IntersectionObserver(
  es =>
    es.forEach(x => {
      if (!x.isIntersecting) return;
      io.unobserve(x.target);
      x.target.animate([{ transform: x.target._f, opacity: 0 }, { opacity: 1 }], {
        duration: 800,
        delay: x.target._d,
        easing: 'cubic-bezier(.2,.8,.2,1)',
        fill: 'backwards',
      });
    }),
  { threshold: 0.08 },
);
export function watch() {
  if (still) return;
  for (const [q, f] of Object.entries(IN))
    document.querySelectorAll(q).forEach((e, i) => {
      if (e._f || e.closest('#admin')) return;
      e._f = f[i % f.length];
      e._d = (i % 3) * 110;
      io.observe(e);
    });
}

// Other files reach these through the hub, because they load earlier
Object.assign(hub, { watch });
