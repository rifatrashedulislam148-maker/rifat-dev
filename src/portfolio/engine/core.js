// Shared state, small helpers. S is the whole content of the site.
import DEFAULTS from '../content/defaults.json';

export const $ = i => document.getElementById(i),
  esc = s =>
    String(s ?? '').replace(
      /[&<>"']/g,
      c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
export const safe = u => (/^https?:\/\//i.test(u || '') ? u : ''),
  still = matchMedia('(prefers-reduced-motion:reduce)').matches;
export const okImg = u => /^\/(api\/media\/[\w-]+|portfolio\/[\w.-]+)$/.test(u || '');
export const blank = o => (o.loff?.length ? { ...o, ...Object.fromEntries(o.loff.map(k => [k, ''])) } : o),
  shown = k => S.c[k].filter(o => !o.off).map(blank),
  LK = () => blank(S.link);
export let allP = false,
  S = structuredClone(DEFAULTS),
  tab = 'All',
  pic = '',
  page = 'dash',
  eid = 0;

// Tools: cube and ring. [name, logo code, colour, where it was used]
// The six sides of the tool cube
export const T0 = [
  ['Frontend and 3D'],
  ['Backend and data'],
  ['Languages'],
  ['Editors'],
  ['Tools'],
  ['AI tools'],
];

// Typed words
export const wait = ms => new Promise(r => setTimeout(r, ms)),
  lines = () => {
    const a = S.prof.lines
      .split('\n')
      .map(x => x.trim())
      .filter(Boolean);
    return a.length ? a : ['\u00a0'];
  };
export const set_allP = v => {
  allP = v;
};
export const set_S = v => {
  S = v;
};
export const set_tab = v => {
  tab = v;
};
export const set_pic = v => {
  pic = v;
};
export const set_page = v => {
  page = v;
};
export const set_eid = v => {
  eid = v;
};
