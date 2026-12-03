import test from 'node:test';
import assert from 'node:assert/strict';
import {titles,quiz,news,videos} from '../src/data.mjs';
import {regions,timeLeft} from '../src/settings.mjs';
test('catalog ids, links, runtimes, sources and quiz answers',()=>{
 const ids=new Set(titles.map(t=>t.id));assert.equal(ids.size,titles.length);
 for(const t of titles){assert.ok(t.minutes>0||t.minutes===null);assert.equal(new URL(t.source).protocol,'https:');assert.ok(t.connections.length);for(const c of t.connections)assert.ok(ids.has(c.id)&&c.reason);}
 for(const q of quiz){assert.ok(q.options[q.answer]);assert.ok(q.explanation);}
 for(const x of [...news,...videos])assert.equal(new URL(x.url).protocol,'https:');
});
test('regional countdown ticks through midnight into release mode',()=>{
 for(const {target} of Object.values(regions)){
  const when=Date.parse(target);assert.deepEqual(timeLeft(target,when-90061000).values,[1,1,1,1]);
  assert.deepEqual(timeLeft(target,when),{released:true,values:[0,0,0,0]});
  assert.deepEqual(timeLeft(target,when+60000).values,[0,0,0,0]);
 }
});
