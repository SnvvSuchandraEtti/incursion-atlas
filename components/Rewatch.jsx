'use client';
import {useMemo,useState,useSyncExternalStore} from 'react';
import Link from 'next/link';
import {titles} from '../src/data.mjs';
import {dayEntries,timeLabel} from '../src/logic.mjs';
import {mediaLinks} from '../src/media-links.mjs';
import {laneFor,lanes,ordered,quickPlan} from '../src/rewatch.mjs';
import {refreshWatch,subscribeWatch,toggleWatch,watchedTitles,watchEvent} from '../src/watch-store.mjs';

const orderedTitles=ordered(titles);
const cache=()=>{refreshWatch();return Array.from(watchedTitles).sort().join(',');};
function useWatch() {
 const key=useSyncExternalStore(subscribeWatch,cache,()=>'');
 return useMemo(()=>new Set(key.split(',').filter(Boolean)),[key]);
}
const labels={Essential:'Must-watch',Recommended:'Recommended',Context:'Optional'};
const titleLink=t=>'/titles/'+t.id+'/';
const runtime=t=>t.minutes==null?'Runtime unavailable':(t.runtimeEstimated?'~':'')+timeLabel(t.minutes);

export function Roadmap(){
 const seen=useWatch();
 const [lane,setLane]=useState('p1'),[filter,setFilter]=useState('All'),[active,setActive]=useState(null),[storageNote,setStorageNote]=useState('');
 const visible=orderedTitles.filter(t=>(lane==='all'||laneFor(t)===lane)&&(filter==='All'||(filter==='Watched'?seen.has(t.id):filter===t.priority)));
 const current=visible.find(t=>t.id===active);
 function change(id){
  const remembered=toggleWatch(id);
  setStorageNote(remembered?'':'Watch progress could not be saved on this device.');
  window.dispatchEvent(new Event(watchEvent));
 }
 return <section id="roadmap" className="rq-panel" aria-labelledby="roadmap-heading">
   <div className="rq-panel-title"><div><p className="rd-kicker">01 / WATCH ROADMAP</p><h2 id="roadmap-heading">Find your next watch.</h2></div>
     <Link className="rq-quiet" href="/atlas/">Explore story connections ↗</Link></div>
   <p>Pick a Marvel phase or another universe. Select a title to see why it matters, find streaming options, or mark it watched.</p>
   <div className="rq-stats">
     <span><b>{titles.length}</b> titles</span><span><b>{titles.filter(t=>t.priority==='Essential').length}</b> must-watch</span><span><b>{seen.size}/{titles.length}</b> watched</span>
   </div>
   <div className="rq-lanes" role="group" aria-label="Marvel phases and universes">
    {[...lanes.slice(3),...lanes.slice(0,3),['all','All phases']].map(([id,label])=><button type="button" key={id} aria-pressed={id===lane} onClick={()=>{setLane(id);setActive(null);}}>{label}</button>)}
   </div>
   <div className="rq-legend" role="group" aria-label="Filter by watch priority">
    {['All','Essential','Recommended','Context','Watched'].map(id=><button type="button" key={id} aria-pressed={id===filter} onClick={()=>{setFilter(id);setActive(null);}}><span className={'rq-dot rq-'+id.toLowerCase()} aria-hidden="true"/>{labels[id]||id}</button>)}
   </div>
   <ol className="rq-line" aria-label="Titles in this phase">
     {visible.map(t=><li key={t.id}><button type="button" aria-pressed={t.id===active} onClick={()=>setActive(t.id)} className={'rq-node rq-'+t.priority.toLowerCase()}><span className="rq-node-top"><span>{t.id===active?'↳':seen.has(t.id)?'✓':'●'}</span> {t.year} · {t.type}</span><strong>{t.name}</strong><small>{labels[t.priority]} · {runtime(t)}{seen.has(t.id)?' · Watched':''}</small></button></li>)}
   </ol>
   {!visible.length&&<p className="rq-empty">No matches in this phase. Try another phase or choose All.</p>}
   {current&&<div className="rq-detail" aria-live="polite"><div><strong>{current.name}</strong><p>{current.why}</p></div><div>
     <button type="button" className="rd-btn rd-gold" aria-pressed={seen.has(current.id)} onClick={()=>change(current.id)}>{seen.has(current.id)?'✓ Watched · undo':'Mark as watched'}</button>
     <Link className="rd-btn rd-outline" href={titleLink(current)}>Title &amp; streaming ↗</Link>
   </div></div>}
   <p role="status" className="rq-status">{storageNote}</p>
 </section>;
}

