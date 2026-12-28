// The contact form.
import { api } from './api';
import { $, S, esc } from './core';

// Contact form: the same fields as the first site
export let pu = 'General';
export function drawForm() {
  const L = S.bot.purposes
    .split('\n')
    .map(x => x.trim())
    .filter(Boolean);
  if (!L.includes(pu)) pu = L.at(-1) || '';
  $('pus').innerHTML = L.map(
    x => `<button type="button" data-pu="${esc(x)}" aria-pressed="${x === pu}">${esc(x)}</button>`,
  ).join('');
}
$('pus').onclick = e => {
  const b = e.target.closest('button');
  if (b) {
    pu = b.dataset.pu;
    drawForm();
    $('pus').querySelector('[aria-pressed=true]').focus();
  }
};
$('cf').onsubmit = async e => {
  e.preventDefault();
  const n = $('m-n').value.trim(),
    m = $('m-e').value.trim(),
    t = $('m-t').value.trim(),
    bad = !n
      ? 'Please add your name.'
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)
        ? 'Please check the email address.'
        : t.length < 5
          ? 'Please write a short message.'
          : '';
  $('cfe').textContent = bad;
  $('cfe').className = 'err';
  if (bad) return;
  if ($('cfb').disabled) return;
  $('cfb').disabled = true;
  $('cfe').className = 'mut';
  $('cfe').textContent = 'Sending...';
  try {
    await api.contact({ name: n, email: m, purpose: pu, message: t, website: $('m-w').value });
    $('cf').reset();
    $('cfe').className = 'okm';
    $('cfe').textContent = 'Thank you. Your message has reached me, and I will reply by email.';
  } catch (x) {
    $('cfe').className = 'err';
    $('cfe').textContent = x.message;
  } finally {
    $('cfb').disabled = false;
  }
  $('cfb').animate?.([{ transform: 'none' }, { transform: 'scale(1.05)' }, { transform: 'none' }], 500);
};
export const set_pu = v => {
  pu = v;
};
