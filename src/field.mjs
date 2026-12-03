import { characters, timeline, news, videos, quiz } from './data.mjs';
import { defaults, parsePlan, planMarathon, planText, readiness, answerScore, timeLabel, dayEntries, sharedPlanLink, readSharedPlan } from './logic.mjs';

const prefix = 'doomsday-field-v1:';
const fallbackValues = new Map();
function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(prefix + key)) ?? fallbackValues.get(key) ?? fallback; } catch { return fallbackValues.get(key) ?? fallback; }
}
function store(key, value) {
  fallbackValues.set(key, value);
  try { localStorage.setItem(prefix + key, JSON.stringify(value)); return true; } catch { return false; }
}
function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text != null) node.textContent = text;
  return node;
}
function add(parent, ...nodes) {
  parent.append(...nodes);
  return parent;
}
function button(label, action, cls = 'f-button') {
  const btn = el('button', cls, label);
  btn.type = 'button';
  btn.addEventListener('click', action);
  return btn;
}
function link(label, url, external = false, cls = 'f-link') {
  const node = el('a', cls, label);
  if (external) {
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== 'https:') return el('span', '', label);
      node.href = parsed.href;
    } catch { return el('span', '', label); }
    node.target = '_blank';
    node.rel = 'noopener noreferrer';
  } else node.href = url;
  return node;
}
function sectionTitle(title, subtitle) {
  const head = add(el('header', 'f-head'), el('h1', '', title));
  if (subtitle) head.append(el('p', '', subtitle));
  return head;
}
function section(label, className = '') {
  return add(el('section', 'f-section ' + className), el('h2', '', label));
}
function select(label, key, options, value) {
  const control = el('select');
  control.name = key;
  for (const [id, name] of options) {
    const o = el('option', '', name);
    o.value = id;
    control.append(o);
  }
  control.value = value;
  return add(el('label', 'f-control'), el('span', '', label), control);
}
function number(label, key, value, min, max, step) {
  const control = el('input');
  Object.assign(control, { type: 'number', name: key, value, min, max, step, required: true });
  return add(el('label', 'f-control'), el('span', '', label), control);
}
function accessibleStatus() {
  const node = el('p', 'f-status');
  node.setAttribute('role', 'status');
  return node;
}
async function copyText(text, status, parent) {
  try {
    await navigator.clipboard.writeText(text);
    status.textContent = 'Copied to clipboard.';
  } catch {
    parent.querySelector('.f-copy-text')?.remove();
    const field = el('textarea', 'f-copy-text');
    field.readOnly = true;
    field.value = text;
    field.setAttribute('aria-label', 'Text to copy');
    parent.append(field);
    field.focus();
    field.select();
    status.textContent = 'Select and copy the text below.';
  }
}
function shareAction(api, text, url, status, parent) {
  return async () => {
    try { await api.share(text, url); }
    catch (error) {
      if (error.name !== 'AbortError') await copyText(text + (url ? '\n' + url : ''), status, parent);
    }
  };
}
function breakdown(title, detail) {
  return add(el('div', 'f-row'), el('span', '', title), el('span', 'f-secondary', detail));
}

