// Admin: menu, forms, saving.
import { api } from './api';
import { saveSoon } from './save';
import {
  $,
  S,
  T0,
  blank,
  eid,
  esc,
  okImg,
  page,
  pic,
  safe,
  set_S,
  set_eid,
  set_page,
  set_pic,
  shown,
} from './core';
import { PIC, ST } from './icons';
import { FACE2 } from './art';
import { secName, yid } from './cards';
import { nameIn } from './name';
import { ago, nowOn } from './status';
import { BASE, BIG, SECS, TX } from './sections';
import { FX, FXM, cover, fxOf } from './effects';
import { AL } from './dsa';
import { draw } from './page';
import { F } from './fields';

const MENU = [
  ['dash', 'Dashboard'],
  ['now', 'My status now'],
  ['sec', 'Sections and effects'],
  ['own', F.own[0]],
  ['lk', 'All links'],
  ['prof', 'Profile'],
  ['big', 'Big photos'],
  ['fnd', 'Startup page'],
  ['txt', 'Small headings'],
  ...['about', 'pho', 'area', 'int', 'paper', 'doc', 'stu', 'fut', 'jr', 'dest', 'cyc', 'fl', 'course'].map(
    k => [k, F[k][0]],
  ),
  ['alg', 'Algorithms'],
  ['pat', F.pat[0]],
  ['lcp', F.lcp[0]],
  ['lc', 'LeetCode profile'],
  ...['project', 'vid'].map(k => [k, F[k][0]]),
  ['chan', 'YouTube channel'],
  ...['skill', 'hob', 'pics', 'gal', 'yr', 'education', 'experience', 'ach', 'notes'].map(k => [k, F[k][0]]),
  ['msg', 'Messages'],
  ['bot', 'Chatbot and form'],
  ['qa', F.qa[0]],
  ['links', 'CV and links'],
  ['safe', 'Security'],
];
let draft = false,
  mt,
  last = null,
  MSG = [];
export const say = (t, undo) => {
  $('msg').textContent = t;
  if (undo) {
    const b = document.createElement('button');
    b.textContent = 'Undo';
    b.onclick = () => {
      set_S(last);
      set_eid(0);
      done('Brought back.');
    };
    $('msg').append(b);
  }
  $('msg').classList.add('on');
  clearTimeout(mt);
  mt = setTimeout(() => $('msg').classList.remove('on'), undo ? 7000 : 2600);
};
const get = () => {
  const o = {};
  for (const [k, , t] of F[page][1])
    o[k] = t === 'chk' ? $('x-' + k).checked : t === 'img' ? pic : $('x-' + k).value.trim();
  o.loff = F[page][1].filter(f => f[2] === 'url' && !$('xo-' + f[0]).checked).map(f => f[0]);
  return o;
};
const keep = () => saveSoon();
const h = (t, d) => `<h2 style="font-size:32px">${t}</h2><p class="mut" style="margin-top:6px">${d}</p>`;
const inp = ([k, l, t, op], o) => {
  const v = o[k];
  return t === 'chk'
    ? `<label class="ck"><input type="checkbox" id="x-${k}" ${(v ?? op !== 0) ? 'checked' : ''}>${l}</label>`
    : `${t === 'url' ? '<div class="ur">' : ''}<label>${l}${t === 'area' ? `<textarea id="x-${k}" rows="3" maxlength="900">${esc(v)}</textarea>` : t === 'sel' ? `<select id="x-${k}">${op.map(x => `<option value="${esc(x)}" ${x === v ? 'selected' : ''}>${esc(x) || 'No logo'}</option>`).join('')}</select>` : t === 'img' ? `<input id="x-${k}" type="file" accept="image/jpeg,image/png,image/webp">` : `<input id="x-${k}" maxlength="300" ${t === 'num' ? 'type="number" min="0" max="99999"' : t === 'url' || t === 'yt' ? 'type="url" placeholder="https://"' : ''} value="${esc(v)}">`}</label>${t === 'url' ? `<label class="ck sw"><input type="checkbox" role="switch" id="xo-${k}" ${(o.loff ? o.loff.includes(k) : op === 'off') ? '' : 'checked'}>Public</label></div>` : ''}${t === 'img' ? `<div id="px">${thumb()}</div>` : ''}`;
};
const thumb = () => {
  const u = PIC[pic] || (okImg(pic) ? pic : '');
  return u
    ? `<img class="thumb" src="${u}" alt="Chosen picture"><button type="button" id="npic" style="margin-top:8px">Remove picture</button>`
    : '';
};
const prev = () => {
  const v = F[page]?.[2];
  if (v && $('pv')) {
    const o = blank(get());
    $('pv').innerHTML =
      '<p class="mut" style="margin-bottom:10px">Preview</p>' + v({ ...o, title: o.title || 'Your title' });
  }
};
const act = (o, i, n, fix) =>
  `<div class="act2"><button data-ed="${o.id}">Edit</button>${fix ? '' : `<button data-mv="${o.id},-1" ${i ? '' : 'disabled style="opacity:.35"'} aria-label="Move up">Up</button><button data-mv="${o.id},1" ${i < n - 1 ? '' : 'disabled style="opacity:.35"'} aria-label="Move down">Down</button><button data-hd="${o.id}">${o.off ? 'Show' : 'Hide'}</button><button class="no" data-rm="${o.id}">Delete</button>`}</div>`;
