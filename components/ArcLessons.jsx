'use client';
import {useEffect,useState} from 'react';
import {doomBoard,toggleRelay,runeSequence,runeInput,flightStart,flightRow,flightMove,flightLength} from '../lib/games/character.mjs';

const marks={
 Doom:<><path d="M9 34 7 21l4-11 13-6 13 6 4 11-2 13-15 11z"/><path d="M14 18l10-6 10 6v15l-10 7-10-7zm2 5 5 1m6 0 5-1m-12 9h8m-4-7v5"/></>,
 Hammer:<><path d="m11 15 10-10 14 14-10 10zm13 12-12 13-5-5 13-12"/><path d="m13 13 14 14m-6 2 3 3m9-23 5-4"/></>,
 Reactor:<><circle cx="24" cy="24" r="19"/><circle cx="24" cy="24" r="14"/><path d="M14 18h20L24 34z"/></>,
 Shield:<><circle cx="24" cy="24" r="19"/><circle cx="24" cy="24" r="14"/><path d="m24 15 2.5 5.5 6 .8-4.5 4.1 1.2 6-5.2-3-5.2 3 1.2-6-4.5-4.1 6-.8z"/></>,
 Panther:<><path d="m8 8 10 7 6-2 6 2 10-7-2 22-7 9-7 5-7-5-7-9z"/><path d="m13 23 9 6-7-2m20-4-9 6 7-2m-13 7 4 4 4-4"/></>,
};
export function Emblem({kind,className}){
 return <svg viewBox="0 0 48 48" className={className} width="48" height="48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">{marks[kind]}</svg>;
}
const scenery={
 Doom:<><path d="M28 120V68h18V44l14-14 14 14v76m12 0V70h16V44l18-26 18 26v26h16v50m12 0V44l14-14 14 14v24h18v52" fill="#0e251b" stroke="#8afab125" strokeWidth="2"/><path d="M115 57h10v24h-10zM55 70h10v12H55zm120 0h10v12h-10z" fill="currentColor" opacity=".45"/></>,
 Hammer:<><path d="M-10 136 26 72l28 20 29-45 46 51 33-31 30 22 28-43 31 88" fill="#173043" stroke="currentColor" opacity=".65"/><path d="m175 12-21 25 17 1-22 21m41-34 23-12m-41 56 38 11" fill="none" stroke="currentColor" strokeWidth="2"/><path d="m28 126 83-69m21-8 108-11M0 143l125-82" fill="none" stroke="currentColor" opacity=".2"/></>,
 Reactor:<><path d="M17 139V82h20v-17h18v74m13 0V53h28v86m24 0V77h30v62m14 0V60h19V38h16v101m12 0V81h16v58" fill="#382921" stroke="currentColor" opacity=".55"/><path d="M27 91h13m37-24h11m43 22h11m38-13h12" stroke="currentColor" strokeWidth="3" strokeDasharray="2 3"/><path d="M0 105 79 22M117 127 224 22" stroke="currentColor" opacity=".18"/></>,
 Shield:<><path d="M0 139 99 37m-60 103L142 32M105 139 212 28m-45 111L246 61" stroke="currentColor" strokeWidth="15" opacity=".11"/><path d="m120 17 3 8 9 1-7 6 2 8-7-4-7 4 2-8-7-6 9-1z" fill="currentColor" opacity=".6"/></>,
 Panther:<><path d="m6 138 30-65 14 2 24-42 29 51 33-24 26 25 28-58 45 110" fill="#251938" stroke="currentColor" opacity=".5"/><path d="m41 24 7 7-7 8-7-8zm143 35 8 8-8 9-7-9zm-60-43 5 5-5 6-5-6z" fill="currentColor" opacity=".5"/></>,
};
export function HeroArt({kind}){
 return <div className={'ac-art ac-art-'+kind.toLowerCase()} aria-hidden="true"><svg className="ac-landscape" viewBox="0 0 240 140" preserveAspectRatio="xMidYMid slice">{scenery[kind]}</svg><i/><Emblem kind={kind} className="ac-emblem"/></div>;
}
const runes=[{name:'Sun',icon:'☀'},{name:'Moon',icon:'☾'},{name:'Storm',icon:'ϟ'},{name:'Star',icon:'✦'}];
const stat=(label,value)=><div className="arc-metric"><dt>{label}</dt><dd>{value}</dd></div>;
function useRecord(key,lower=false){
 const [best,setBest]=useState(0);
 const read=()=>{try{return Number(localStorage.getItem('doomsday:arcade:'+key))||0;}catch{return 0;}};
 useEffect(()=>{setBest(read());},[key]);
 function keep(value){
  const old=read()||best;
  const next=old?(lower?Math.min(old,value):Math.max(old,value)):value;
  setBest(next);
  try{localStorage.setItem('doomsday:arcade:'+key,String(next));}catch{}
 }
 return [best,keep];
}
function GameFrame({title,desc,help,stats,reset,kind,children}){
 return <section className="arc-machine ac-game" aria-label={title}><div className="arc-brief"><p className="ac-eyebrow">CHARACTER EXCLUSIVE</p><h2>{title}</h2><p>{desc}</p><dl className="arc-metrics">{stats}</dl><p className="arc-guide">{help}</p><button type="button" className="arc-replay" onClick={reset}>New round</button></div><div className="arc-console"><div className="arc-panel-head"><span><Emblem kind={kind}/>{title}</span></div>{children}</div></section>;
}
export function DoomGame(){
 const [round,setRound]=useState(0),[grid,setGrid]=useState(()=>doomBoard(0)),[moves,setMoves]=useState(0),[best,keep]=useRecord('doom-relays',true);
 const solved=!grid.some(Boolean),count=grid.filter(Boolean).length;
 function press(index){if(solved)return;const next=toggleRelay(grid,index);setGrid(next);setMoves(moves+1);if(!next.some(Boolean))keep(moves+1);}
 function reset(){const next=round+1;setRound(next);setGrid(doomBoard(next));setMoves(0);}
 return <GameFrame title="Latveria Lockdown" desc="Shut down every glowing relay in Doom’s castle." help="Each move flips the relay you press and its immediate neighbours. Diagonals stay unchanged." stats={<>{stat('Moves',moves)}{stat('Best moves',best||'—')}</>} reset={reset} kind="Doom">
  <div className="ac-relays" role="group" aria-label="Latveria relay grid">{grid.map((on,i)=><button key={i} type="button" className={on?'ac-relay ac-on':'ac-relay'} aria-pressed={on} disabled={solved} aria-label={'Relay '+(i+1)} onClick={()=>press(i)}><span aria-hidden="true">{on?'◆':'◇'}</span></button>)}</div>
  <p className="arc-live" role="status">{solved?'Lockdown complete. Latveria is dark.':count+' relays still glowing.'}</p>
 </GameFrame>;
}
export function ThorGame(){
 const [level,setLevel]=useState(1),[phase,setPhase]=useState('memorize'),[seq,setSeq]=useState([0,2,3]),[position,setPosition]=useState(0),[best,keep]=useRecord('thor-runes');
 function restart(){setLevel(1);setPhase('memorize');setPosition(0);setSeq(runeSequence(3));}
 function play(rune){
  if(phase!=='repeat')return;
  const hit=runeInput(seq,position,rune);
  if(hit==='miss')setPhase('miss');
  else if(hit==='complete'){keep(level);setPhase(level===8?'win':'round');}
  else if(hit==='next')setPosition(position+1);
 }
 return <GameFrame title="Bifrost Relay" desc="Memorize Thor’s rune pattern and repeat it to cross the Bifrost." help="Take as long as you like to memorize the runes. Each level adds one more, up to eight levels." stats={<>{stat('Level',level)}{stat('Best level',best||'—')}</>} reset={restart} kind="Hammer">
  {phase==='memorize'&&<ol className="ac-runeline" aria-label="Rune sequence">{seq.map((n,i)=><li key={i}><span aria-hidden="true">{runes[n].icon}</span>{runes[n].name}</li>)}</ol>}
  <p className="arc-live" role="status">{phase==='memorize'?'Remember the runes from left to right.':phase==='repeat'?'Rune '+(position+1)+' of '+seq.length+'.':phase==='round'?'Pattern matched. Ready for the next level?':phase==='win'?'You crossed the Bifrost! All eight levels cleared.':'The bridge went dark. Start a new round to retry.'}</p>
  {phase==='memorize'&&<button className="arc-replay" type="button" onClick={()=>setPhase('repeat')}>I’m ready</button>}
  {phase==='round'&&<button className="arc-replay" type="button" onClick={()=>{setSeq([...seq,...runeSequence(1)]);setPosition(0);setLevel(level+1);setPhase('memorize');}}>Next level</button>}
  {phase==='repeat'&&<div className="ac-rune-pad">{runes.map((r,n)=><button type="button" key={r.name} onClick={()=>play(n)}><span aria-hidden="true">{r.icon}</span>{r.name}</button>)}</div>}
 </GameFrame>;
}
const lanes=['Left','Centre','Right'];
export function IronGame(){
 const [game,setGame]=useState(flightStart),[best,keep]=useRecord('stark-flight');
 const row=flightRow(game.round,game.turn);
 function move(delta){
  const next=flightMove(game,delta);if(next===game)return;
  setGame(next);if(next.score>best)keep(next.score);
 }
 function key(event){const delta={ArrowLeft:-1,ArrowDown:0,ArrowRight:1}[event.key];if(delta!==undefined){event.preventDefault();move(delta);}}
 return <GameFrame title="Stark Flight" desc="Steer Iron Man through three lanes and collect reactor cores without losing your shields." help="Each button advances one turn. Shift one lane left or right, or hold your route. Keyboard: left, down or right arrow when the flight board is focused." stats={<>{stat('Cores',game.score)}{stat('Shields',game.shields)}{stat('Device best',best||'—')}</>} reset={()=>setGame({...flightStart(),round:game.round+1})} kind="Reactor">
  <div className="ac-flight" tabIndex={0} onKeyDown={key} role="group" aria-label="Stark Flight board">{lanes.map((name,i)=><div key={name} className={i===game.lane?'ac-pilot-lane':''}><small>{name}</small><span className={i===row.hazard?'ac-hazard':''}>{game.finished?'—':i===row.pickup?'✦ Core':i===row.hazard?'× Debris':'Clear'}</span><b>{i===game.lane?'▲ Suit':'·'}</b></div>)}</div>
  <div className="ac-rune-pad ac-flight-pad">{[-1,0,1].map((n,i)=><button key={n} type="button" onClick={()=>move(n)} disabled={game.finished}>{['← Left','↓ Hold','Right →'][i]}</button>)}</div>
  <p className="arc-live" role="status">{game.finished?(game.shields?'Run complete. '+game.score+' reactor cores collected.':'Suit offline. Start a new round.'):(game.event==='hit'?'Debris hit. ':game.event==='core'?'Core collected. ':'')+'Stage '+(game.turn+1)+' of '+flightLength+'.'}</p>
 </GameFrame>;
}