function planner(page, api) {
  let settings;
  try { settings = parsePlan(read('planner', defaults)); } catch { settings = defaults; }
  let shared = readSharedPlan(location.href, api.titles);
  if (shared) settings = shared.options;
  const form = el('form', 'f-form');
  const status = accessibleStatus();
  const output = el('div', 'f-results');
  const formTitle = el('h2', '', 'Your viewing budget');
  const fields = add(el('div', 'f-fields'),
    number('Days available', 'days', settings.days, 1, 90, 1),
    number('Hours per day', 'hours', settings.hours, 0.25, 24, 0.25),
    select('Watch priority', 'priority', [['Essential', 'Essential only'], ['Recommended', 'Essential + recommended'], ['Context', 'All priorities']], settings.priority),
    select('Format', 'format', [['All', 'Films and series'], ['Film', 'Films only'], ['Series', 'Series only']], settings.format));
  const submit = el('button', 'f-button f-primary', 'Build schedule');
  submit.type = 'submit';
  const reset = button(shared ? 'Use my watchlist' : 'Reset', () => {
    shared = null;
    reset.textContent = 'Reset';
    history.replaceState(history.state, '', location.pathname + '#planner');
    for (const [key, value] of Object.entries(defaults)) form.elements.namedItem(key).value = value;
    form.requestSubmit();
  }, 'f-button f-quiet');
  add(form, formTitle, fields, add(el('div', 'f-actions'), submit, reset), status);
  function update(schedule) {
    output.replaceChildren();
    const panel = section(shared ? 'Shared schedule' : 'Your schedule');
    if (!schedule.selected.length) {
      panel.append(el('p', 'f-muted', 'No unwatched titles match this selection. Change priority or format to include more titles.'));
      output.append(panel);
      return;
    }
    panel.append(el('p', 'f-summary', timeLabel(schedule.minutes) + ' scheduled across ' + schedule.days.length + ' of ' + schedule.options.days + ' available days.'));
    if (schedule.selected.some(t => t.type === 'Series')) {
      const estimated = [...schedule.days.flatMap(d => d.units), ...schedule.overflow].some(u => u.estimated);
      panel.append(el('p', 'f-muted', estimated ? 'Some episode runtimes are estimated from the season total. Episodes stay in order and films stay in one sitting.' : 'Episode runtimes are scheduled individually. Episodes stay in order and films stay in one sitting.'));
    }
    const list = el('ol', 'f-days');
    for (const day of schedule.days) {
      const item = el('li');
      const meta = add(el('div', 'f-day-meta'), el('span', '', 'Day ' + day.number), el('span', 'f-secondary', timeLabel(day.minutes)));
      const items = el('ul');
      for (const e of dayEntries(day.units)) {
        const title = button(e.label, () => api.openTitle(e.title.id), 'f-title-link');
        items.append(add(el('li'), title, el('span', 'f-secondary', timeLabel(e.minutes))));
      }
      list.append(add(item, meta, items));
    }
    panel.append(list);
    if (schedule.overflow.length || schedule.missing.length) {
      const overflow = section('Outside your schedule', 'f-overflow');
      overflow.append(el('p', '', 'Add days or increase your daily limit to include more of this watchlist.'));
      for (const e of dayEntries(schedule.overflow)) overflow.append(breakdown(e.label, timeLabel(e.minutes) + ' · ' + e.reason));
      for (const t of schedule.missing) overflow.append(breakdown(t.name, 'Runtime unavailable'));
      panel.append(overflow);
    }
    const text = planText(schedule);
    const feedback = accessibleStatus();
    const actions = add(el('div', 'f-actions'),
      button('Copy plan', () => copyText(text, feedback, panel)),
      button('Share plan', shareAction(api, text, sharedPlanLink(schedule, location.href), feedback, panel)));
    add(panel, actions, feedback);
    output.append(panel);
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    try {
      const schedule = planMarathon(shared?.titles ?? api.titles, shared ? new Set() : api.watched, Object.fromEntries(new FormData(form)));
      const saved = shared ? true : store('planner', schedule.options);
      if (shared) history.replaceState(history.state, '', sharedPlanLink(schedule, location.href));
      update(schedule);
      status.textContent = saved ? 'Schedule updated.' : 'Schedule updated for this visit. Browser storage is unavailable.';
    } catch (e) { status.textContent = e.message; }
  });
  add(page, sectionTitle('Marathon planner', 'Choose your viewing time. We’ll build a release-order schedule around the titles you still have to watch.'), form, output);
  update(planMarathon(shared?.titles ?? api.titles, shared ? new Set() : api.watched, settings));
}

