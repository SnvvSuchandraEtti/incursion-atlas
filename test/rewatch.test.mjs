import {test} from 'node:test';
import assert from 'node:assert/strict';
import {titles} from '../src/data.mjs';
import {lanes,laneFor,quickPlan} from '../src/rewatch.mjs';

test('the watch roadmap covers all 59 titles in labeled phases or legacy universes',()=>{
  assert.equal(titles.length,59);
  assert.ok(titles.every(t=>lanes.some(([id])=>id===laneFor(t))));
  assert.equal(laneFor(titles.find(t=>t.id==='first-steps')),'p6');
  assert.equal(laneFor(titles.find(t=>t.id==='deadpool-wolverine')),'p5');
});
test('quick plan keeps whole films, leaves out watched titles and preserves chronology',()=>{
  const watched=new Set(['endgame']);
  const p=quickPlan(titles,watched,7,'Essential');
  assert.equal(p.days.length,7);
  assert.equal(p.days.reduce((total,d)=>total+d.minutes,0),p.total);
  const units=p.days.flatMap(d=>d.units);
  assert.ok(units.every(u=>!watched.has(u.title.id)&&u.title.priority==='Essential'));
  assert.ok(units.every((u,i)=>!i||u.title.year>=units[i-1].title.year));
  assert.equal(units.filter(u=>u.title.id==='infinity-war').length,1);
});
test('quick plan uses the requested tier and shows unknown runtimes separately',()=>{
  const p=quickPlan(titles,new Set(),3,'Context');
  assert.equal(p.days.length,3);
  assert.deepEqual(p.unknown.map(t=>t.id),['wonder-man']);
  assert.ok(p.days.flatMap(d=>d.units).some(u=>u.title.id==='ironheart'&&u.ep===6));
  assert.deepEqual(quickPlan(titles,new Set(),0,'Essential').days,[]);
});
test('quick plan balances contiguous watch sessions without arbitrary splits',()=>{
  const stuff=[100,100,100,100,100].map((minutes,i)=>({id:String(i),title:String(i),minutes,year:2000+i,priority:'Essential',type:'Film'}));
  const p=quickPlan(stuff,new Set(),2,'Essential');
  assert.deepEqual(p.days.map(d=>d.minutes).sort(),[200,300]);
});
