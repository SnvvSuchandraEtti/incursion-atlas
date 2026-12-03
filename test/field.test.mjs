import test from 'node:test';
import assert from 'node:assert/strict';
import {parsePlan,defaults,planMarathon,timeLabel,dayEntries,readiness,answerScore,planText} from '../src/logic.mjs';

const film = {id:'a',name:'Film A',type:'Film',year:2020,minutes:98,universe:'MCU',priority:'Essential'};
const series = {id:'b',name:'Series B',type:'Series',year:2021,minutes:121,episodes:3,universe:'MCU',priority:'Recommended'};
const alt = {id:'c',name:'Film C',type:'Film',year:2019,minutes:40,universe:'Legacy',priority:'Context'};
const titles = [series,film,alt];
const all = {days:3,hours:2,priority:'Context',format:'All'};

test('validate the viewing budget and quarter-hour precision', () => {
  assert.deepEqual(parsePlan({...defaults,days:'7',hours:'3'}),defaults);
  for (const wrong of [{days:0},{days:91},{days:2.5},{hours:Infinity},{hours:.05},{hours:25},{priority:'none'},{format:'Special'}]) {
    assert.throws(()=>parsePlan({...all,...wrong}),RangeError);
  }
});
test('filters watched, format and priority, keeping release order', () => {
  const p=planMarathon(titles,new Set(['c']),{...all,format:'Film'});
  assert.deepEqual(p.selected.map(x=>x.id),['a']);
  assert.deepEqual(planMarathon(titles,new Set(),defaults).selected.map(x=>x.id),['a']);
  assert.deepEqual(planMarathon(titles,new Set(),all).selected.map(x=>x.id),['c','a','b']);
});
test('keeps films whole, reports longer runtimes and preserves estimated episode minutes', () => {
  const p=planMarathon(titles,new Set(),{...all,days:2,hours:1.5});
  assert.equal(p.days.length,2);
  assert.equal(p.overflow[0].reason,'Longer than your daily limit');
  const scheduled=p.days.flatMap(x=>x.units);
  assert.deepEqual(scheduled.filter(x=>x.episode).map(x=>x.minutes),[41,40,40]);
  assert.ok(p.days.every(x=>x.minutes<=90));
  assert.equal(p.minutes,161);
  assert.equal(dayEntries(p.days[1].units)[0].label,'Series B · Ep 2–3');
  assert.match(planText(p),/Outside budget: Film A/);
});
test('reports leftovers and missing runtimes', () => {
  const missing={...film,id:'d',minutes:null,year:2010};
  const p=planMarathon([missing,...titles],new Set(),{...all,days:1,hours:1});
  assert.equal(p.missing.length,1);
  assert.equal(p.days[0].minutes,40);
  assert.ok(p.overflow.some(x=>x.reason==='Outside the available days'));
  assert.equal(p.days.flatMap(x=>x.units).length + p.overflow.length,5);
});
test('empty watchlists produce an empty schedule',()=> {
  const p=planMarathon(titles,new Set(['a','b','c']),all);
  assert.equal(p.days.length,0);
  assert.equal(p.minutes,0);
});
test('calculates bounded readiness, quiz score, and readable durations',()=> {
  assert.equal(readiness(titles,new Set(),NaN).score,0);
  assert.equal(readiness(titles,new Set(['a']),0).score,68);
  assert.equal(readiness(titles,new Set(['a','b','c']),5).score,100);
  assert.equal(answerScore([{answer:1},{answer:0}],[1,1]),1);
  assert.equal(timeLabel(121),'2h 1m');
  assert.equal(timeLabel(120),'2h');
  assert.equal(timeLabel(0),'0m');
});
