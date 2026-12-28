// The big name on the first screen, and the typed words.
import { $, esc, lines, still, wait } from './core';

// Name: letters fly in, wave in 3D, lift near the mouse. Click plays it again
export function drawName(n) {
  if (drawName.n === n) return;
  drawName.n = n;
  $('nm2').textContent = n;
  $('cpy').textContent = `© ${new Date().getFullYear()} ${n}`;
  $('nmh').setAttribute('aria-label', n);
  const cut = w =>
      window.Intl?.Segmenter ? [...new Intl.Segmenter().segment(w)].map(x => x.segment) : [...w],
    tot = Math.max(1, cut(n.replace(/\s/g, '')).length - 1);
  let i = 0;
  $('nm').innerHTML = n
    .trim()
    .split(/\s+/)
    .map(
      w =>
        `<span class="wd2">${cut(w)
          .map(
            c =>
              `<span class="hv"><span class="lt" style="--i:${i};--p:${Math.round((i++ / tot) * 100)}">${esc(c)}</span></span>`,
          )
          .join('')}</span>`,
    )
    .join(' ');
  nameIn();
}
const nameW = () => {
  const w = Math.max(0, ...[...$('nm').querySelectorAll('.wd2')].map(e => e.offsetLeft + e.offsetWidth));
  if (w) {
    $('nm').style.setProperty('--w', w + 'px');
  } else {
    $('nm').style.removeProperty('--w');
  }
  return w;
};
addEventListener('resize', nameW);
document.fonts?.ready.then(nameW);
export function nameIn() {
  nameW();
  if (still) return;
  const E = 'cubic-bezier(.15,.9,.25,1)';
  $('nm')
    .querySelectorAll('.hv')
    .forEach((e, i) => {
      const a = i * 2.4,
        r = 260 + (i % 4) * 70;
      e.animate(
        [
          {
            transform: `translate3d(${Math.cos(a) * r}px,${Math.sin(a) * r * 0.6}px,420px) rotateX(${i % 2 ? 200 : -200}deg) rotateY(160deg)`,
            opacity: 0,
            filter: 'blur(14px)',
          },
          { opacity: 1, filter: 'blur(0)', offset: 0.7 },
          { transform: 'none', opacity: 1 },
        ],
        { duration: 1100, delay: i * 45, easing: E, fill: 'backwards' },
      );
    });
  const w = nameW(),
    h2 = $('nm').offsetHeight;
  for (let i = 0; i < 18; i++) {
    const d = document.createElement('i');
    d.className = 'sp';
    $('nm').append(d);
    const x = (w * (i + 0.5)) / 18,
      y = h2 * (0.35 + (i % 3) * 0.2),
      q = i * 2.1;
    d.animate(
      [
        { transform: `translate(${x}px,${y}px) scale(0)`, opacity: 0 },
        { transform: `translate(${x}px,${y}px) scale(1)`, opacity: 1, offset: 0.15 },
        { transform: `translate(${x + Math.cos(q) * 90}px,${y + Math.sin(q) * 80}px) scale(0)`, opacity: 0 },
      ],
      { duration: 1100, delay: 700 + i * 40, easing: 'ease-out', fill: 'both' },
    ).onfinish = () => d.remove();
  }
}
$('nm').onclick = nameIn;
if (!still) {
  $('nm').onpointermove = e => {
    if (e.pointerType === 'touch') return;
    $('nm')
      .querySelectorAll('.hv')
      .forEach(l => {
        const x = l.offsetLeft + l.offsetWidth / 2,
          y = l.offsetTop + l.offsetHeight / 2,
          b = $('nm').getBoundingClientRect(),
          k = Math.max(0, 1 - Math.hypot(e.clientX - b.left - x, e.clientY - b.top - y) / 110);
        l.style.transform = k ? `translateY(${-16 * k}px) scale(${1 + 0.2 * k})` : '';
      });
  };
  $('nm').onpointerleave = () =>
    $('nm')
      .querySelectorAll('.hv')
      .forEach(l => (l.style.transform = ''));
}
export const startTyping = async () => {
  for (let i = 0; ; i++) {
    const a = lines(),
      w = a[i % a.length];
    if (still) {
      $('typ').textContent = w;
      return;
    }
    for (let n = 1; n <= w.length; n++) {
      $('typ').textContent = w.slice(0, n);
      await wait(60);
    }
    await wait(2000);
    for (let n = w.length; n > 0; n--) {
      $('typ').textContent = w.slice(0, n) || '\u00a0';
      await wait(24);
    }
  }
};
