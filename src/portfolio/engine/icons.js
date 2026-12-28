// Logos and small line icons.
import ICONS from './icons.json';
import { esc } from './core';

export const ICO = {
  Server: '<path d="M7 8h30v12H7zM7 24h30v12H7zM13 14h.1M13 30h.1M20 14h11M20 30h11"/>',
  Key: '<circle cx="15" cy="22" r="8"/><path d="M23 22h16v7M32 22v6"/>',
  Data: '<ellipse cx="22" cy="10" rx="14" ry="5"/><path d="M8 10v24c0 7 28 7 28 0V10M8 22c0 7 28 7 28 0"/>',
  Globe: '<circle cx="22" cy="22" r="16"/><path d="M6 22h32M22 6c8 8 8 24 0 32M22 6c-8 8-8 24 0 32"/>',
  People:
    '<circle cx="16" cy="16" r="7"/><path d="M4 37c0-9 5-13 12-13s12 4 12 13M29 10c8 0 8 12 0 12M32 26c6 1 8 5 8 11"/>',
  Mic: '<path d="M16 10c0-8 12-8 12 0v12c0 8-12 8-12 0zM9 21c0 18 26 18 26 0M22 35v5"/>',
  Link: '<path d="M18 26c-4-4-4-8 0-12l4-4c8-8 20 4 12 12l-4 4M26 18c4 4 4 8 0 12l-4 4c-8 8-20-4-12-12l4-4"/>',
  Check: '<circle cx="22" cy="22" r="16"/><path d="M14 23l6 6 11-13"/>',
  Flag: '<path d="M10 40V6h24l-6 9 6 9H10"/>',
  Card: '<path d="M5 10h34v24H5zM5 18h34M11 27h9"/>',
  Shield: '<path d="M22 5l14 5v11c0 9-6 15-14 18C14 36 8 30 8 21V10z"/><path d="M15 22l5 5 9-10"/>',
  Chat: '<path d="M6 9h24v17H18l-7 6v-6H6z"/><path d="M34 16h4v16h-4v5l-6-5h-6"/>',
  Chart: '<path d="M8 36V22M18 36V12M28 36V26M38 36V7"/>',
  Search: '<circle cx="19" cy="19" r="12"/><path d="M28 28l11 11"/>',
  Bulb: '<path d="M16 30c-12-9-6-25 6-25s18 16 6 25zM16 36h12"/>',
};
export const ICG = {
  Person: '<circle cx="32" cy="20" r="11"/><path d="M10 56c0-16 10-22 22-22s22 6 22 22"/>',
  Present: '<path d="M8 10h48v30H8zM32 40v12M22 56l10-6 10 6M18 30l9-9 7 6 12-11"/>',
  Code: '<path d="M10 12h44v30H10zM4 50h56M26 22l-7 6 7 6M38 22l7 6-7 6"/>',
  Book: '<path d="M32 10l28 12-28 12L4 22zM16 28v14c8 8 24 8 32 0V28M60 22v16"/>',
  Award: '<circle cx="32" cy="24" r="16"/><path d="M22 38l-5 20 15-8 15 8-5-20M26 24l5 5 8-10"/>',
  Campus: '<path d="M6 26L32 10l26 16zM12 30v20M24 30v20M40 30v20M52 30v20M6 54h52"/>',
};
export const PIC = {
    M4: '/portfolio/bellarossa.webp',
    SR: '/portfolio/serenity.webp',
    G1: '/portfolio/seated.webp',
    G2: '/portfolio/red-1.webp',
    G3: '/portfolio/suit-1.webp',
    OLD: '/portfolio/blue-shirt.webp',
    A3: '/portfolio/dark-suit.webp',
    A4: '/portfolio/red-shirt.webp',
  },
  ORDER = ['Published', 'Accepted', 'Under review', 'In progress'];
export const LOCK =
  '<svg class="gx ui" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 11h14v10H5zM8 11V7c0-5 8-5 8 0v4"/></svg>';
