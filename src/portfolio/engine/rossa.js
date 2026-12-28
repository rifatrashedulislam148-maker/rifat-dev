// The chat assistant: her face, her window, and answers taken from the page.
import { hub } from './hub';
import { api } from './api';
import { $, LK, S, esc, okImg, shown, still } from './core';
import { ORDER } from './icons';
import { DOLL } from './art';
import { isTodo, li3, secName } from './cards';
import { ago, nowOn } from './status';
import { BASE, gn } from './sections';

const FACE = ['/portfolio/rossa.webp', '/portfolio/rossa-speaking.webp', '/portfolio/rossa-blink.webp'],
  faces = () => {
    const o = S.bot;
    return okImg(o.img) ? [o.img, okImg(o.img2) ? o.img2 : '', okImg(o.img3) ? o.img3 : ''] : FACE;
  };
const faceHtml = () =>
  S.bot.doll
    ? DOLL
    : `<span class="fc3">${faces()
        .map((u, i) => (u ? `<img class="f${i}" src="${u}" alt="">` : ''))
        .join('')}</span>`;
let CH = [],
  busy = 0,
  tkT;
const talk = ms => {
  if (still) return;
  $('bot').classList.add('tk3');
  clearTimeout(tkT);
  tkT = setTimeout(() => $('bot').classList.remove('tk3'), ms);
};
function answer(q) {
  const x = ' ' + q.toLowerCase().replace(/[?!.,;:()"“”]/g, ' ') + ' ',
    has = r => r.test(x),
    on = id => !$(id).hidden,
    A = (t, id, sure = true) => ({ t, id: id && on(id) ? id : '', sure });
  const words = [
    ...new Set(
      x
        .split(/\s+/)
        .filter(
          w =>
            w.length > 2 &&
            !/^(the|and|for|you|your|his|her|has|have|does|did|what|who|how|why|when|where|which|with|about|tell|can|are|was|rifat|ki|kon|tar|amar|kore|koro|achae|ache|ase)$/.test(
              w,
            ),
        ),
    ),
  ];
  const score = t => {
    const s = ' ' + (t || '').toLowerCase() + ' ';
    return words.reduce((n, w) => n + (s.includes(w) ? 1 : 0), 0);
  };
  // 1. What Rifat taught her in admin
  const qa = shown('qa')
    .map(o => [score(o.title), o])
    .sort((a, b) => b[0] - a[0])[0];
  if (qa && qa[0] >= Math.max(1, Math.min(2, words.length))) return A(qa[1].about);
  // 2. Private things stay private
  if (
    has(
      /\b(password|admin|secret|module|modules|source code|database|api key|phone|address|gf|girlfriend|salary)\b|পাসওয়ার্ড|মডিউল|গোপন/,
    )
  )
    return A('That is private, so I cannot share it. You can ask Rifat with the contact form.', 'contact');
  if (has(/^\s*(hi|hello|hey|hlw|salam|assalamu|privet)\b|হ্যালো|সালাম|হাই/)) return A(S.bot.hi);
  if (has(/who are you|your name|tumi ke|are you (a )?(human|real|bot|ai)|তুমি কে|তোমার নাম/))
    return A(
      `I am ${S.bot.name}, an AI assistant on this site, not a person. I answer only from what Rifat has written here.`,
    );
  if (has(/thank|dhonnobad|ধন্যবাদ|spasibo/))
    return A('You are welcome! Anything else you want to know about Rifat?');
  const own = t => 'In his own words: “' + t + '”';
  // Asked for her opinion of him, she is his fan. The words come from the admin: Chatbot and form
  if (
    S.bot.fan &&
    !has(/bella|campora|serenity|houseviz|research|project|paper|গবেষণা|প্রজেক্ট/) &&
    has(
      /\bfan\b|talent|genius|impressive|special|amazing|awesome|opinion|(do|did) you (like|love|admire)|you think (of|about) (him|rifat)|what is he like|is (he|rifat) (really |any )?(good|smart|nice)( |$)(?!at )|(rifat|se|she|chele|manush) (kemon|kmn)|kemon (chele|manush)|(কেমন|ফ্যান|প্রতিভা|পছন্দ)/,
    )
  )
    return A(S.bot.fan, 'about', !/kemon|kmn/.test(x));
  if (
    has(
      /hire|hiring|recruit|why should|why him|strength|strong|best at|candidate|summary|overview|introduce|everything|sob bolo|bistarito|নিয়োগ|সব বলো|সংক্ষেপে/,
    )
  ) {
    const E = shown('education').find(o => o.state === 'Now'),
      X = shown('experience').map(o => `${o.title}, ${o.at}`),
      top = shown('project')
        .slice(0, 3)
        .map(o => o.title)
        .join(', '),
      P = shown('paper');
    return A(
      [
        'Rifat at a glance',
        E && `• Studies: ${E.title}, ${E.at}`,
        X.length && `• Experience: ${X.join('; ')}`,
        top && `• Built: ${top}`,
        `• Works with: ${hub.T.slice(0, 3)
          .flatMap(g => g[1].slice(0, 4).map(y => y[0]))
          .join(', ')}`,
        shown('area').length &&
          `• Research interests: ${shown('area')
            .slice(0, 4)
            .map(o => o.title)
            .join(', ')}`,
        P.length &&
          `• Papers: ${ORDER.filter(z => P.some(o => o.status === z))
            .map(z => `${P.filter(o => o.status === z).length} ${z.toLowerCase()}`)
            .join(', ')}`,
        S.prof.open && `• Now: ${S.prof.open}`,
      ]
        .filter(Boolean)
        .join('\n') + '\n\nEvery point has a part on this page, so you can check it.',
      'about',
    );
  }
  if (
    has(/doing now|right now|currently|current status|status\b|mood|busy|ki kort|ki korch|এখন কী|মুড/) &&
    !has(/bella/)
  )
    return nowOn()
      ? A(
          `Right now: ${S.now.doing}.\nMood: ${S.now.mood.toLowerCase()}. ${S.now.free}.\nHe updated this ${ago(S.now.at)}.`,
        )
      : A('He has not shared a status right now.');
  if (
    has(/hobb|free time|fun|enjoy|interests outside|shokh|শখ|music|travel|space|ocean/) &&
    shown('hob').length
  )
    return A('In his free time:\n' + li3(shown('hob').map(o => o.title)), 'moments');
  if (has(/available|availability|internship|intern\b|join|remote|relocat|notice|freelance/))
    return A(
      `${S.prof.open ? S.prof.open + '. ' : ''}For dates, internships or remote work, please ask him directly. The form has a topic for it.`,
      'contact',
    );
  if (has(/proposal|presentation|slides|thesis|প্রস্তাব|প্রেজেন্টেশন/)) {
    const L = shown('doc').filter(o => !isTodo(o.title));
    return L.length
      ? A(li3(L.map(o => `${o.type}: ${o.title}`)) + '\nYou can ask for a copy.', 'docs')
      : A('None are shared yet.', 'contact');
  }
  // 3. Scores: only real ones
  const sc =
    shown('ach').find(o =>
      has(
        new RegExp(
          '\\b' +
            o.title
              .toLowerCase()
              .replace(/s$/, '')
              .replace(/[^a-z0-9 ]/g, '') +
            's?\\b',
        ),
      ),
    ) ||
    (has(/\b(gpa|result|grade)\b|সিজিপিএ|রেজাল্ট/) && shown('ach').find(o => o.title === 'CGPA'));
  if (sc)
    return sc.v && !sc.tmp
      ? A(`${sc.title}: ${sc.v}${sc.d ? '\n' + sc.d : ''}`, 'scores')
      : A(`Rifat has not added his ${sc.title} yet. You can ask him with the contact form.`, 'contact');
  // 4. A thing named in the question
  if (has(/bella\s?rossa|campora|startup|start up|company|founder|বেলারোসা|স্টার্টআপ/)) {
    const F2 = shown('fut');
    if (has(/future|plan|next|later|roadmap|vision|vobisshot|ভবিষ্যৎ/) && F2.length)
      return A(
        F2.map(o => `${o.title} (${o.state})\n${li3((o.items || '').split('\n'))}`).join('\n\n'),
        'founder',
      );
    return A(
      own(S.fnd.text.replace(/\*/g, '')) + '\n\nStatus: ' + S.fnd.facts.split('\n').at(-1) + '.',
      'founder',
    );
  }
  const pj = shown('project').find(o =>
    has(
      new RegExp(
        o.title
          .toLowerCase()
          .split(' ')[0]
          .replace(/[^a-z0-9ঀ-৿]/g, '') || '$^',
      ),
    ),
  );
  if (pj) return A(`${pj.title}\n${own(pj.about)}`, 'projects');
  const sk = shown('skill').find(o => x.includes(' ' + o.title.toLowerCase() + ' '));
  if (sk)
    return A(
      `Yes, ${sk.title} is on his list${sk.note ? ` (he calls it “${sk.note}”)` : ''}.${sk.where ? ` He used it in ${sk.where}.` : ''}`,
      'skills',
    );
  // 5. Topics
  if (has(/paper|publication|publish|journal|conference|পেপার|প্রকাশ/)) {
    const L = shown('paper');
    return L.length
      ? A(
          `Rifat has ${L.length} paper${L.length > 1 ? 's' : ''} listed.\n` +
            L.map(
              o => `• ${isTodo(o.title) ? 'Title not shown yet' : o.title}: ${o.status.toLowerCase()}`,
            ).join('\n'),
          'papers',
        )
      : A('No papers are listed yet.');
  }
  if (has(/research|interest|gobeshona|গবেষণা|phd|master|supervis|professor|lab\b/))
    return A(
      `${S.prof.open ? S.prof.open + '.\n' : ''}His research areas:\n${li3(shown('area').map(o => o.title))}`,
      'research',
    );
  if (has(/project|kaj|প্রজেক্ট|built|build|portfolio/))
    return A(
      'His projects:\n' +
        li3(shown('project').map(o => `${o.title}: ${o.about.split('. ')[0].replace(/\.$/, '')}.`)),
      'projects',
    );
  if (has(/skill|tool|language|editor|ide\b|tech|stack|programming|framework|স্কিল|ভাষা/))
    return A(
      'What he works with:\n' +
        li3(
          hub.T.filter(g => g[1].length).map(
            ([, a], i) =>
              `${gn(i)}: ${a
                .slice(0, 7)
                .map(y => y[0])
                .join(', ')}`,
          ),
        ),
      'skills',
    );
  if (has(/study|studies|education|university|college|school|degree|versity|porashona|পড়া|বিশ্ববিদ্যালয়/))
    return A(
      li3(
        shown('education')
          .filter(o => o.state !== 'Planned')
          .map(o => `${o.title}, ${o.at}, ${o.year}`),
      ),
      'path',
    );
  if (has(/teach|video|youtube|channel|lesson|tutor|পড়ান|ভিডিও/))
    return A(
      `${S.link.yname}\n${own(S.link.yabout)}\nThere are ${shown('vid').length} videos here.`,
      'teach',
    );
  if (has(/algorithm|dsa|leetcode|data structure|sort|অ্যালগরিদম/))
    return A(
      'You can watch these run live on this page:\n' +
        li3(hub.AL.map(y => y[0]).filter(y => !S.alg.includes(y))),
      'dsa',
    );
  if (has(/course|subject|কোর্স/))
    return A(
      'Some of his courses:\n' +
        li3(
          shown('course')
            .slice(0, 8)
            .map(o => o.title),
        ),
      'base',
    );
  if (has(/experience|job|career|chakri|অভিজ্ঞতা|চাকরি/))
    return A(li3(shown('experience').map(o => `${o.title}, ${o.at}`)), 'path');
  if (has(/\bcv\b|resume/))
    return A(
      S.link.cv
        ? 'His CV is on the first screen.'
        : 'The CV is not added yet. Please ask him with the contact form.',
      'contact',
    );
  if (has(/contact|email|mail|hire|message|jogajog|যোগাযোগ|linkedin|github/))
    return A(
      `${LK().email ? `Email: ${LK().email}\nOr use` : 'Please use'} the form, and he will reply by email.`,
      'contact',
    );
  if (has(/rifat|who is|about|ke\b|রিফাত|কে/))
    return A(own(S.prof.say) + '\n' + li3(shown('about').map(o => `${o.title}: ${o.about}`)), 'about');
  // 6. Closest text on the site, or an honest no
  const all = [
    ['int', 'research'],
    ['area', 'research'],
    ['stu', 'studies'],
    ['course', 'base'],
    ['jr', 'studies'],
    ['pat', 'dsa'],
    ['notes', 'path'],
    ['yr', 'path'],
    ['vid', 'teach'],
    ['own', ''],
  ]
    .flatMap(([k, id]) => shown(k).map(o => [score(`${o.title} ${o.about || o.method || ''}`), o, id]))
    .sort((a, b) => b[0] - a[0])[0];
  if (all && all[0] >= 2) return A(`${all[1].title}\n${all[1].about || all[1].method || ''}`, all[2], false);
  return A(
    'I do not know that, and I will not guess. Ask Rifat with the contact form and he will tell you himself.',
    'contact',
    false,
  );
}
export function drawBot() {
  {
    const f = faceHtml();
    if (drawBot.f !== f) {
      drawBot.f = f;
      $('bb').innerHTML = f + '<span id="bt2"></span>';
      $('bav').innerHTML = f;
    }
  }
  $('bot').hidden = !S.bot.on || $('admin')?.hidden === false;
  $('bn').textContent = S.bot.name;
  $('bb').setAttribute('aria-label', `Ask ${S.bot.name} about Rifat`);
  $('bt2').textContent = `Chat with ${S.bot.name}`;
  if (!CH.length) CH = [{ a: S.bot.hi }];
  if (CH.length === 1) CH[0].a = S.bot.hi;
  log();
}
function log() {
  $('lg2').innerHTML =
    CH.map(m =>
      m.q
        ? `<p class="q">${esc(m.q)}</p>`
        : m.w
          ? '<p class="a wt" aria-label="Typing"><i></i><i></i><i></i></p>'
          : `<div class="a">${esc(m.a).replace(/\n/g, '<br>')}${m.id ? `<button data-to="${m.id}">See: ${esc(secName(m.id))}</button>` : ''}</div>`,
    ).join('') +
    (CH.length < 3
      ? `<div class="sg">${S.bot.ask
          .split('\n')
          .map(y => y.trim())
          .filter(Boolean)
          .slice(0, 6)
          .map(y => `<button data-ask="${esc(y)}">${esc(y)}</button>`)
          .join('')}</div>`
      : '');
  $('lg2').scrollTop = 1e6;
}
function ask(q, local) {
  q = q.trim().slice(0, 300);
  if (!q || busy) return;
  busy = 1;
  const past = CH.filter(m => m.q || m.a)
    .slice(-4)
    .map(m => (m.q ? { role: 'user', content: m.q } : { role: 'assistant', content: m.a.slice(0, 500) }));
  CH.push({ q }, { w: 1 });
  log();
  const own = answer(q),
    pause = new Promise(r => setTimeout(r, still ? 0 : 750));
  const get =
    local || (own.sure && !/[\u0980-\u09ff]/.test(q))
      ? Promise.resolve(null)
      : api.chat(q, past).catch(() => null);
  Promise.all([get, pause]).then(([r]) => {
    r = r ? { t: r.answer, id: BASE[r.section] && !$(r.section).hidden ? r.section : '' } : own;
    CH.pop();
    CH.push({ a: r.t, id: r.id });
    if (CH.length > 40) CH = CH.slice(-40);
    busy = 0;
    log();
    talk(Math.min(5200, 900 + r.t.length * 16));
  });
}
const bopen = v => {
  $('bp').hidden = !v;
  $('bot').classList.toggle('op', v);
  $('bb').setAttribute('aria-expanded', v);
  if (v) {
    if (CH.length === 1) talk(2600);
    $('lg2').scrollTop = 1e6;
    $('bi').focus({ preventScroll: true });
  } else $('bb').focus({ preventScroll: true });
};
$('bb').onclick = () => bopen($('bp').hidden);
$('bx').onclick = () => bopen(false);
$('bp').onkeydown = e => {
  if (e.key === 'Escape') bopen(false);
};
$('bf').onsubmit = e => {
  e.preventDefault();
  const v = $('bi').value;
  $('bi').value = '';
  ask(v);
};
$('lg2').onclick = e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.ask) {
    ask(b.dataset.ask, true);
    $('bi').focus({ preventScroll: true });
  }
  if (b.dataset.to) {
    if (innerWidth < 700) bopen(false);
    hub.pageGo(b.dataset.to);
  }
};
