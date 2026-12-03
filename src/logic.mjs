// Pure calculations shared by the planner, tracker and tests.
export const defaults = Object.freeze({ days: 7, hours: 3, priority: 'Essential', format: 'All' });
export const ranks = Object.freeze({ Essential: 0, Recommended: 1, Context: 2 });

export function parsePlan(input) {
  const days = Number(input.days);
  const hours = Number(input.hours);
  if (!Number.isInteger(days) || days < 1 || days > 90) {
    throw new RangeError('Choose a whole number of days from 1 to 90.');
  }
  if (!Number.isFinite(hours) || hours < 0.25 || hours > 24 || !Number.isInteger(hours * 4)) {
    throw new RangeError('Choose 0.25 to 24 hours a day, in quarter-hour steps.');
  }
  if (!Object.hasOwn(ranks, input.priority) || !['All', 'Film', 'Series'].includes(input.format)) {
    throw new RangeError('Select a viewing priority and format.');
  }
  return { days, hours, priority: input.priority, format: input.format };
}

function unitsForTitle(title) {
  const minutes = Math.round(title.minutes);
  if (!Number.isFinite(minutes) || minutes <= 0) return [];
  const count = title.type === 'Series' && Number.isInteger(title.episodes) && title.episodes > 0
    ? title.episodes : 1;
  if (count > minutes || count > 1000) return [];
  const actual = Array.isArray(title.episodeMinutes) && title.episodeMinutes.length === count
    && title.episodeMinutes.every(n => Number.isInteger(n) && n > 0)
    && title.episodeMinutes.reduce((sum, n) => sum + n, 0) === minutes;
  return Array.from({ length: count }, (_, i) => ({
    title,
    episode: count > 1 ? i + 1 : null,
    minutes: actual ? title.episodeMinutes[i] : Math.floor(minutes / count) + Number(i < minutes % count),
    estimated: count > 1 && (!actual || title.episodeRuntimesEstimated === true)
  }));
}

export function planMarathon(titles, watched, input) {
  const options = parsePlan(input);
  const capacity = Math.round(options.hours * 60);
  const selected = titles.filter(t => !watched.has(t.id) && ranks[t.priority] <= ranks[options.priority]
    && (options.format === 'All' || t.type === options.format))
    .sort((a, b) => a.year - b.year);
  const days = [];
  const overflow = [];
  const missing = [];
  let dayIndex = 0;
  for (const title of selected) {
    const units = unitsForTitle(title);
    if (!units.length) missing.push(title);
    let blockedEpisode = false;
    for (const unit of units) {
      if (blockedEpisode) {
        overflow.push({ ...unit, reason: 'An earlier episode exceeds your daily limit' });
        continue;
      }
      if (unit.minutes > capacity) {
        blockedEpisode = Boolean(unit.episode);
        overflow.push({ ...unit, reason: 'Longer than your daily limit' });
        continue;
      }
      if (days[dayIndex] && days[dayIndex].minutes + unit.minutes > capacity) dayIndex += 1;
      if (dayIndex >= options.days) {
        overflow.push({ ...unit, reason: 'Outside the available days' });
        continue;
      }
      days[dayIndex] ??= { number: dayIndex + 1, minutes: 0, units: [] };
      days[dayIndex].units.push(unit);
      days[dayIndex].minutes += unit.minutes;
    }
  }
  return { days, overflow, missing, selected, options, minutes: days.reduce((n, day) => n + day.minutes, 0) };
}

export function timeLabel(minutes) {
  const total = Math.max(0, Math.round(minutes) || 0);
  const hours = Math.floor(total / 60);
  if (!hours) return total + 'm';
  return hours + 'h' + (total % 60 ? ' ' + (total % 60) + 'm' : '');
}

export function dayEntries(units) {
  const entries = [];
  for (const unit of units) {
    const last = entries.at(-1);
    if (unit.episode && last?.title.id === unit.title.id && unit.episode === last.end + 1
      && last.reason === unit.reason) {
      last.end = unit.episode;
      last.minutes += unit.minutes;
    } else {
      entries.push({ title: unit.title, start: unit.episode, end: unit.episode, minutes: unit.minutes, reason: unit.reason });
    }
  }
  return entries.map(entry => {
    const episode = entry.start === null ? '' : ' · Ep ' + entry.start + (entry.end !== entry.start ? '–' + entry.end : '');
    return { ...entry, label: entry.title.name + episode };
  });
}

export function readiness(titles, watched, bestRatio = 0) {
  const fraction = list => list.length ? list.filter(t => watched.has(t.id)).length / list.length : 0;
  const universes = [...new Set(titles.map(t => t.universe))];
  const explored = new Set(titles.filter(t => watched.has(t.id)).map(t => t.universe));
  const quiz = Number.isFinite(bestRatio) ? Math.max(0, Math.min(1, bestRatio)) : 0;
  const parts = [
    { label: 'Essential titles', earned: fraction(titles.filter(t => t.priority === 'Essential')), weight: 65 },
    { label: 'Recommended titles', earned: fraction(titles.filter(t => t.priority === 'Recommended')), weight: 20 },
    { label: 'Universes explored', earned: universes.length ? explored.size / universes.length : 0, weight: 5 },
    { label: 'Best quiz result', earned: quiz, weight: 10 }
  ];
  return { score: Math.round(parts.reduce((n, p) => n + p.earned * p.weight, 0)), parts };
}

export function answerScore(questions, answers) {
  return questions.reduce((score, q, i) => score + Number(answers[i] === q.answer), 0);
}

export function planText(plan) {
  const lines = ['My Doomsday marathon', plan.options.days + ' days available · ' + plan.options.hours + 'h/day · ' + timeLabel(plan.minutes) + ' scheduled'];
  for (const day of plan.days) {
    lines.push('Day ' + day.number + ' (' + timeLabel(day.minutes) + '): ' + dayEntries(day.units).map(e => e.label).join(' / '));
  }
  if (plan.overflow.length) lines.push('Outside budget: ' + dayEntries(plan.overflow).map(e => e.label).join(', '));
  if (plan.missing.length) lines.push('Runtime unavailable: ' + plan.missing.map(t => t.name).join(', '));
  if ([...plan.days.flatMap(d => d.units), ...plan.overflow].some(u => u.estimated)) lines.push('Some episode runtimes are estimates.');
  return lines.join('\n');
}

export function sharedPlanLink(plan, base) {
  const url = new URL(base);
  url.search = '';
  url.hash = 'planner';
  for (const [name, value] of Object.entries(plan.options)) url.searchParams.set(name, value);
  url.searchParams.set('lineup', plan.selected.map(t => t.id).join(','));
  return url.href;
}

export function readSharedPlan(url, titles) {
  const params = new URL(url).searchParams;
  if (!params.has('lineup')) return null;
  try {
    const options = parsePlan(Object.fromEntries(params));
    const raw = params.get('lineup');
    if (raw.length > 5000) return null;
    const wanted = new Set(raw.split(',').filter(Boolean));
    if ([...wanted].some(id => !titles.some(t => t.id === id))) return null;
    return { options, titles: titles.filter(t => wanted.has(t.id)) };
  } catch { return null; }
}
