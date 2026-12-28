// BellaRossa: flip cards and the world map. Education cards and the turning portrait.
import { hub } from './hub';
import { $, S, esc, okImg, shown, still } from './core';
import { ICO, PIC } from './icons';
import { drawForm, set_pu } from './contact';

$('dc').onclick = e => {
  const b = e.target.closest('[data-askd]');
  if (!b) return;
  const L = S.bot.purposes.split('\n').map(x => x.trim());
  set_pu(L.includes('Research') ? 'Research' : L[0]);
  drawForm();
  $('m-t').value = `Hello Rifat, could you share this with me? ${b.dataset.askd}`;
  $('cf').scrollIntoView({ block: 'center' });
  $('m-n').focus({ preventScroll: true });
};
const flip = e => {
  const b = e.target.closest('button');
  if (b) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
};
$('md').onclick = flip;
export function drawJr() {
  const L = shown('jr');
  $('md').style.setProperty('--n', Math.min(6, Math.max(3, L.length)));
  $('md').innerHTML = L.map(
    o =>
      `<button aria-pressed="false" aria-label="${esc(o.title)}. ${esc(o.about)}"><span><svg viewBox="0 0 44 44" aria-hidden="true" style="width:46px">${ICO[o.icon] || ICO.Bulb}</svg><b style="font-weight:600;font-size:19px">${esc(o.title)}</b></span><span>${esc(o.about)}<small style="font-size:14px">Turn back</small></span></button>`,
  ).join('');
  MP = null;
}

// World map: dots once, then the routes, the plane and the glow on top
export let MP = null,
  jn = -1;
