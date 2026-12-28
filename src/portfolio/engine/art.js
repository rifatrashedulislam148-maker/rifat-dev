// Moving drawings used on cards.
import { still } from './core';

export const FACE2 = (() => {
  const e = '<path d="M16 19v3M32 19v3"/>',
    c = '<path d="M13 21q3-4 6 0M29 21q3-4 6 0"/>';
  return {
    Focused:
      '<circle cx="16" cy="22" r="6.500"/><circle cx="32" cy="22" r="6.500"/><path d="M22.500 22h3M16 22h.1M32 22h.1M18 34q6 4 12 0"/>',
    Happy: e + '<path d="M14 30q10 11 20 0"/>',
    Excited: c + '<path d="M14 29h20c-1 12-19 12-20 0z" fill="#7a1f1f"/>',
    Calm: '<path d="M13 21q3 4 6 0M29 21q3 4 6 0M18 32q6 5 12 0"/>',
    Tired: '<path d="M13 21h6M29 21h6M19 34q5-4 10 0M37 8h6l-6 7h6"/>',
    Curious: '<circle cx="16" cy="20" r="4"/><circle cx="32" cy="20" r="5"/><path d="M20 34q5-3 8 1"/>',
    Coding: '<path d="M16 16l-6 6 6 6M32 16l6 6-6 6M18 35h12"/>',
    'On a break': '<path d="M12 16h20v12c0 9-20 9-20 0zM32 19h5c4 0 4 8-5 8M18 5v5M25 5v5"/>',
  };
})();

