// The small "now" card on the first screen.
import { $, S, esc } from './core';
import { FACE2 } from './art';

export const ago = t => {
  const m = Math.max(0, Math.round((Date.now() - t) / 6e4));
  return m < 2
    ? 'just now'
    : m < 60
      ? m + ' minutes ago'
      : m < 1440
        ? `${Math.floor(m / 60)} hour${m < 120 ? '' : 's'} ago`
        : m < 2880
          ? 'yesterday'
          : Math.floor(m / 1440) + ' days ago';
};
export const nowOn = () => S.now.on && S.now.doing && Date.now() - S.now.at < (+S.now.days || 365) * 864e5;
export function drawNow() {
  const n = S.now;
  $('now').hidden = !nowOn();
  if (!nowOn()) return;
  $('now').innerHTML =
    `<span class="md"><svg viewBox="0 0 48 48" aria-hidden="true">${FACE2[n.mood] || FACE2.Happy}</svg></span><div><span class="lv ${n.free === 'Busy' ? 'busy' : n.free === 'Away' ? 'off' : ''}">${esc(n.free)}</span><b>${esc(n.doing)}</b><small>Mood: ${esc(n.mood.toLowerCase())}. Updated ${ago(n.at)}</small></div>${
      n.more.trim()
        ? `<ul>${n.more
            .split('\n')
            .filter(x => x.trim())
            .slice(0, 4)
            .map(x => `<li>${esc(x)}</li>`)
            .join('')}</ul>`
        : ''
    }`;
}
setInterval(() => {
  if (!$('site').hidden) drawNow();
}, 6e4);