const mx3 = (lo, la, W, H) => [((lo + 180) / 360) * W, ((78 - la) / 128) * H];
export function drawMap(t) {
  const c = $('jm'),
    W = (c.clientWidth * Math.min(2, devicePixelRatio || 1)) | 0,
    H = (c.clientHeight * Math.min(2, devicePixelRatio || 1)) | 0;
  if (!W) return;
  const x = c.getContext('2d'),
    L = shown('dest').filter(o => isFinite(o.lat) && isFinite(o.lon) && o.lat !== '' && o.lon !== ''),
    k = W / 1000;
  if (!MP || MP.width !== W || MP.height !== H) {
    c.width = W;
    c.height = H;
    MP = document.createElement('canvas');
    MP.width = W;
    MP.height = H;
    const m = MP.getContext('2d'),
      st = getComputedStyle(c);
    MP.a = st.getPropertyValue('--vio').trim();
    MP.b = st.getPropertyValue('--blue').trim();
    m.fillStyle = MP.a;
    m.globalAlpha = 0.5;
    const r = Math.max(1, (W / 180) * 0.3);
    for (let q = 0; q < 71; q++)
      for (let v = 0; v < 180; v++)
        if ((parseInt(hub.LAND[q * 45 + (v >> 2)], 16) >> (3 - (v % 4))) & 1) {
          const p = mx3(v * 2 - 180, 82 - q * 2, W, H);
          m.beginPath();
          m.arc(p[0], p[1], r, 0, 7);
          m.fill();
        }
  }
  x.clearRect(0, 0, W, H);
  x.drawImage(MP, 0, 0);
  if (!L.length) {
    $('jl').textContent = '';
    return;
  }
  const T0m = 3600,
    n = still ? 0 : Math.floor(t / T0m) % L.length,
    u = still ? 1 : Math.min(1, (t % T0m) / 2500),
    e = u < 0.5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2,
    A = mx3(90.4, 23.8, W, H);
  if (jn !== n || $('jl').textContent === '') {
    jn = n;
    $('jl').textContent = 'Dhaka to ' + L[n].title;
    const b = $('md').children;
    [...b].forEach((z, i) => z.classList.toggle('lit', i === n % b.length));
  }
  const Q = (B2, s2) => {
    const M = [(A[0] + B2[0]) / 2, Math.min(A[1], B2[1]) - Math.abs(B2[0] - A[0]) * 0.22 - 20 * k];
    return [0, 1].map(i => (1 - s2) ** 2 * A[i] + 2 * s2 * (1 - s2) * M[i] + s2 * s2 * B2[i]);
  };
  L.forEach((o, i) => {
    const Z = mx3(+o.lon, +o.lat, W, H),
      on = i === n;
    x.globalAlpha = on ? 1 : 0.35;
    x.strokeStyle = on ? MP.b : MP.a;
    x.lineWidth = (on ? 3 : 1.4) * Math.max(k, 0.8);
    x.beginPath();
    const to = on ? e : 1;
    for (let q = 0; q <= 40; q++) {
      const p = Q(Z, (q / 40) * to);
      if (q) {
        x.lineTo(...p);
      } else {
        x.moveTo(...p);
      }
    }
    x.stroke();
    x.fillStyle = on && u === 1 ? '#fff' : MP.a;
    x.beginPath();
    x.arc(Z[0], Z[1], (on ? 6 : 4) * Math.max(k, 0.8), 0, 7);
    x.fill();
    if (on) {
      if (u === 1 && !still) {
        const w = ((t % T0m) - 2500) / 1100;
        x.globalAlpha = Math.max(0, 1 - w);
        x.beginPath();
        x.arc(Z[0], Z[1], (6 + 34 * w) * k, 0, 7);
        x.strokeStyle = '#fff';
        x.stroke();
      }
      const p = Q(Z, e),
        p2 = Q(Z, Math.max(0, e - 0.02));
      x.globalAlpha = 1;
      x.save();
      x.translate(...p);
      x.rotate(Math.atan2(p[1] - p2[1], p[0] - p2[0]));
      const f = 1.15 * Math.max(k, 1);
      x.scale(f, f);
      x.fillStyle = '#fff';
      x.shadowColor = MP.b;
      x.shadowBlur = 16;
      x.beginPath();
      for (const [a2, b2] of [
        [14, 0],
        [4, 3],
        [-3, 13],
        [-7, 13],
        [-3, 3],
        [-10, 2],
        [-13, 6],
        [-15, 6],
        [-13, 0],
        [-15, -6],
        [-13, -6],
        [-10, -2],
        [-3, -3],
        [-7, -13],
        [-3, -13],
        [4, -3],
      ])
        x.lineTo(a2, b2);
      x.fill();
      x.restore();
    }
  });
  x.globalAlpha = 1;
  x.fillStyle = '#fff';
  x.beginPath();
  x.arc(...A, 6 * Math.max(k, 0.8), 0, 7);
  x.fill();
}
$('lists').onclick = flip;
let li2 = 0;
if (!still)
  setInterval(() => {
    const L = $('lists').querySelectorAll('.ed button');
    L.forEach((e, i) => e.classList.toggle('lit', i === li2 % L.length));
    li2++;
  }, 1700);
let ph = 0;
const pho = () => {
  const c = $('abp').children,
    n = c.length;
  if (n < 2) return;
  [...c].forEach(e => e.classList.remove('was'));
  c[ph % n].classList.replace('on', 'was');
  ph = (ph + 1) % n;
  c[ph].classList.add('on');
};
let phT = still ? 0 : setInterval(() => hub.see.get('about') && pho(), 4200);
$('abp').onclick = () => {
  clearInterval(phT);
  pho();
};
export function drawPho() {
  const L = shown('pho')
    .map(o => [PIC[o.img] || (okImg(o.img) ? o.img : ''), o.title])
    .filter(x => x[0]);
  ph = 0;
  $('abp').hidden = !L.length;
  $('abp').innerHTML = L.map(
    (x, i) => `<img src="${x[0]}" alt="Rifat, ${esc(x[1])}" class="${i ? '' : 'on'}">`,
  ).join('');
}
export const set_MP = v => {
  MP = v;
};

// Other files reach these through the hub, because they load earlier
Object.assign(hub, { set_MP });