// Drawn pictures for a project with no photo yet
export const ART = (() => {
  const P = (x, y, z) => [160 + (x - y) * 0.87, 122 + (x + y) * 0.42 - z].map(n => n.toFixed(1)).join(' '),
    box = (x, y, w, d, h, z = 0) =>
      `<path class="t" d="M${P(x, y, z + h)}L${P(x + w, y, z + h)}L${P(x + w, y + d, z + h)}L${P(x, y + d, z + h)}Z"/><path class="l" d="M${P(x, y + d, z)}L${P(x + w, y + d, z)}L${P(x + w, y + d, z + h)}L${P(x, y + d, z + h)}Z"/><path class="r" d="M${P(x + w, y, z)}L${P(x + w, y + d, z)}L${P(x + w, y + d, z + h)}L${P(x + w, y, z + h)}Z"/>`;
  const win = (x, y, w, d, h, n, m) => {
    let o = '';
    for (let k = 0; k < n; k++)
      for (let i = 0; i < m; i++) {
        const q = (i + 0.22) / m,
          e = (i + 0.78) / m,
          z1 = (h * (k + 0.25)) / n,
          z2 = (h * (k + 0.72)) / n;
        o += `<path class="w" style="animation-delay:${((k * 7 + i * 5) % 11) * 0.35}s" d="M${P(x + w * q, y + d, z1)}L${P(x + w * e, y + d, z1)}L${P(x + w * e, y + d, z2)}L${P(x + w * q, y + d, z2)}Z"/><path class="w" style="animation-delay:${((k * 5 + i * 3 + 4) % 11) * 0.35}s" d="M${P(x + w, y + d * q, z1)}L${P(x + w, y + d * e, z1)}L${P(x + w, y + d * e, z2)}L${P(x + w, y + d * q, z2)}Z"/>`;
      }
    return o;
  };
  let gr = '';
  for (let i = -90; i <= 90; i += 30)
    gr += `<path class="g" d="M${P(i, -90, 0)}L${P(i, 90, 0)}M${P(-90, i, 0)}L${P(90, i, 0)}"/>`;
  return {
    Building:
      gr +
      box(-55, -45, 50, 50, 74) +
      win(-55, -45, 50, 50, 74, 5, 3) +
      box(-40, 10, 95, 45, 32) +
      win(-40, 10, 95, 45, 32, 2, 5) +
      `<circle class="dt" r="4"><animateMotion dur="7s" repeatCount="indefinite" path="M${P(75, -75, 2)}L${P(75, 75, 2)}L${P(-75, 75, 2)}"/></circle>`,
    Code:
      '<rect class="l" x="62" y="26" width="196" height="122" rx="12"/><path class="g" d="M62 48H258"/><circle class="dt" cx="76" cy="37" r="3.5"/><circle class="dt" cx="88" cy="37" r="3.5"/>' +
      [
        [78, 60],
        [92, 88],
        [92, 54],
        [106, 74],
        [78, 40],
      ]
        .map(
          ([x, w], i) =>
            `<path class="cd" style="animation-delay:${i * 0.35}s" pathLength="1" d="M${x} ${64 + i * 17}h${w}"/>`,
        )
        .join(''),
    Network:
      [
        [60, 90, 130, 45],
        [60, 90, 150, 130],
        [130, 45, 215, 60],
        [150, 130, 215, 60],
        [150, 130, 265, 115],
        [215, 60, 265, 115],
      ]
        .map(l => `<path class="cn" d="M${l[0]} ${l[1]}L${l[2]} ${l[3]}"/>`)
        .join('') +
      [
        [60, 90],
        [130, 45],
        [150, 130],
        [215, 60],
        [265, 115],
      ]
        .map(
          ([x, y], i) =>
            `<circle class="w" style="animation-delay:${i * 0.4}s" cx="${x}" cy="${y}" r="${10 + (i % 2) * 5}"/>`,
        )
        .join(''),
  };
})();
export const RA = (() => {
  const L = [
      [60, [40, 75, 110]],
      [150, [28, 60, 92, 124]],
      [240, [55, 95]],
    ],
    bl = i => `class="bl" style="animation-delay:${i * 0.22}s"`;
  let net = '';
  for (let i = 0; i < 2; i++)
    L[i][1].forEach(y =>
      L[i + 1][1].forEach(
        z => (net += `<path d="M${L[i][0]} ${y}L${L[i + 1][0]} ${z}" stroke-width="1.2" opacity=".55"/>`),
      ),
    );
  L.forEach(([x, ys], i) =>
    ys.forEach(
      (y, j) =>
        (net += `<circle cx="${x}" cy="${y}" r="9" class="bx"/><circle cx="${x}" cy="${y}" r="5" class="fb bl" style="animation-delay:${i * 0.6 + j * 0.1}s"/>`),
    ),
  );
  return {
    Network: net,
    'Agent loop': `<circle cx="150" cy="75" r="50" class="fw"/><g class="rt"><circle cx="150" cy="75" r="50" stroke="none"/><circle cx="150" cy="25" r="7" class="fb"/></g>${[
      ['Plan', 150, 25],
      ['Act', 214, 100],
      ['Check', 86, 100],
    ]
      .map(
        ([t, x, y], i) =>
          `<rect x="${x - 34}" y="${y - 16}" width="68" height="32" rx="16" class="bx"/><text x="${x}" y="${y + 6}" ${bl(i * 3)}>${t}</text>`,
      )
      .join('')}`,
    Retrieval: `${[0, 1, 2].map(i => `<g ${bl(i * 2)}><path class="bx" d="M${26 + i * 13} ${36 + i * 11}h46v58h-46z"/><path d="M${35 + i * 13} ${50 + i * 11}h28M${35 + i * 13} ${62 + i * 11}h28"/></g>`).join('')}<path class="fw b" d="M116 76H152"/><circle cx="174" cy="74" r="17" class="bx"/><path d="M187 87l12 12"/><path class="fw b" d="M204 76H222"/><path class="bx" d="M228 48h52v38h-30l-12 13V86h-10z"/><path class="b" d="M238 61h32M238 73h20"/>`,
    Words:
      [
        ['ami', 46],
        ['Canada', 121],
        ['যেতে', 195],
        ['chai', 257],
      ]
        .map(
          ([t, x], i) =>
            `<g ${bl(i * 2.5)}><rect class="bx" x="${x - t.length * 4.6 - 9}" y="86" width="${t.length * 9.2 + 18}" height="34" rx="10"/><text x="${x}" y="109" style="font-size:15px">${t}</text></g><path d="M${x} 84Q${x} 55 150 44" class="fw b" stroke-width="1.6"/>`,
        )
        .join('') + '<circle cx="150" cy="34" r="17" class="bx"/><path d="M142 34l6 6 11-12" class="b"/>',
    Scan: '<path d="M84 44V28h18M198 28h18v16M216 106v16h-18M102 122H84v-16"/><rect x="100" y="42" width="100" height="66" rx="8" class="bx"/><circle cx="124" cy="68" r="10"/><path d="M110 97c2-14 26-14 28 0M150 62h38M150 76h38M150 90h22"/><path class="b sc" d="M90 38H210" stroke-width="4"/>',
    Languages: `<circle cx="150" cy="75" r="42" class="bx"/><path d="M108 75h84M150 33c26 24 26 60 0 84M150 33c-26 24-26 60 0 84" stroke-width="1.5"/>${[
      ['অ', 62, 42],
      ['क', 238, 42],
      ['ক', 54, 106],
      ['ම', 246, 106],
    ]
      .map(
        ([t, x, y], i) =>
          `<g ${bl(i * 2.5)}><circle cx="${x}" cy="${y}" r="21" class="bx b"/><text x="${x}" y="${y + 7}" style="font-size:21px">${t}</text></g>`,
      )
      .join('')}`,
  };
})();
export const HB = (() => {
  const st = [
      [30, 26],
      [72, 58],
      [252, 30],
      [228, 112],
      [52, 118],
      [272, 78],
    ]
      .map(
        ([x, y], i) =>
          `<circle class="fb bl" style="animation-delay:${i * 0.4}s" cx="${x}" cy="${y}" r="2.6"/>`,
      )
      .join(''),
    wave = (y, c) => `<path class="wv ${c}" d="M-60 ${y}${'q15 -14 30 0t30 0'.repeat(8)}"/>`;
  return {
    Coding:
      '<rect class="bx" x="66" y="22" width="168" height="106" rx="11"/><path d="M66 44H234"/><circle class="fb" cx="80" cy="33" r="3"/><circle class="fb" cx="91" cy="33" r="3"/>' +
      [
        [82, 50],
        [96, 78],
        [96, 44],
        [110, 62],
        [82, 34],
      ]
        .map(
          ([x, w], i) =>
            `<path class="cd" style="animation-delay:${i * 0.35}s" pathLength="1" d="M${x} ${58 + i * 15}h${w}"/>`,
        )
        .join(''),
    Travel: `<path class="fw b" d="M42 112C90 20 210 20 258 104"/><path d="M42 122c-14-18-12-30 0-30s14 12 0 30zM258 114c-14-18-12-30 0-30s14 12 0 30z" class="bx"/><path d="M20 134H280" opacity=".4"/><g><path class="fb" d="M14 0L4 3L-3 13L-7 13L-3 3L-10 2L-13 6L-15 6L-13 0L-15 -6L-13 -6L-10 -2L-3 -3L-7 -13L-3 -13L4 -3Z"/>${still ? '' : '<animateMotion dur="5s" repeatCount="indefinite" rotate="auto" path="M42 112C90 20 210 20 258 104"/>'}</g>`,
    Music:
      [0, 1, 2, 3, 4, 5, 6, 7, 8]
        .map(
          i =>
            `<rect class="eq" style="animation-delay:${-((i * 37) % 90) / 100}s" x="${70 + i * 18}" y="${44 + ((i * 13) % 26)}" width="10" height="${84 - ((i * 13) % 26)}" rx="5"/>`,
        )
        .join('') +
      '<path d="M58 88V74c0-66 184-66 184 0v14" stroke-width="5"/><rect class="bx" x="46" y="82" width="20" height="38" rx="9"/><rect class="bx" x="234" y="82" width="20" height="38" rx="9"/>',
    Space:
      st +
      '<circle class="bx" cx="150" cy="75" r="34"/><path d="M122 62q28 12 56 0M118 82q32 14 64 0" opacity=".6"/><ellipse class="b" cx="150" cy="75" rx="66" ry="15" transform="rotate(-16 150 75)"/><g class="rt"><circle cx="150" cy="75" r="60" stroke="none"/><circle class="fb" cx="150" cy="15" r="8"/></g>',
    Ocean:
      '<g class="fsh"><path class="bx b" d="M0 92q20-20 44 0q-24 20-44 0l-14-11v22z"/><circle class="fb" cx="32" cy="89" r="2.6"/></g>' +
      [
        [80, 120],
        [150, 128],
        [212, 118],
        [178, 124],
      ]
        .map(
          ([x, y], i) =>
            `<circle class="b bu" style="animation-delay:${i * 0.8}s" cx="${x}" cy="${y}" r="${4 + (i % 2) * 3}"/>`,
        )
        .join('') +
      wave(40, '') +
      wave(56, 'w2 b') +
      '<path d="M0 138q38-16 76 0t76 0 76 0 76 0" opacity=".5"/>',
    Articles:
      '<path class="bx" d="M96 16h72l26 26v92H96z"/><path d="M168 16v26h26"/><path class="cd" pathLength="1" d="M112 52h60"/><path class="cd" style="animation-delay:.4s" pathLength="1" d="M112 70h64"/><path class="cd" style="animation-delay:.8s" pathLength="1" d="M112 88h50"/><path class="cd" style="animation-delay:1.2s" pathLength="1" d="M112 106h62"/><g class="lp2"><circle cx="206" cy="66" r="19" class="b" stroke-width="4"/><path d="M220 80l15 15" class="b" stroke-width="6"/></g>',
    Thinking:
      '<path class="bx" d="M136 102c-26-18-18-66 14-66s40 48 14 66v12h-28z"/><path d="M138 122h24M142 131h16"/><path class="b" d="M140 80l10-12 10 12M150 68v34"/>' +
      [
        [88, 96, 5],
        [70, 74, 8],
        [60, 44, 12],
        [212, 96, 5],
        [230, 74, 8],
        [240, 44, 12],
      ]
        .map(
          ([x, y, r], i) =>
            `<circle class="bl b" style="animation-delay:${(i % 3) * 0.4}s" cx="${x}" cy="${y}" r="${r}"/>`,
        )
        .join(''),
  };
})();

