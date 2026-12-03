import {ranks} from './logic.mjs';
export const lanes = [
  ['fox','Fox X-Men'],['sony','Sony Spider-Man'],['four','Legacy Fantastic Four'],
  ['p1','Phase 1'],['p2','Phase 2'],['p3','Phase 3'],['p4','Phase 4'],['p5','Phase 5'],['p6','Phase 6'],
];
export function laneFor(t) {
  if (t.lane) return t.lane;
  if (t.id==='deadpool-wolverine') return 'p5';
  if (t.universe==='X-Men') return 'fox';
  if (t.universe==='Spider-Verse') return 'sony';
  if (t.universe==='Fantastic Four') return t.year<2025?'four':'p6';
  if (t.year<=2012) return 'p1';
  if (t.year<=2015) return 'p2';
  if (t.year<=2019) return 'p3';
  if (t.year<=2022) return 'p4';
  return 'p5';
}
export const ordered = titles => [...titles].sort((a,b)=>a.year-b.year || (a.releaseOrder??0)-(b.releaseOrder??0));
export function quickPlan(titles, seen, length, priority) {
  const limit=Number(length), rank=ranks[priority];
  if (!Number.isInteger(limit)||limit<1||limit>30||rank===undefined) return {days:[],total:0,unknown:[]};
  const queue=ordered(titles).filter(t=>!seen.has(t.id)&&ranks[t.priority]<=rank);
  const unknown=queue.filter(t=>!Number.isFinite(t.minutes)||t.minutes<=0);
  const units=queue.filter(t=>Number.isFinite(t.minutes)&&t.minutes>0).flatMap(t=>{
    const n=t.type==='Series'&&t.episodeMinutes?.length?t.episodeMinutes.length:1;
    return n>1?t.episodeMinutes.map((minutes,i)=>({title:t,ep:i+1,minutes})): [{title:t,ep:null,minutes:t.minutes}];
  });
  const total=units.reduce((n,u)=>n+u.minutes,0);
  if(!units.length)return {days:[],total,unknown};
  // Preserve watch order and whole films. Minimize the sum of squared deviations from the average day.
  const k=Math.min(limit,units.length), avg=total/k, n=units.length;
  const sum=[0];for(const u of units)sum.push(sum.at(-1)+u.minutes);
  const costs=Array.from({length:k+1},()=>Array(n+1).fill(Infinity));
  const cuts=Array.from({length:k+1},()=>Array(n+1).fill(0));costs[0][0]=0;
  for(let d=1;d<=k;d++)for(let end=d;end<=n;end++)for(let start=d-1;start<end;start++){
    const cost=costs[d-1][start]+(sum[end]-sum[start]-avg)**2;
    if(cost<costs[d][end]){costs[d][end]=cost;cuts[d][end]=start;}
  }
  const days=[];let end=n;
  for(let d=k;d>0;d--){const start=cuts[d][end];days.unshift({number:d,minutes:sum[end]-sum[start],units:units.slice(start,end)});end=start;}
  return {days,total,unknown};
}
