import GameManager from './vendor/game_manager.mjs';

// The upstream engine accepts adapters for rendering, key events and persistence.
// React owns all three. The grid is transposed into reading order for the view.
export function createForge(saved = null) {
  class Input { on() {} }
  class Output { actuate() {} continueGame() {} }
  class Store {
    getGameState() { return saved; }
    setGameState() {}
    clearGameState() { saved = null; }
    getBestScore() { return 0; }
    setBestScore() {}
  }
  const engine = new GameManager(4, Input, Output, Store);
  function snapshot() {
    const cells = Array.from({ length: 16 }, (_, i) => engine.grid.cells[i % 4][Math.floor(i / 4)]?.value ?? 0);
    return { cells, score: engine.score, won: engine.won, over: engine.over };
  }
  return { snapshot, move(direction) {
    if (Number.isInteger(direction) && direction >= 0 && direction <= 3) engine.move(direction);
    return snapshot();
  } };
}