function bestResult() {
  const best = read('bestQuiz', 0);
  return Number.isFinite(best) ? Math.max(0, Math.min(1, best)) : 0;
}
function downloadCard({ heading, score, caption }, status) {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 630;
  const ctx = canvas.getContext('2d');
  if (!ctx) { status.textContent = 'Image download is unavailable in this browser.'; return; }
  ctx.fillStyle = '#11150f';
  ctx.fillRect(0, 0, 1200, 630);
  ctx.save();
  ctx.translate(993, 290);
  ctx.rotate(-0.57);
  for (let i = 0; i < 18; i++) {
    ctx.strokeStyle = i % 4 === 0 ? '#70843b' : '#343e26';
    ctx.lineWidth = i % 4 === 0 ? 3 : 1;
    ctx.beginPath();
    ctx.ellipse(0, 0, 108 + i * 13, 185 + i * 18, i * 0.018, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
  ctx.fillStyle = '#d5fa50';
  ctx.font = 'bold 21px sans-serif';
  ctx.fillText('AVENGERS: DOOMSDAY READY', 62, 78);
  ctx.fillStyle = '#eef2df';
  ctx.font = 'bold 66px sans-serif';
  ctx.fillText(heading, 60, 194, 920);
  ctx.fillStyle = '#d5fa50';
  ctx.font = 'bold 194px sans-serif';
  ctx.fillText(score, 52, 392, 920);
  ctx.fillStyle = '#c5cbb7';
  ctx.font = '30px sans-serif';
  ctx.fillText(caption, 64, 475, 1050);
  ctx.fillRect(62, 531, 1076, 1);
  ctx.font = '21px sans-serif';
  ctx.fillText('Independent Marvel fan guide', 64, 586);
  canvas.toBlob(blob => {
    if (!blob) { status.textContent = 'Image download failed. You can still share the text result.'; return; }
    const url = URL.createObjectURL(blob);
    const a = el('a');
    a.href = url;
    a.download = 'avengers-doomsday-ready-' + heading.toLowerCase().replaceAll(' ', '-') + '.png';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    status.textContent = 'Your result card is ready to download.';
  }, 'image/png');
}
function meter(label, value) {
  const m = el('progress', 'f-meter');
  m.max = 100;
  m.value = value;
  m.setAttribute('aria-label', label);
  return m;
}

function progress(page, api) {
  const picked = api.titles.filter(t => api.watched.has(t.id));
  const score = readiness(api.titles, api.watched, bestResult());
  const left = api.titles.filter(t => !api.watched.has(t.id));
  const remaining = left.reduce((sum, t) => sum + (t.minutes || 0), 0);
  const percent = api.titles.length ? Math.round(100 * picked.length / api.titles.length) : 0;
  const snapshot = section('Your watch progress');
  add(snapshot, el('p', 'f-figure', percent + '%'), meter('Watch progress', percent),
    breakdown('Watched', picked.length + ' / ' + api.titles.length + ' titles'),
    breakdown('Viewing time left', timeLabel(remaining)),
    link('Open watch guide', '#guide', false, 'f-button'));
  const readinessPanel = section('Doomsday readiness', 'f-readiness');
  const caption = picked.length + ' of ' + api.titles.length + ' titles watched';
  const feedback = accessibleStatus();
  const scoreUrl = new URL(location.pathname, location.origin);
  scoreUrl.searchParams.set('score', String(score.score));
  scoreUrl.hash = 'progress';
  const shareText = 'My Doomsday readiness score is ' + score.score + '%. ' + caption + '.';
  const details = add(el('details', 'f-details'), el('summary', '', 'How the score works'));
  for (const part of score.parts) details.append(breakdown(part.label, part.weight + '% weight · ' + Math.round(part.earned * 100) + '% complete'));
  details.append(el('p', 'f-muted', 'Watching any title in a universe counts as exploring it. Your highest completed quiz percentage counts across difficulties.'));
  add(readinessPanel, el('p', 'f-figure', score.score + '%'), details,
    add(el('div', 'f-actions'),
      button('Share score', shareAction(api, shareText, scoreUrl.href, feedback, readinessPanel)),
      button('Save score card', () => downloadCard({ heading: 'Doomsday readiness', score: score.score + '%', caption }, feedback))),
    feedback);
  const groups = section('Progress by universe');
  for (const name of new Set(api.titles.map(t => t.universe))) {
    const all = api.titles.filter(t => t.universe === name);
    const seen = all.filter(t => api.watched.has(t.id)).length;
    add(groups, breakdown(name, seen + ' / ' + all.length), meter(name + ' progress', 100 * seen / all.length));
  }
  const progressFeedback = accessibleStatus();
  add(groups, add(el('div', 'f-actions'), button('Share watch progress', shareAction(api, 'I’ve watched ' + caption.replace(' watched', '') + ' in my Doomsday guide.', location.origin + location.pathname + '#guide', progressFeedback, groups)),
    link('Take the quiz', '#quiz', false, 'f-button')), progressFeedback);
  add(page, sectionTitle('My progress', 'Your watch history and quiz best are saved in this browser when device storage is available.'));
  const incoming = new URLSearchParams(location.search).get('score');
  if (incoming !== null && /^(?:100|[1-9]?\d)$/.test(incoming)) {
    page.append(add(section('Shared readiness card'), el('p', 'f-figure', incoming + '%'), el('p', 'f-muted', 'Your own watch progress appears below.')));
  }
  add(page,
    add(el('div', 'f-twin'), snapshot, readinessPanel), groups);
}

function quizPage(page, api) {
  const levels = [...new Set(quiz.map(q => q.level))];
  const panel = section('Choose a difficulty');
  const wrapper = el('div', 'f-quiz');
  const intro = sectionTitle('The Marvel quiz', 'Test your knowledge of the films, characters and timelines. Your best completed result contributes to Doomsday readiness.');
  add(page, intro, wrapper);
  const summaryText = accessibleStatus();
  function choose() {
    wrapper.replaceChildren(panel);
    panel.replaceChildren(el('h2', '', 'Choose a difficulty'));
    const actions = el('div', 'f-actions');
    for (const level of levels) {
      const pool = quiz.filter(q => q.level === level);
      actions.append(button(level + ' · ' + pool.length + ' questions', () => start(level, pool)));
    }
    add(panel, actions, summaryText);
    if (!levels.length) summaryText.textContent = 'No quiz questions are available.';
    const shared = new URLSearchParams(location.search);
    const level = shared.get('difficulty');
    const score = shared.get('correct');
    const count = quiz.filter(q => q.level === level).length;
    if (count && score !== null && /^\d{1,2}$/.test(score) && Number(score) <= count) {
      summaryText.textContent = 'Shared result: ' + score + '/' + count + ' on ' + level + '. Choose a difficulty for your own attempt.';
    }
  }
  function start(level, questions) {
    const answers = [];
    function draw(index) {
      const question = questions[index];
      const current = el('section', 'f-section');
      const qHead = el('h2', '', question.question);
      qHead.tabIndex = -1;
      const options = el('div', 'f-options');
      const explain = accessibleStatus();
      const next = button(index === questions.length - 1 ? 'See result' : 'Next question', () => {
        if (index === questions.length - 1) finish();
        else draw(index + 1);
      }, 'f-button f-primary');
      next.hidden = true;
      function answer(choice) {
        if (answers.length !== index) return;
        answers.push(choice);
        const correct = choice === question.answer;
        for (const [i, btn] of [...options.children].entries()) {
          btn.disabled = true;
          if (i === question.answer) btn.classList.add('f-correct');
        }
        explain.textContent = (correct ? 'Correct. ' : 'Answer: ' + question.options[question.answer] + '. ') + question.explanation;
        next.hidden = false;
        next.focus();
      }
      question.options.forEach((label, i) => options.append(button(label, () => answer(i), 'f-answer')));
      add(current, el('p', 'f-meta', level + ' / Question ' + (index + 1) + ' of ' + questions.length), qHead, options, explain, next);
      wrapper.replaceChildren(current);
      qHead.focus({ preventScroll: true });
    }
    function finish() {
      const score = answerScore(questions, answers);
      const ratio = score / questions.length;
      const saved = store('bestQuiz', Math.max(bestResult(), ratio));
      const result = section('Quiz complete');
      const feedback = accessibleStatus();
      const value = score + '/' + questions.length;
      const linkUrl = new URL(location.pathname, location.origin);
      linkUrl.searchParams.set('difficulty', level);
      linkUrl.searchParams.set('correct', String(score));
      linkUrl.hash = 'quiz';
      add(result, el('p', 'f-figure', value), el('p', '', level + ' · ' + Math.round(100 * ratio) + '% correct.'),
        el('p', 'f-muted', saved ? 'Your best result has been retained in this browser.' : 'Your result applies to this visit. Browser storage is unavailable.'),
        add(el('div', 'f-actions'), button('Play again', choose, 'f-button f-primary'),
          button('Share result', shareAction(api, 'I scored ' + value + ' in the ' + level + ' Doomsday quiz.', linkUrl.href, feedback, result)),
          button('Save result card', () => downloadCard({ heading: 'Marvel quiz result', score: value, caption: level + ' difficulty · ' + Math.round(100 * ratio) + '% correct' }, feedback)),
          link('My readiness', '#progress', false, 'f-button')), feedback);
      wrapper.replaceChildren(result);
      result.querySelector('h2').tabIndex = -1;
      result.querySelector('h2').focus({ preventScroll: true });
    }
    draw(0);
  }
  choose();
}

function archive(page, api) {
  const tabs = ['Characters', 'Timeline', 'Trailers', 'Updates', 'Theories'];
  const query = new URL(location.href).searchParams;
  const shared = characters.find(c => c.name === query.get('character'));
  const nav = el('div', 'f-tabs');
  nav.setAttribute('aria-label', 'Archive sections');
  const content = el('section', 'f-archive');
  add(page, sectionTitle('Field archive', 'Meet the players, trace the timelines and catch up on official announcements.'), nav, content);
  function drawCharacters() {
    const filter = el('input', 'f-input');
    filter.type = 'search';
    filter.placeholder = 'Search characters';
    filter.setAttribute('aria-label', 'Search characters');
    const cards = el('div', 'f-character-list');
    function display() {
      const term = filter.value.trim().toLowerCase();
      cards.replaceChildren();
      for (const c of characters.filter(c => c.name.toLowerCase().includes(term))) {
        const details = el('details', 'f-details f-character');
        if (shared && shared.name === c.name) details.open = true;
        const head = add(el('summary'), el('span', '', c.name), el('span', 'f-secondary', c.status));
        if (shared && shared.name === c.name) details.id = 'shared-character';
        const related = api.titles.filter(t => t.characters.some(name => name.toLowerCase() === c.name.toLowerCase()));
        const info = add(el('div', 'f-character-info'), el('p', 'f-meta', c.universe), el('p', '', c.summary));
        if (related.length) {
          const appearances = add(el('div', 'f-appearances'), el('p', 'f-meta', 'In the watch guide'));
          related.forEach(t => appearances.append(button(t.name, () => api.openTitle(t.id), 'f-chip')));
          info.append(appearances);
        }
        const shareUrl = new URL(location.href);
        shareUrl.searchParams.set('character', c.name);
        shareUrl.hash = 'archive';
        const feedback = accessibleStatus();
        add(info, add(el('div', 'f-actions'), link('Character source', c.source, true),
          button('Share character', shareAction(api, 'My Doomsday character pick: ' + c.name, shareUrl.href, feedback, info), 'f-chip')), feedback);
        add(details, head, info);
        cards.append(details);
      }
      if (!cards.childElementCount) cards.append(el('p', 'f-muted', 'No characters match that name.'));
    }
    filter.addEventListener('input', display);
    add(content, el('h2', '', 'Character directory'), filter, cards);
    display();
    if (shared) requestAnimationFrame(() => document.getElementById('shared-character')?.scrollIntoView({ block: 'center' }));
  }
  function draw(tab) {
    content.replaceChildren();
    for (const btn of nav.children) btn.setAttribute('aria-pressed', String(btn.textContent === tab));
    if (tab === 'Characters') return drawCharacters();
    if (tab === 'Timeline') {
      add(content, el('h2', '', 'Story checkpoints'), el('p', 'f-muted', 'An editorial route through screen stories. Expand a checkpoint for plot details.'));
      for (const item of timeline) {
        const row = add(el('details', 'f-details'), add(el('summary'), el('span', 'f-date', String(item.year)), el('span', '', item.name)), el('p', '', item.summary));
        if (item.titleId) row.append(button('Open title', () => api.openTitle(item.titleId), 'f-chip'));
        if (item.source) row.append(link('Story source', item.source, true));
        content.append(row);
      }
      return;
    }
    if (tab === 'Trailers' || tab === 'Updates') {
      const items = tab === 'Trailers' ? videos : news;
      add(content, el('h2', '', tab === 'Trailers' ? 'Official footage' : 'Studio dispatches'),
        el('p', 'f-muted', tab === 'Trailers' ? 'Trailers can reveal plot details. Open the original studio release to watch.' : 'A curated record of published announcements.'));
      for (const item of items) {
        const card = el('article', 'f-news');
        let source = 'Official source';
        try { source = new URL(item.url).hostname.replace(/^www\./, ''); } catch {}
        add(card, el('p', 'f-meta', [item.date, source].filter(Boolean).join(' / ')), el('h3', '', item.name),
          el('p', '', item.summary), link(tab === 'Trailers' ? 'Watch official footage' : 'Read announcement', item.url, true));
        content.append(card);
      }
      return;
    }
    add(content, el('h2', '', 'Fan theories'), el('p', 'f-muted', 'Editorial speculation. These scenarios are ideas for discussion.'),
      add(el('article', 'f-news'), el('h3', '', 'What if saving one world endangers another?'),
        el('p', '', 'The incursion concept raises a dilemma: if two realities collide, would heroes from different worlds agree on who gets to decide their future?'),
        link('Explore the multiverse map', '#atlas')),
      add(el('article', 'f-news'), el('h3', '', 'Which team would trust Doom first?'),
        el('p', '', 'A scientist who promises a solution could divide an alliance before the first fight. The Fantastic Four and the Avengers might ask very different questions about the price.')));
  }
  for (const name of tabs) nav.append(button(name, () => draw(name), 'f-tab'));
  draw('Characters');
}

export function renderField(root, route, api) {
  const page = el('div', 'field-page');
  root.replaceChildren(page);
  const pages = { planner, progress, quiz: quizPage, archive };
  if (Object.hasOwn(pages, route)) pages[route](page, api);
}
