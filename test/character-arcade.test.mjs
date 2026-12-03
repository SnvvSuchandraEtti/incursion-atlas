import {test} from 'node:test';
import assert from 'node:assert/strict';
import {doomBoard,toggleRelay,runeSequence,runeInput,flightStart,flightRow,flightMove,flightLength} from '../lib/games/character.mjs';

test('Doom’s relay puzzle is reversible and never flips across a row boundary',()=>{
 const empty=Array(16).fill(false);
 const switched=toggleRelay(empty,3);
 assert.deepEqual(switched.map((on,i)=>on?i:-1).filter(i=>i>=0),[2,3,7]);
 assert.deepEqual(toggleRelay(switched,3),empty);
 assert.equal(toggleRelay(empty,-1),empty);
 assert.ok([0,1,2,3].every(n=>doomBoard(n).some(Boolean)));
 assert.equal(new Set([0,1,2,3].map(n=>doomBoard(n).join(','))).size,4);
 assert.deepEqual([0,5,10,15,11].reduce(toggleRelay,doomBoard(0)),empty);
});
test('Thor’s runes check order, mistakes, and completion',()=>{
 const seq=runeSequence(3,()=>.7);
 assert.deepEqual(seq,[2,2,2]);
 assert.equal(runeInput(seq,0,2),'next');
 assert.equal(runeInput(seq,1,1),'miss');
 assert.equal(runeInput(seq,2,2),'complete');
 assert.equal(runeInput(seq,3,2),'idle');
});
test('Stark Flight awards cores, clamps lanes, and ends on stage or shield limits',()=>{
 let game=flightMove(flightStart(),1);
 assert.equal(game.lane,2);
 assert.equal(game.score,1);
 for(let i=0;i<flightLength;i++){
  const row=flightRow(game.round,game.turn);
  game=flightMove(game,[-1,0,1].find(d=>Math.min(2,Math.max(0,game.lane+d))!==row.hazard));
 }
 assert.equal(game.turn,15);assert.equal(game.finished,true);assert.equal(game.shields,3);
 const damaged=flightMove({...flightStart(),shields:1},-1);
 assert.equal(damaged.shields,0);assert.equal(damaged.finished,true);
 assert.equal(flightMove(damaged,1),damaged);
});
