import {titles} from './data.mjs';

export const watchKey = 'atlas.watched.v1';
export const watchEvent = 'nexus-watch-change';
export const watchedTitles = new Set();
const valid = new Set(titles.map(t => t.id));
let memoryOnly = false;

export function refreshWatch() {
  if (typeof window === 'undefined' || memoryOnly) return;
  try {
    const stored = JSON.parse(localStorage.getItem(watchKey) || '[]');
    if (!Array.isArray(stored)) return;
    watchedTitles.clear();
    for (const id of stored) if (valid.has(id)) watchedTitles.add(id);
  } catch { /* Blocked or invalid storage leaves the session copy available. */ }
}
export function toggleWatch(id) {
  if (!valid.has(id)) return false;
  refreshWatch();
  if (watchedTitles.has(id)) watchedTitles.delete(id);
  else watchedTitles.add(id);
  try {
    localStorage.setItem(watchKey, JSON.stringify([...watchedTitles]));
    return true;
  } catch {
    memoryOnly = true;
    return false;
  }
}
export function subscribeWatch(notify) {
  const sync = e => {
    if (e.key === watchKey || e.key === null) { refreshWatch(); notify(); }
  };
  window.addEventListener('storage',sync);
  window.addEventListener(watchEvent,notify);
  return () => {
    window.removeEventListener('storage',sync);
    window.removeEventListener(watchEvent,notify);
  };
}