// Rossa: answers only from what the site shows, and names the part she used
export const DOLL =
  '<svg viewBox="0 0 100 120" aria-hidden="true"><path d="M50 4C28 4 22 20 23 36C24 46 12 56 12 82C12 104 26 116 50 116S88 104 88 82C88 56 76 46 77 36C78 20 72 4 50 4Z" fill="#c2257f"/><path d="M50 4C28 4 22 20 23 36C24 44 34 58 50 58S76 44 77 36C78 20 72 4 50 4Z" fill="#ff6fb8"/><ellipse cx="50" cy="35" rx="19" ry="20" fill="#ffe3d3"/><path d="M31 32C31 18 40 14 50 14S69 18 69 32C62 30 56 25 50 19C44 25 38 30 31 32Z" fill="#5a2a18"/><g class="ey" fill="#2a1230"><ellipse cx="42.500" cy="37" rx="2.600" ry="3.400"/><ellipse cx="57.500" cy="37" rx="2.600" ry="3.400"/></g><circle cx="37" cy="43" r="3.400" fill="#ff9aa8" opacity=".75"/><circle cx="63" cy="43" r="3.400" fill="#ff9aa8" opacity=".75"/><path d="M45 45Q50 50 55 45" fill="none" stroke="#c2255a" stroke-width="2" stroke-linecap="round"/><path d="M50 58L41 66L50 70L59 66Z" fill="#ffd166"/><ellipse cx="50" cy="90" rx="22" ry="19" fill="#ffe9f4"/><g fill="#f43f5e"><circle cx="50" cy="82" r="5"/><circle cx="58" cy="88" r="5"/><circle cx="55" cy="97" r="5"/><circle cx="45" cy="97" r="5"/><circle cx="42" cy="88" r="5"/></g><circle cx="50" cy="90.500" r="4.500" fill="#ffd166"/></svg>';