export function QuickPlanner({compact=false}){
 const seen=useWatch();
 const [days,setDays]=useState('7'),[priority,setPriority]=useState('Essential'),[showAll,setShowAll]=useState(false);
 const plan=useMemo(()=>quickPlan(titles,seen,days,priority),[seen,days,priority]);
 const shown=compact&&!showAll?plan.days.slice(0,3):plan.days;
 return <section id="quick-plan" className="rq-panel" aria-labelledby="quick-plan-heading">
  <div className="rq-panel-title"><div><p className="rd-kicker">02 / MAKE A PLAN</p><h2 id="quick-plan-heading">Your marathon, sorted.</h2></div>{compact&&<Link href="/planner/" className="rq-quiet">Full planner ↗</Link>}</div>
  <p>Choose your days and watchlist. We spread whole films and individual episodes across your available days and skip anything you’ve marked watched.</p>
  <div className="rq-plan-inputs"><div className="rq-days-field"><span>Days you have</span><div className="rq-day-control"><button type="button" aria-label="One fewer day" onClick={()=>setDays(String(Math.max(1,(Number(days)||1)-1)))} disabled={Number(days)<=1}>−</button><input type="number" aria-label="Days you have" min="1" max="30" step="1" value={days} onChange={e=>{setDays(e.target.value);setShowAll(false);}}/><button type="button" aria-label="One more day" onClick={()=>setDays(String(Math.min(30,(Number(days)||0)+1)))} disabled={Number(days)>=30}>+</button></div></div>
  <label>What to watch<select value={priority} onChange={e=>{setPriority(e.target.value);setShowAll(false);}}><option value="Essential">Must-watch only</option><option value="Recommended">Must-watch + recommended</option><option value="Context">Everything</option></select></label></div>
  <p className="rq-plan-summary" role="status">{plan.days.length? <><b>{timeLabel(plan.total/plan.days.length)} / day on average</b><span>{timeLabel(plan.total)} total · {plan.days.length} viewing {plan.days.length===1?'day':'days'} · Actual days vary</span></>:Number(days)<1||Number(days)>30||!Number.isInteger(Number(days))?'Choose a whole number from 1 to 30.':'No unwatched titles with known runtimes match this list.'}</p>
  <ol className="rq-days">{shown.map(({number,minutes,units})=><li key={number}><header><b>Day {number}</b><span>{timeLabel(minutes)}</span></header><ul>{dayEntries(units.map(u=>({...u,episode:u.ep}))).map((e,i)=><li key={e.title.id+'-'+i}><Link href={titleLink(e.title)}>{e.label}</Link><span>{timeLabel(e.minutes)}{e.title.runtimeEstimated?' est.':''}</span></li>)}</ul></li>)}</ol>
  {plan.unknown.length>0&&<p className="rq-disclaimer">Not scheduled because runtimes are unconfirmed: {plan.unknown.map(t=>t.name).join(', ')}.</p>}
  {compact&&plan.days.length>3&&<button type="button" className="rd-btn rd-outline" onClick={()=>setShowAll(!showAll)}>{showAll?'Show first 3 days':'Show all '+plan.days.length+' days'}</button>}
 </section>;
}

const regionPicks=['thor','avengers','x-men','infinity-war','endgame','homecoming','no-way-home','incredible-hulk'];
export function IndiaStreaming(){
 return <section id="streaming" className="rq-panel" aria-labelledby="india-watch-heading">
 <div className="rq-panel-title"><div><p className="rd-kicker">03 / STREAMING IN INDIA</p><h2 id="india-watch-heading">Where to watch.</h2></div></div>
 <p>Open a direct JioHotstar link where one is listed, or check current India streaming, rental, and purchase options on JustWatch. Catalogues and language tracks can change.</p>
 <div className="rq-provider"><div><strong>JioHotstar</strong><span>Browse the streaming service directly.</span></div><a className="rd-btn rd-gold" href="https://www.hotstar.com/in" target="_blank" rel="noopener noreferrer">Open JioHotstar ↗</a></div>
 <ul className="rq-stream">{regionPicks.map(id=>{const t=titles.find(x=>x.id===id);const m=mediaLinks(t);return <li key={id}><Link href={titleLink(t)}>{t.name}</Link><a href={id==='homecoming'||id==='no-way-home'||id==='incredible-hulk'?m.availability:m.india||m.availability} target="_blank" rel="noopener noreferrer">{m.india&&!['homecoming','no-way-home','incredible-hulk'].includes(id)?'JioHotstar':'Check in India'} ↗</a></li>;})}</ul>
 <Link href="/titles/" className="rq-quiet">Browse all 59 titles ↗</Link>
 </section>;
}

const chapters=[
 ['2008–2012','The first lineup','Solo heroes step into the spotlight. A crisis in New York puts them on the same team.','avengers'],
 ['2013–2019','From allies to rivals','The Avengers split on how to use their power. The Infinity Stones bring the whole universe into the fight.','infinity-war'],
 ['2021–2023','Beyond one timeline','Variants and branching realities become part of everyday life for the TVA. The heroes discover that different worlds can collide.','loki-1'],
 ['2024–2026','A new roster','The shield has a new bearer, unfamiliar alliances take shape, and the Fantastic Four arrive on the road to Doomsday.','first-steps'],
];
export function StoryRecap(){
 return <section id="recap" className="rq-panel" aria-labelledby="recap-heading"><div className="rq-panel-title"><div><p className="rd-kicker">04 / QUICK RECAP</p><h2 id="recap-heading">The story in four chapters.</h2></div><Link href="/archive/" className="rq-quiet">Open the archive ↗</Link></div>
 <p>A short refresher if you haven’t kept up with every film and series.</p>
 <ol className="rq-chapters">{chapters.map(([years,name,summary,id],i)=><li key={name}><small>0{i+1} · {years}</small><h3>{name}</h3><p>{summary}</p><Link href={'/titles/'+id+'/'}>Key watch ↗</Link></li>)}</ol></section>;
}