const UI = {
  Slides: '<path d="M3 4h18v12H3zM12 16v4M8 21l4-2 4 2M8 12V9M12 12V7M16 12v-2"/>',
  Html: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
  Mail: '<path d="M3 5h18v14H3zM3 6l9 7 9-7"/>',
  Web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/>',
  Paper: '<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7"/>',
  File: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
};
export const ic = n =>
    UI[n] ? `<svg class="gx ui" viewBox="0 0 24 24" aria-hidden="true">${UI[n]}</svg>` : gx(n),
  site = u => (/youtu/.test(u) ? 'youtube' : /github\.com/.test(u) ? 'github' : 'Web');
export const IC2 = {
  CGPA: '<path d="M4 14L24 5l20 9-20 9zM12 18v13c7 7 17 7 24 0V18M44 14v14"/>',
  IELTS: '<circle cx="24" cy="24" r="19"/><path d="M5 24h38M24 5c7 6 7 32 0 38M24 5c-7 6-7 32 0 38"/>',
  TOEFL: '<path d="M6 10h24v17H18l-7 7v-7H6zM34 18h8v16h-5v6l-7-6h-8"/>',
  GRE: '<path d="M8 42V26M20 42V12M32 42V20M44 42V6"/>',
  Awards: '<circle cx="24" cy="18" r="13"/><path d="M16 29l-4 15 12-6 12 6-4-15"/>',
  Certificates:
    '<path d="M6 8h36v24H6zM13 16h22M13 23h12"/><circle cx="34" cy="33" r="6"/><path d="M31 38v7l3-2 3 2v-7"/>',
  Scholarships: '<path d="M24 5v38M34 13c-3-5-19-6-19 3 0 10 20 5 20 15 0 9-18 8-21 2"/>',
  Contests:
    '<path d="M14 6h20v14c0 13-20 13-20 0zM14 10H6c0 9 4 12 9 12M34 10h8c0 9-4 12-9 12M24 30v8M15 43h18"/>',
  Workshops: '<path d="M6 8h36v22H6zM24 30v8M15 44l9-6 9 6M13 23l7-7 6 5 9-8"/>',
  Volunteering: '<path d="M24 42S6 31 6 18c0-10 13-13 18-4 5-9 18-6 18 4 0 13-18 24-18 24z"/>',
  Languages:
    '<path d="M6 12h22M17 6v6M10 12c2 9 8 15 16 18M24 12c-2 9-8 15-17 18M24 43l9-22 9 22M27 36h12"/>',
  Referees: '<circle cx="17" cy="16" r="8"/><path d="M4 42c0-10 6-15 13-15s13 5 13 15M31 22l5 5 9-10"/>',
};

// Foundation. Course names come from the public CSE curriculum page of Southeast University (Batch 72). Batch 65 may differ.
export const ST = [
  ['Maths', '<path d="M9 9l16 16M25 9L9 25M31 17h10M36 12v10M10 36h14M31 33h10M31 39h10"/>'],
  ['Programming', '<path d="M17 14L6 25l11 11M33 14l11 11-11 11M28 9l-6 32"/>'],
  [
    'Systems',
    '<path d="M14 14h22v22H14zM20 20h10v10H20zM19 6v8M31 6v8M19 36v8M31 36v8M6 19h8M6 31h8M36 19h8M36 31h8"/>',
  ],
  ['Software', '<path d="M25 6l17 8-17 8-17-8zM8 25l17 8 17-8M8 35l17 8 17-8"/>'],
  [
    'AI',
    '<circle cx="25" cy="25" r="7"/><circle cx="9" cy="11" r="4"/><circle cx="41" cy="11" r="4"/><circle cx="9" cy="39" r="4"/><circle cx="41" cy="39" r="4"/><path d="M12 14l8 6M38 14l-8 6M12 36l8-6M38 36l-8-6"/>',
  ],
];
export const GL = ICONS,
  gx = n => `<svg class="gx" viewBox="0 0 24 24" aria-hidden="true"><path d="${GL[n]}"/></svg>`,
  glyph = (n, c, t) =>
    GL[n]
      ? `<i class="si" style="color:${c}">${gx(n)}</i>`
      : `<b style="font-size:17px">${esc((t || '').slice(0, 3))}</b>`;