export const CVR = {
  Presentation:
    '<g class="s2"><rect class="pp" x="104" y="26" width="150" height="96" rx="9" opacity=".55"/></g><g class="s1"><rect class="pp" x="84" y="40" width="150" height="96" rx="9"/><path class="hh" d="M100 60h64"/><path class="ln" d="M100 78h48M100 92h38M100 106h44"/><path class="br" d="M170 118V92h12v26zM188 118V78h12v40zM206 118V66h12v52z"/></g><path d="M160 138v14M136 160l24-10 24 10"/>',
  'Project proposal':
    '<g class="s1"><path class="pp" d="M112 18h70l28 28v110h-98z"/><path d="M182 18v28h28" stroke="#cfc6ff"/><path class="hh" d="M126 48h40"/><path class="ln" d="M126 66h68M126 80h58"/><circle cx="132" cy="102" r="6" stroke="#5fd6a0"/><circle cx="132" cy="121" r="6" stroke="#5fd6a0"/><circle cx="132" cy="140" r="6" stroke="#b6aee0"/><path class="ln wr2" pathLength="1" d="M146 102h48M146 121h40M146 140h44"/></g>',
  'Research proposal':
    '<path class="pp" d="M104 16h78l30 30v112H104z"/><path d="M182 16v30h30" stroke="#cfc6ff"/><path class="hh" d="M118 46h46"/><path class="ln wr2" pathLength="1" d="M118 66h78M118 82h66M118 98h78M118 114h54M118 130h70"/><g class="lp"><circle cx="214" cy="74" r="24" fill="#a39bff33" stroke="#ff9ad8" stroke-width="5"/><path d="M231 92l20 20" stroke="#ff9ad8" stroke-width="8"/></g>',
};
CVR['Project information'] =
  '<g class="s1"><rect class="pp" x="76" y="26" width="168" height="116" rx="12"/><rect x="92" y="42" width="50" height="50" rx="9" fill="#6b5fe6" stroke="none"/><circle cx="117" cy="60" r="8" fill="#fff" stroke="none"/><path d="M102 86c0-18 30-18 30 0z" fill="#fff" stroke="none"/><path class="hh" d="M158 50h66"/><path class="ln" d="M158 68h60M158 84h48"/><path class="ln wr2" pathLength="1" d="M94 110h132M94 126h96"/></g>';
CVR.Report = CVR['Project proposal'];
CVR.Poster = CVR.Presentation;
CVR.Thesis = CVR['Research proposal'];