const sub = o =>
  page === 'paper'
    ? o.status
    : page === 'doc'
      ? o.type
      : page === 'course'
        ? `${o.group}${o.mark === 'No label' ? '' : ', ' + o.mark}`
        : page === 'skill'
          ? `${o.group}${o.note ? '. ' + o.note : ''}`
          : page === 'vid'
            ? [o.topic, o.len].filter(Boolean).join(', ')
            : page === 'ach'
              ? o.v || 'Empty'
              : page === 'yr'
                ? o.year
                : page === 'fut'
                  ? o.state
                  : page === 'pics'
                    ? o.album || 'Other'
                    : page === 'lcp'
                      ? [o.level, o.topic].filter(Boolean).join(', ')
                      : page === 'dest'
                        ? `${o.lat}, ${o.lon}`
                        : page === 'gal' || page === 'pho'
                          ? o.img
                            ? 'Has a picture'
                            : 'Needs a picture'
                          : (o.about || o.state || '').slice(0, 90);
const tx2 = (id, l, v, x = '') => `<label>${l}<input id="${id}" value="${esc(v)}" ${x}></label>`;
export function panel(p = page) {
  set_page(p);
  const un = MSG.filter(m => m.un).length,
    box = $('box');
  $('mn').innerHTML = MENU.map(
    ([k, t]) =>
      `<button data-m="${k}" aria-current="${k === p}">${t}${k === 'msg' && un ? `<i>${un}</i>` : ''}</button>`,
  ).join('');
  if (F[p]) {
    const [t, fs, view, fix] = F[p],
      L = S.c[p],
      o = L.find(x => x.id === eid) || {};
    if (!o.id) set_eid(0);
    set_pic(o.img || '');
    box.innerHTML =
      h(
        t,
        fix
          ? 'Change the words. The boxes stay in place.'
          : 'Add, edit, move, hide or delete. The site changes at once.',
      ) +
      (p === 'ach'
        ? `<label class="ck" style="margin:16px 0 0"><input type="checkbox" id="r-empty" ${S.empty ? 'checked' : ''}>Show empty cards on the site</label>`
        : '') +
      (fix && !eid
        ? ''
        : `<div class="${view ? 'edt' : ''}"><form class="fm" id="xf" novalidate><h3>${eid ? 'Edit: ' + esc(o.title) : 'Add new'}</h3>${fs.map(f => inp(f, o)).join('')}${p === 'pics' && !eid ? '<label style="grid-column:1/-1">Or choose many pictures at once (they use the album above)<input type="file" id="xm" multiple accept="image/jpeg,image/png,image/webp"></label>' : ''}<p class="err" id="err" role="alert"></p><div class="row"><button class="pri">${eid ? 'Save changes' : 'Publish'}</button>${eid ? '<button type="button" id="xc">Cancel</button>' : '<button type="button" id="xd">Save for admin only</button>'}</div></form>${view ? '<div class="pv" id="pv"></div>' : ''}</div>`) +
      `<h3 style="margin:34px 0 10px">On the site: ${L.filter(x => !x.off).length}${L.some(x => x.off) ? `, hidden: ${L.filter(x => x.off).length}` : ''}</h3>${L.map((x, i) => `<div class="li ${x.off ? 'offd' : ''}"><b>${esc(x.title)}${x.off ? ' (hidden)' : ''}<br><span class="mut" style="font-weight:400;font-size:15px">${esc(sub(x))}</span></b>${act(x, i, L.length, fix)}</div>`).join('') || '<p class="mut">Nothing here yet</p>'}`;
    return prev();
  }
  set_eid(0);
  if (p === 'dash')
    box.innerHTML =
      h('Dashboard', 'Everything on your site, in one place.') +
      `<div class="kpi"><div><b>${shown('paper').length}</b>papers</div><div><b>${shown('project').length}</b>projects</div><div><b>${shown('vid').length}</b>videos</div><div><b>${un}</b>new messages</div></div><h3 style="margin-bottom:12px">What each part holds</h3>${Object.entries(
        F,
      )
        .map(
          ([k, [t]]) =>
            `<div class="li"><b>${t}<br><span class="mut" style="font-weight:400;font-size:15px">${shown(k).length} shown${S.c[k].length - shown(k).length ? `, ${S.c[k].length - shown(k).length} hidden` : ''}</span></b><button data-go="${k}">Open</button></div>`,
        )
        .join('')}`;
  else if (p === 'sec') {
    const W = S.order.length ? S.order : SECS.map(e => e.id),
      row = (i, n) =>
        `<div style="border-top:1px solid var(--line);padding:16px 0"><div class="fm" style="margin:0 0 10px;max-width:none">${tx2('s-t-' + i, 'Heading', S.sec[i]?.t || BASE[i].t)}${BASE[i].l ? `<label>Line under it<textarea id="s-l-${i}" rows="2">${esc(S.sec[i]?.l ?? BASE[i].l)}</textarea></label>` : ''}</div>${`<div class="act2" style="margin-bottom:8px"><select data-fx="${i}" aria-label="Page effect of ${esc(BASE[i].t)}" style="width:190px;min-height:40px">${Object.keys(
          FX,
        )
          .map(f => `<option ${f === fxOf(i) ? 'selected' : ''}>${f}</option>`)
          .join(
            '',
          )}</select><button data-try="${i}">Try it</button><button data-col="${i}" aria-pressed="${S.sec[i]?.c === 'pink'}"><i style="width:18px;height:18px;border-radius:9px;background:${S.sec[i]?.c === 'pink' ? '#c71f86' : '#6b5fe6'}"></i>Colour: ${S.sec[i]?.c === 'pink' ? 'maroon pink' : 'violet blue'}</button></div>`}${n < 0 ? '' : `<div class="act2"><button data-sm="${i},-1" ${n ? '' : 'disabled style="opacity:.35"'}>Up</button><button data-sm="${i},1" ${n < W.length - 1 ? '' : 'disabled style="opacity:.35"'}>Down</button><button data-sh="${i}">${S.sec[i]?.off ? 'Show' : 'Hide'}</button></div>`}</div>`;
    box.innerHTML =
      h(
        'Sections',
        'Change a heading, colour or page effect, move a whole section, or hide it. To add a new section, open Your own parts.',
      ) +
      `<label class="ck" style="margin:16px 0"><input type="checkbox" id="r-fx" ${S.fxOn ? 'checked' : ''}>Page change effects</label>` +
      W.map(row).join('') +
      row('contact', -1);
  } else if (p === 'prof')
    box.innerHTML =
      h('Profile', 'The first screen of your site.') +
      `<div class="fm">${tx2('p-name', 'Your name', S.prof.name)}${tx2('p-open', '“Open to” badge (empty hides it)', S.prof.open)}<label>Typed words, one per line<textarea id="p-lines" rows="4">${esc(S.prof.lines)}</textarea></label><label>Intro<textarea id="p-say" rows="4">${esc(S.prof.say)}</textarea></label></div>`;
  else if (p === 'big')
    box.innerHTML =
      h('Big photos', 'Use a PNG or WebP with a see-through background, with the hands in the same place.') +
      `<div class="ph">${BIG.map(([k, t, , d]) => `<div><b>${t}</b><img src="${okImg(S.big[k]) ? S.big[k] : d}" alt="${t}" style="object-fit:contain"><input type="file" data-big="${k}" aria-label="New photo: ${t}" accept="image/jpeg,image/png,image/webp" style="margin-top:8px;font-size:16px;width:100%">${S.big[k] ? `<button data-bigx="${k}" style="margin-top:8px">Use the first one again</button>` : ''}</div>`).join('')}</div>`;
  else if (p === 'lk') {
    const row = (key, name, label, v, off) =>
      `<div class="lkr ${off ? 'offl' : ''}"><label><span><b>${esc(name)}</b> ${esc(label)}</span><input data-lk="${key}" value="${esc(v)}" placeholder="${label === 'Email' ? 'name@example.com' : 'https://'}"></label><label class="ck sw"><input type="checkbox" role="switch" data-lo="${key}" aria-label="Show ${esc(name)} ${esc(label)}" ${off ? '' : 'checked'}><span>${off ? 'Admin only' : 'Public'}</span></label></div>`;
    const grp = (t, r) => (r.length ? `<h3 style="margin:30px 0 6px">${t}</h3>${r.join('')}` : '');
    box.innerHTML =
      h(
        'All links',
        'Every link of your site in one place. Switched on, visitors see it. Switched off, only you see it here. Proposals start switched off.',
      ) +
      grp(
        'You',
        [
          ['email', 'Email'],
          ['linkedin', 'LinkedIn'],
          ['github', 'GitHub'],
          ['scholar', 'Google Scholar'],
          ['orcid', 'ORCID'],
          ['yurl', 'YouTube channel'],
        ].map(([k, t]) => row('link||' + k, 'Contact', t, S.link[k], S.link.loff?.includes(k))),
      ) +
      grp('Startup', [row('fnd||link', S.fnd.n1, 'Website', S.fnd.link, S.fnd.loff?.includes('link'))]) +
      Object.entries(F)
        .map(([k, f]) =>
          grp(
            f[0],
            S.c[k].flatMap(o =>
              f[1]
                .filter(q => q[2] === 'url' && (!/^(course|pat|lcp)$/.test(k) || o[q[0]]))
                .map(q =>
                  row(
                    `c|${k}:${o.id}|${q[0]}`,
                    o.type ? o.type : o.title,
                    q[1].split(/[:(,]/)[0].trim(),
                    o[q[0]],
                    o.loff ? o.loff.includes(q[0]) : q[3] === 'off',
                  ),
                ),
            ),
          ),
        )
        .join('');
  } else if (p === 'now') {
    const n = S.now,
      sl = (id, L, v) =>
        `<select id="${id}">${L.map(x => `<option ${x === v ? 'selected' : ''}>${x}</option>`).join('')}</select>`;
    box.innerHTML =
      h(
        'My status now',
        `The small card on the first screen. ${nowOn() ? 'Public now, updated ' + ago(n.at) + '.' : 'Not shown now.'}`,
      ) +
      `<form class="fm" id="nf" novalidate><label>What I am doing<input id="w-doing" maxlength="90" value="${esc(n.doing)}"></label><label>Mood${sl('w-mood', Object.keys(FACE2), n.mood)}</label><label>Can people reach me?${sl('w-free', ['Open to talk', 'Busy', 'Away'], n.free)}</label><label>More lines, like Reading or Learning (up to four)<textarea id="w-more" rows="4" maxlength="400" placeholder="Reading: a paper on RAG">${esc(n.more)}</textarea></label><label>Hide it by itself after how many days?<input id="w-days" type="number" min="1" max="365" value="${esc(n.days)}"></label><p class="err" id="err" role="alert"></p><div class="row"><button class="pri">Publish status</button><button type="button" id="w-off">${n.on ? 'Hide it' : 'Show it again'}</button></div></form>`;
  } else if (p === 'fnd')
    box.innerHTML =
      h('Startup page', 'The company you founded. The photo is under Big photos.') +
      `<div class="fm">${tx2('f-n1', 'Name, first part', S.fnd.n1)}${tx2('f-n2', 'Name, coloured part', S.fnd.n2)}<label>Logo picture (replaces the written name)<input type="file" id="f-logo" accept="image/jpeg,image/png,image/webp"></label>${S.fnd.logo ? '<div><button id="f-nologo">Remove the logo picture</button></div>' : ''}<label>About it. Put *stars* around words to colour them<textarea id="f-text" rows="7" maxlength="900">${esc(S.fnd.text)}</textarea></label><label>Small facts, one per line<textarea id="f-facts" rows="4">${esc(S.fnd.facts)}</textarea></label>${tx2('f-link', 'Website (empty hides the button)', S.fnd.link, 'type="url" placeholder="https://"')}</div>`;
  else if (p === 'bot')
    box.innerHTML =
      h('Chatbot and form', 'She reads everything shown on your site. Hidden cards stay unknown to her.') +
      `<div class="fm"><label class="ck"><input type="checkbox" id="b-on" ${S.bot.on ? 'checked' : ''}>Show the chatbot</label>${tx2('b-name', 'Her name', S.bot.name, 'maxlength="20"')}<div class="act2">${['Rossa', 'Mila', 'Anya', 'Nika', 'Katya'].map(n => `<button data-bn="${n}">${n}</button>`).join('')}</div><label>Her picture (square, face in the middle)<input type="file" id="b-img" accept="image/jpeg,image/png,image/webp"></label><label>Same picture, mouth open (she speaks with it)<input type="file" id="b-img2" accept="image/jpeg,image/png,image/webp"></label><label>Same picture, eyes closed (she blinks with it)<input type="file" id="b-img3" accept="image/jpeg,image/png,image/webp"></label>${S.bot.img ? '<div><button id="b-noimg">Use the first pictures again</button></div>' : ''}<label class="ck"><input type="checkbox" id="b-doll" ${S.bot.doll ? 'checked' : ''}>Show the matryoshka doll instead</label><label>First message<textarea id="b-hi" rows="3" maxlength="300">${esc(S.bot.hi)}</textarea></label><label>When someone asks what she thinks of you (empty keeps her neutral)<textarea id="b-fan" rows="6" maxlength="900">${esc(S.bot.fan)}</textarea></label><label>Questions to suggest, one per line<textarea id="b-ask" rows="5">${esc(S.bot.ask)}</textarea></label><label>Contact form topics, one per line<textarea id="b-purposes" rows="6">${esc(S.bot.purposes)}</textarea></label></div>`;
  else if (p === 'txt')
    box.innerHTML =
      h('Small headings', 'Every small title and button on the site. Empty brings the first text back.') +
      `<div class="fm" style="max-width:none">${[...T0.map((g, i) => ['g' + i, 0, g[0], 'Cube side']), ...ST.map((g, i) => ['s' + i, 0, g[0], 'Foundation stage']), ...TX].map(([k, , t, w], i) => `<label>${w ? w + ': ' : ''}${esc(t)}<input data-tx="${esc(k)}" id="tx-${i}" value="${esc(S.txt[k] || '')}" placeholder="${esc(t)}" maxlength="140"></label>`).join('')}</div>`;
  else if (p === 'alg')
    box.innerHTML =
      h(
        'Algorithms',
        'These run as code, so a new one needs a developer. You can choose which ones to show.',
      ) +
      `<div class="sks">${AL.map(x => `<button data-al="${x[0]}" aria-pressed="${!S.alg.includes(x[0])}">${x[0]}</button>`).join('')}</div>`;
  else if (p === 'lc')
    box.innerHTML =
      h('LeetCode', 'Copy the numbers from your public profile, so anyone can check them.') +
      `<div class="fm">${tx2('c-url', 'Profile link', S.lc.url, 'type="url" placeholder="https://leetcode.com/u/"')}${['easy', 'medium', 'hard'].map(k => tx2('c-' + k, k[0].toUpperCase() + k.slice(1) + ' solved', S.lc[k], 'type="number" min="0" max="9999"')).join('')}${tx2('c-date', 'Checked on', S.lc.date, 'type="date"')}</div>`;
  else if (p === 'chan')
    box.innerHTML =
      h('YouTube channel', 'The card above your videos.') +
      `<div class="fm">${tx2('k-yname', 'Channel name', S.link.yname)}<label>About it<textarea id="k-yabout" rows="3">${esc(S.link.yabout)}</textarea></label>${tx2('k-yurl', 'Channel link', S.link.yurl, 'type="url"')}</div>`;
  else if (p === 'msg')
    box.innerHTML =
      h('Messages', 'From your contact form, newest first. Delete is final.') +
      `<div style="margin-top:20px">${MSG.map(m => `<div class="li"><b>${esc(m.t)}${m.un ? ' (new)' : ''}<br><span class="mut" style="font-weight:400">${esc(m.d).replace(/\n/g, '<br>')}${m.e ? '<br>' + esc(m.e) : ''}<br>${esc(new Date(m.at).toLocaleString())}</span></b><div class="act2">${m.e ? `<a class="btn" style="min-height:40px;padding:0 12px;font-size:15px" href="mailto:${esc(m.e)}">Reply</a>` : ''}<button data-rd="${m.id}">${m.un ? 'Mark as read' : 'Mark as new'}</button><button class="no" data-md="${m.id}">Delete</button></div></div>`).join('') || '<p class="mut">No messages</p>'}</div>`;
  else if (p === 'links')
    box.innerHTML =
      h(
        'CV and links',
        'Clear a link and its button goes away. To switch one off and keep it, open All links.',
      ) +
      `<div class="fm"><label>CV (PDF)<input type="file" id="k-cv" accept="application/pdf"></label><p class="mut">${S.link.cv ? `Now: <a href="${esc(S.link.cv)}" target="_blank" rel="noopener">${esc(S.link.cvName || 'CV')}</a> <button id="k-nocv" style="margin-left:8px">Remove</button>` : 'No CV yet'}</p>${[
        ['email', 'Email', 'email'],
        ['linkedin', 'LinkedIn', 'url'],
        ['github', 'GitHub', 'url'],
        ['scholar', 'Google Scholar', 'url'],
        ['orcid', 'ORCID', 'url'],
      ]
        .map(([k, t, y]) => tx2('k-' + k, t, S.link[k], `type="${y}"`))
        .join('')}</div>`;
  else {
    box.innerHTML =
      h('Security', 'Only the owner account can open this page, and the server checks it for every change.') +
      `<div class="act2" style="margin:20px 0 6px"><button id="z-out">Sign out</button><button id="z-all">Sign out on every device</button><a class="btn" style="min-height:40px;font-size:15px" href="/admin/forgot-password">Change password by email code</a></div><h3 style="margin:32px 0 4px">Older versions</h3><p class="mut">The site keeps the last 20 versions of your content. Messages are not part of them.</p><div id="vers"><p class="mut">Loading...</p></div>`;
    api
      .versions()
      .then(L => {
        if ($('vers'))
          $('vers').innerHTML =
            L.map(
              v =>
                `<div class="li"><b>${esc(new Date(v.at).toLocaleString())}</b><div class="act2"><button data-back="${v.id}">Bring back</button></div></div>`,
            ).join('') || '<p class="mut">No older version yet</p>';
      })
      .catch(x => {
        if ($('vers')) $('vers').textContent = x.message;
      });
  }
}
const done = (t, undo) => {
    draw();
    panel();
    keep();
    say(t, undo);
  },
  save0 = () => (last = structuredClone(S)),
  soft = () => {
    draw();
    keep();
  };
export function open(on) {
  $('admin').hidden = !on;
  $('site').hidden = on;
  $('adm').hidden = !on;
  $('ftr').hidden = on;
  $('bot').hidden = on || !S.bot.on;
  if (on) panel();
  if (!on) nameIn();
  scrollTo({ top: 0, behavior: 'instant' });
}
$('adm').onclick = () => open(false);
$('ft').onclick = () => open(true);
document.querySelector('header nav').onclick = () => {
  if (!$('admin').hidden) open(false);
};
export const setMessages = L => {
  MSG = L;
};
const go = k => {
  set_eid(0);
  panel(k);
  keep();
  scrollTo({ top: 0, behavior: 'instant' });
};
$('mn').onclick = e => {
  const b = e.target.closest('[data-m]');
  if (b) go(b.dataset.m);
};
function readImg(input, ok, bad) {
  const f = input.files[0];
  if (!f) return;
  if (!/^image\/(jpeg|png|webp)$/.test(f.type)) {
    input.value = '';
    return bad('Use a JPG, PNG or WebP picture.');
  }
  if (f.size > 15e6) {
    input.value = '';
    return bad('This picture is larger than 15 MB.');
  }
  const u = URL.createObjectURL(f),
    m = new Image();
  m.onload = () => {
    const k = Math.min(1, 1400 / Math.max(m.naturalWidth, m.naturalHeight)),
      c = document.createElement('canvas');
    c.width = Math.max(1, m.naturalWidth * k);
    c.height = Math.max(1, m.naturalHeight * k);
    c.getContext('2d').drawImage(m, 0, 0, c.width, c.height);
    URL.revokeObjectURL(u);
    say('Uploading...');
    c.toBlob(
      async b => {
        try {
          if (!b || b.type !== 'image/webp')
            b = await new Promise(r =>
              c.toBlob(r, f.type === 'image/png' ? 'image/png' : 'image/jpeg', 0.86),
            );
          ok(await api.upload(b));
          $('msg').classList.remove('on');
        } catch (x) {
          input.value = '';
          bad(x.message);
        }
      },
      'image/webp',
      0.84,
    );
  };
  m.onerror = () => {
    input.value = '';
    bad('This picture could not be opened.');
  };
  m.src = u;
}
const lkAt = key => {
  const [g, w, k] = key.split('|');
  return [g === 'c' ? S.c[w.split(':')[0]].find(o => o.id === +w.split(':')[1]) : S[g], k];
};
$('box').oninput = e => {
  const i = e.target.id,
    v = e.target.value;
  if (e.target.dataset.lk) {
    const [o, k] = lkAt(e.target.dataset.lk),
      t = v.trim();
    e.target.setAttribute('aria-invalid', !!t && (k === 'email' ? !/^[^\s@]+@[^\s@]+$/.test(t) : !safe(t)));
    o[k] = t;
    return soft();
  }
  if (e.target.dataset.tx) {
    if (v.trim()) S.txt[e.target.dataset.tx] = v.trim();
    else delete S.txt[e.target.dataset.tx];
    return soft();
  }
  if (/^xo?-/.test(i)) {
    $('err').textContent = '';
    prev();
    return keep();
  }
  if (i.startsWith('b-') && !/^b-(on|doll|img\d?)$/.test(i)) S.bot[i.slice(2)] = v;
  else if (i.startsWith('f-') && i !== 'f-logo') S.fnd[i.slice(2)] = v;
  else if (i.startsWith('p-')) S.prof[i.slice(2)] = v;
  else if (i.startsWith('s-')) (S.sec[i.slice(4)] ||= {})[i[2]] = v;
  else if (i.startsWith('c-'))
    S.lc[i.slice(2)] = e.target.type === 'number' ? Math.max(0, Math.min(9999, parseInt(v) || 0)) : v.trim();
  else if (i.startsWith('k-') && !/cv$/.test(i)) S.link[i.slice(2)] = v.trim();
  else return;
  soft();
};
$('box').onchange = e => {
  const i = e.target.id;
  if (e.target.dataset.lo) {
    const [o, k] = lkAt(e.target.dataset.lo),
      on = e.target.checked;
    o.loff = (o.loff || []).filter(x => x !== k);
    if (!on) o.loff.push(k);
    e.target.nextElementSibling.textContent = on ? 'Public' : 'Admin only';
    e.target.closest('.lkr').classList.toggle('offl', !on);
    soft();
    return say(on ? 'Public now: visitors can open this link.' : 'Admin only now. The link is saved.');
  }
  if (e.target.dataset.big)
    return readImg(
      e.target,
      u => {
        S.big[e.target.dataset.big] = u;
        done('Photo changed.');
      },
      say,
    );
  if (e.target.dataset.fx) {
    (S.sec[e.target.dataset.fx] ||= {}).fx = e.target.value;
    soft();
    return cover(e.target.value, e.target.value, 'Bulb', false, () => {});
  }
  if (i === 'r-fx') {
    S.fxOn = e.target.checked;
    soft();
    return say(S.fxOn ? 'Page effects are on.' : 'Page effects are off.');
  }
  if (i === 'r-empty') {
    S.empty = e.target.checked;
    soft();
    return say(S.empty ? 'Empty cards are shown.' : 'Only filled cards are shown.');
  }
  if (i === 'xm') {
    const fs = [...e.target.files],
      al2 = $('x-album').value.trim();
    return Promise.all(
      fs.slice(0, 40).map(
        f =>
          new Promise(r =>
            readImg(
              { files: [f] },
              u => r([f, u]),
              () => r(null),
            ),
          ),
      ),
    ).then(L => {
      L = L.filter(Boolean);
      L.forEach(([f, u]) =>
        S.c.pics.unshift({
          id:
            Math.max(
              0,
              ...Object.values(S.c)
                .flat()
                .map(q => q.id || 0),
            ) + 1,
          title: f.name
            .replace(/\.\w+$/, '')
            .replace(/[_-]+/g, ' ')
            .slice(0, 60),
          album: al2,
          about: '',
          img: u,
        }),
      );
      done(
        `${L.length} photo${L.length === 1 ? '' : 's'} published${L.length < fs.length ? `, ${fs.length - L.length} not used` : ''}.`,
      );
    });
  }
  if (i === 'x-img')
    readImg(
      e.target,
      u => {
        set_pic(u);
        $('px').innerHTML = thumb();
        prev();
        keep();
      },
      t => ($('err').textContent = t),
    );
  if (i === 'b-on') {
    S.bot.on = e.target.checked;
    soft();
    return say(S.bot.on ? 'The chatbot is shown.' : 'The chatbot is hidden.');
  }
  if (/^b-img\d?$/.test(i))
    readImg(
      e.target,
      u => {
        if (i !== 'b-img' && !S.bot.img) return say('Add her main picture first.');
        S.bot[i.slice(2)] = u;
        done('Her picture is on the site.');
      },
      say,
    );
  if (i === 'b-doll') {
    S.bot.doll = e.target.checked;
    soft();
    return say('Saved.');
  }
  if (i === 'f-logo')
    readImg(
      e.target,
      u => {
        S.fnd.logo = u;
        done('Logo changed.');
      },
      say,
    );
  if (i === 'k-cv') {
    const f = e.target.files[0];
    if (!f) return;
    if (f.type !== 'application/pdf') {
      e.target.value = '';
      return say('Use a PDF file.');
    }
    if (f.size > 4e6) {
      e.target.value = '';
      return say('This PDF is larger than 4 MB.');
    }
    say('Uploading...');
    api
      .upload(f)
      .then(u => {
        S.link.cv = u;
        S.link.cvName = f.name.slice(0, 80);
        done('Your new CV is public.');
      })
      .catch(x => say(x.message));
  }
};
$('box').onclick = e => {
  const b = e.target.closest('button'),
    d = b?.dataset;
  if (!b) return;
  const L = S.c[page],
    at2 = id => L.findIndex(o => o.id === +id);
  if (b.id === 'k-nocv') {
    S.link.cv = S.link.cvName = '';
    return done('CV removed.');
  }
  if (b.id === 'w-off') {
    S.now.on = !S.now.on;
    return done(S.now.on ? 'Status is shown.' : 'Status is hidden.');
  }
  if (b.id === 'xd') {
    draft = true;
    return $('xf').requestSubmit();
  }
  if (b.id === 'b-noimg') {
    S.bot.img = S.bot.img2 = S.bot.img3 = '';
    return done('The first pictures are back.');
  }
  if (b.id === 'f-nologo') {
    S.fnd.logo = '';
    return done('The written name is back.');
  }
  if (b.id === 'xc') {
    set_eid(0);
    panel();
    return keep();
  }
  if (b.id === 'npic') {
    set_pic('');
    $('x-img').value = '';
    $('px').innerHTML = '';
    prev();
    return keep();
  }
  if (d.try) return cover(fxOf(d.try), secName(d.try), FXM[d.try]?.[1], S.sec[d.try]?.c === 'pink', () => {});
  if (d.bn) {
    S.bot.hi = S.bot.hi.replaceAll(S.bot.name, d.bn);
    S.bot.name = d.bn;
    return done(`Her name is ${d.bn}.`);
  }
  if (d.go) return go(d.go);
  if (d.bigx) {
    delete S.big[d.bigx];
    return done('First photo is back.');
  }
  if (d.col) {
    const o = (S.sec[d.col] ||= {});
    o.c = o.c === 'pink' ? '' : 'pink';
    done('Colour changed.');
    $('box').querySelector(`[data-col="${d.col}"]`)?.focus();
  }
  if (d.ed) {
    set_eid(+d.ed);
    panel();
    keep();
    $('xf').scrollIntoView({ block: 'center' });
    $('xf').querySelector('input,textarea').focus({ preventScroll: true });
  }
  if (d.mv) {
    const [id, s2] = d.mv.split(','),
      i = at2(id),
      [o] = L.splice(i, 1);
    L.splice(i + +s2, 0, o);
    done('Moved.');
    $('box').querySelector(`[data-mv="${d.mv}"]`)?.focus();
  }
  if (d.hd) {
    const o = L[at2(d.hd)];
    o.off = !o.off;
    done(`${o.title} is ${o.off ? 'hidden' : 'shown'}.`);
  }
  if (d.rm) {
    save0();
    const [o] = L.splice(at2(d.rm), 1);
    if (eid === o.id) set_eid(0);
    done(`${o.title} deleted.`, 1);
  }
  if (d.sh) {
    const o = (S.sec[d.sh] ||= {});
    o.off = !o.off;
    done(`Section ${o.off ? 'hidden' : 'shown'}.`);
  }
  if (d.sm) {
    const [id, s2] = d.sm.split(',');
    if (!S.order.length) S.order = SECS.map(x => x.id);
    const i = S.order.indexOf(id);
    S.order.splice(i, 1);
    S.order.splice(i + +s2, 0, id);
    done('Section moved.');
  }
  if (d.al) {
    if (S.alg.includes(d.al)) S.alg = S.alg.filter(x => x !== d.al);
    else if (S.alg.length < AL.length - 1) S.alg.push(d.al);
    else return say('Keep at least one.');
    done('Saved.');
  }
  if (d.rd) {
    const m = MSG.find(x => x.id === +d.rd);
    return api
      .readMessage(m.id, !!m.un)
      .then(() => {
        m.un = m.un ? 0 : 1;
        panel();
      })
      .catch(x => say(x.message));
  }
  if (d.md) {
    if (b.dataset.sure)
      return api
        .deleteMessage(+d.md)
        .then(() => {
          MSG = MSG.filter(x => x.id !== +d.md);
          panel();
          say('Message deleted.');
        })
        .catch(x => say(x.message));
    b.dataset.sure = 1;
    b.textContent = 'Delete for ever?';
  }
  if (b.id === 'z-out') return api.logout(false);
  if (b.id === 'z-all') return api.logout(true).catch(x => say(x.message));
  if (d.back) {
    if (!b.dataset.sure) {
      b.dataset.sure = 1;
      b.textContent = 'Yes, bring it back';
      return;
    }
    return api
      .restore(+d.back)
      .then(() => location.reload())
      .catch(x => say(x.message));
  }
};
$('box').onsubmit = e => {
  e.preventDefault();
  if (page === 'now') {
    const v = k => $('w-' + k).value.trim();
    if (!v('doing')) return ($('err').textContent = 'Write what you are doing first.');
    Object.assign(S.now, {
      on: true,
      doing: v('doing'),
      mood: v('mood'),
      free: v('free'),
      more: v('more'),
      days: Math.max(1, Math.min(365, +v('days') || 14)),
      at: Date.now(),
    });
    return done('Your new status is public.');
  }
  const o = get(),
    dr = draft;
  draft = false;
  let bad = '';
  for (const [k, l, t] of F[page][1]) {
    if (t === 'must' && !o[k]) bad ||= `Add this first: ${l.toLowerCase()}.`;
    if (t === 'url' && o[k] && !safe(o[k])) bad ||= 'The link must start with https://';
    if (t === 'geo' && (o[k] === '' || !isFinite(o[k]) || Math.abs(o[k]) > 180))
      bad ||= 'Write the place as a number, like 52.5';
    if (t === 'yt' && !yid(o[k])) bad ||= 'Paste a full YouTube video link.';
  }
  if (+o.of && +o.n > +o.of) bad ||= 'The first number cannot be bigger than the total.';
  if (o.color && !/^#[0-9a-f]{3,6}$/i.test(o.color)) bad ||= 'Write the colour like #61dafb.';
  $('err').textContent = bad;
  if (bad) return;
  const L = S.c[page];
  if (eid) {
    const x = L.find(q => q.id === eid);
    Object.assign(x, o);
    delete x.todo;
    set_eid(0);
    done('Changes saved.');
  } else {
    o.id =
      Math.max(
        0,
        ...Object.values(S.c)
          .flat()
          .map(q => q.id || 0),
      ) + 1;
    if (dr) o.off = true;
    if (/^(vid|paper|lcp)$/.test(page)) L.unshift(o);
    else L.push(o);
    done(dr ? 'Saved. Only you see it. Press Show to publish.' : 'Published on your site.');
  }
};
