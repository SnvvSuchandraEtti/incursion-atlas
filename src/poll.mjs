const storageKey = 'incursion-atlas:prediction:v1';

export const matchups = [
  {
    id: 'team',
    label: 'The team',
    question: 'Which team would you send against Doom?',
    choices: [
      ['avengers', 'The Avengers', 'Experience fighting together when the whole world is at stake.'],
      ['four', 'The Fantastic Four', 'A family of explorers with a scientist at the centre.'],
      ['mutants', 'The X-Men', 'Mutant abilities that become more powerful in combination.'],
    ],
  },
  {
    id: 'edge',
    label: 'Their advantage',
    question: 'What would give them the edge?',
    choices: [
      ['science', 'Scientific ingenuity', 'Understand the threat and build a way through it.'],
      ['power', 'Overwhelming power', 'Bring their strongest abilities to the same fight.'],
      ['allies', 'An unlikely alliance', 'Call on someone Doom would never expect.'],
    ],
  },
];

export function validPrediction(value) {
  if (!value || typeof value !== 'object') return null;
  const result = {};
  for (const {id, choices} of matchups) {
    if (!choices.some(([choice]) => choice === value[id])) return null;
    result[id] = value[id];
  }
  return result;
}

function chosenLabel(pick, matchup) {
  return matchup.choices.find(([id]) => id === pick[matchup.id])[1];
}

export function predictionText(pick) {
  const checked = validPrediction(pick);
  if (!checked) return '';
  const team = chosenLabel(checked, matchups[0]);
  const edge = chosenLabel(checked, matchups[1]);
  return `My Avengers: Doomsday prediction: ${team}, with ${edge.toLowerCase()}. Who would you send against Doom?`;
}

function element(tag, className, text) {
  const item = document.createElement(tag);
  if (className) item.className = className;
  if (text) item.textContent = text;
  return item;
}

let sessionPrediction = null;

function load() {
  try {
    return validPrediction(JSON.parse(localStorage.getItem(storageKey)));
  } catch { return sessionPrediction; }
}

function persist(pick) {
  sessionPrediction = pick;
  try {
    if (pick) localStorage.setItem(storageKey, JSON.stringify(pick));
    else localStorage.removeItem(storageKey);
    return true;
  } catch { return false; }
}

function choiceField(matchup, saved) {
  const field = element('fieldset', 'p-field');
  field.append(element('legend', '', matchup.question));
  const grid = element('div', 'p-options');
  for (const [value, label, detail] of matchup.choices) {
    const choice = element('label', 'p-option');
    const radio = element('input');
    radio.type = 'radio';
    radio.name = matchup.id;
    radio.value = value;
    radio.required = true;
    radio.checked = saved?.[matchup.id] === value;
    const text = element('span', 'p-option-copy');
    text.append(element('strong', '', label), element('span', '', detail));
    choice.append(radio, text);
    grid.append(choice);
  }
  field.append(grid);
  return field;
}

export function renderPoll(root, api) {
  let saved = load();
  const page = element('div', 'p-page');
  const header = element('header','p-head');
  header.append(element('p', 'p-kicker', 'FAN PREDICTIONS'), element('h1', '', 'Make your call.'), element('p', 'p-lead', 'Build your case for the team that could stop Doctor Doom. Your pick stays in this browser until you choose to share it.'));
  const content = element('div');
  const status = element('p', 'p-status');
  status.setAttribute('role', 'status');
  page.append(header, content, status);
  root.replaceChildren(page);

  function showForm(focus = false) {
    const form = element('form', 'p-form');
    for (const matchup of matchups) form.append(choiceField(matchup, saved));
    const submit = element('button', 'p-submit', saved ? 'Update prediction' : 'Save my prediction');
    submit.type = 'submit';
    form.append(submit);
    if (saved) {
      const cancel = element('button', 'p-action', 'Cancel');
      cancel.type = 'button';
      cancel.onclick = () => showResult(true);
      form.append(cancel);
    }
    form.onsubmit = event => {
      event.preventDefault();
      const pick = validPrediction(Object.fromEntries(new FormData(form)));
      if (!pick) return;
      saved = pick;
      const durable = persist(pick);
      showResult(true);
      status.textContent = durable ? 'Prediction saved on this device.' : 'Browser storage is unavailable. Your pick is available for this session.';
    };
    content.replaceChildren(form);
    if (focus) form.querySelector('input:checked, input').focus();
  }

  function showResult(focus = false) {
    const panel = element('section', 'p-result');
    const title = element('h2', '', chosenLabel(saved, matchups[0]));
    title.tabIndex = -1;
    panel.append(element('p', 'p-kicker', 'YOUR PREDICTION'), title, element('p', 'p-edge', `Their edge: ${chosenLabel(saved, matchups[1]).toLowerCase()}.`));
    const controls = element('div', 'p-controls');
    const share = element('button', 'p-submit', 'Share prediction');
    share.onclick = async () => {
      const text = predictionText(saved);
      try { await api.share(text, new URL('#poll', location.href).href); }
      catch (error) {
        if (error?.name === 'AbortError') return;
        const fallback = element('textarea','p-manual');
        fallback.value = text + '\n' + new URL('#poll', location.href).href;
        fallback.readOnly = true;
        fallback.setAttribute('aria-label','Prediction and link to copy');
        panel.querySelector('.p-manual')?.remove();
        panel.append(fallback);
        fallback.select();
        status.textContent = 'Select and copy your prediction.';
      }
    };
    const update = element('button', 'p-action', 'Change pick');
    update.onclick = () => { status.textContent = ''; showForm(true); };
    const remove = element('button', 'p-action', 'Remove pick');
    remove.onclick = () => {
      saved = null;
      const cleared = persist(null);
      showForm(true);
      status.textContent = cleared ? 'Prediction removed.' : 'Session pick removed. Browser storage is unavailable.';
    };
    controls.append(share, update, remove);
    panel.append(controls);
    content.replaceChildren(panel);
    if (focus) title.focus();
  }
  if (saved) showResult();
  else showForm();
}
