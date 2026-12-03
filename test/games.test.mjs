import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createForge } from '../lib/games/forge.mjs';
import { createMemory, reveal, conceal, marks } from '../lib/games/memory.mjs';

function start(rows) {
  const cells = rows.map((_, x) => rows.map((r, y) => r[x] ? { position:{ x,y },value:r[x] } : null));
  return createForge({grid:{size:4,cells},score:0,won:false,over:false,keepPlaying:false});
}
test('2048 starts with two tiles, ignores unknown keys and adds nothing on a blocked slide', () => {
  const g=createForge();
  assert.equal(g.snapshot().cells.filter(Boolean).length,2);
  assert.deepEqual(g.snapshot(),g.move(-1));
  const staticBoard=start([[2,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]]);
  assert.deepEqual(staticBoard.snapshot(),staticBoard.move(3));
});
test('2048 merges once per tile, counts points, spawns a single tile and identifies the target', () => {
  const g=start([[2,2,2,2],[0,0,0,0],[0,0,0,0],[0,0,0,0]]);
  const s=g.move(3);
  assert.deepEqual(s.cells.slice(0,2),[4,4]);
  assert.equal(s.cells.filter(Boolean).length,3);
  assert.equal(s.score,8);
  assert.equal(start([[1024,1024,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]]).move(3).won,true);
});
test('2048 returns a game-over state when the last empty cell is filled with no possible merge',() => {
  const rows=[[4,8,16,32],[64,128,256,512],[8,16,32,64],[128,256,512,512]];
  assert.equal(start(rows).move(3).over,true);
});
test('memory contains six pairs and rejects invalid and duplicate flips', () => {
  let s=createMemory(()=>0.5);
  assert.equal(s.deck.length,12);
  assert.ok(marks.every(m=>s.deck.filter(x=>x===m).length===2));
  s=reveal(s,4);
  assert.equal(s,reveal(s,4));
  assert.equal(s,reveal(s,-1));
  assert.equal(s.turns,0);
});
test('memory locks mismatches until conceal and ignores already matched cards', () => {
  let s=createMemory(()=>0.2);
  const match=s.deck.findLastIndex(m=>m===s.deck[0]);
  const miss=s.deck.findIndex(m=>m!==s.deck[0]);
  s=reveal(reveal(s,0),miss);
  assert.equal(s.turns,1);
  assert.equal(s,reveal(s,match));
  s=conceal(s);
  s=reveal(reveal(s,0),match);
  assert.deepEqual(s.matched,[0,match]);
  assert.equal(s.turns,2);
  assert.equal(s,reveal(s,0));
});
test('memory can be completed in six turns and replay starts fresh', () => {
  let s=createMemory();
  for (const m of marks) s=reveal(reveal(s,s.deck.indexOf(m)),s.deck.lastIndexOf(m));
  assert.equal(s.turns,6); assert.equal(s.matched.length,12);
  assert.equal(createMemory().turns,0);
});
