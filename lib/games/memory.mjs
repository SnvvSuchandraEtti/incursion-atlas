/*! Adapted from Memory by Tania Rascia, Copyright (c) 2018. MIT. See public-license/memory-MIT.txt. */
// Duplicate the six cards, then use a uniform shuffle. Positions serve as stable
// card IDs even when two cards share a mark.
export const marks = ['Reactor', 'Shield', 'Hammer', 'Web', 'Panther', 'Hex'];
export function createMemory(random = Math.random) {
  const deck = marks.concat(marks);
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return { deck, selected: [], matched: [], turns: 0 };
}

// Upstream's firstGuess / secondGuess comparison is expressed as pure state.
// React runs the mismatch reveal delay and cancels it when a round changes.
export function reveal(state, index) {
  if (!Number.isInteger(index) || index < 0 || index >= state.deck.length ||
      state.selected.length >= 2 || state.selected.includes(index) || state.matched.includes(index)) return state;
  if (!state.selected.length) return { ...state, selected: [index] };
  const first = state.selected[0];
  const firstGuess = state.deck[first];
  const secondGuess = state.deck[index];
  const selected = [first, index];
  const turns = state.turns + 1;
  if (firstGuess === secondGuess) return { ...state, turns, matched: [...state.matched, ...selected], selected: [] };
  return { ...state, turns, selected };
}
export function conceal(state) {
  return state.selected.length === 2 ? { ...state, selected: [] } : state;
}
