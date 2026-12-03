'use client';

import { useEffect, useRef, useState } from 'react';
import { createForge } from '../lib/games/forge.mjs';
import { createMemory, reveal, conceal } from '../lib/games/memory.mjs';
import {DoomGame,ThorGame,IronGame,HeroArt} from './ArcLessons.jsx';
import './arcade.css';

const players = [
 {name:'Doctor Doom',mark:'Doom',color:'#8afab1',game:'Latveria Lockdown',genre:'Switch puzzle'},
 {name:'Thor',mark:'Hammer',color:'#9ad9ff',game:'Bifrost Relay',genre:'Rune memory'},
 {name:'Iron Man',mark:'Reactor',color:'#ffb968',game:'Stark Flight',genre:'Lane strategy'},
 {name:'Captain America',mark:'Shield',color:'#a5baff',game:'Infinity Forge',genre:'2048 puzzle'},
 {name:'Black Panther',mark:'Panther',color:'#d3afff',game:'Hero Recall',genre:'Matching cards'},
];
const directions = ['Up','Right','Down','Left'];
const arrows = ['↑','→','↓','←'];
const keyMap = { ArrowUp:0, ArrowRight:1, ArrowDown:2, ArrowLeft:3, w:0, d:1, s:2, a:3 };
const fallback = new Map();
function load(key) {
  try { return localStorage.getItem('doomsday:arcade:' + key) ?? fallback.get(key); }
  catch { return fallback.get(key); }
}
function save(key, value) {
  fallback.set(key, String(value));
  try { localStorage.setItem('doomsday:arcade:' + key, String(value)); } catch { /* Session values remain available. */ }
}
function storedBest(key) {
  const value = Number(load(key));
  return Number.isSafeInteger(value) && value > 0 ? value : 0;
}

function Mark({ type }) {
  const drawings = {
    Reactor: <><circle cx="24" cy="24" r="19"/><circle cx="24" cy="24" r="14"/><path d="M14 18h20L24 34z"/></>,
    Hammer: <><path d="m11 15 10-10 14 14-10 10zm13 12-12 13-5-5 13-12"/><path d="m13 13 14 14m-6 2 3 3"/></>,
    Shield: <><circle cx="24" cy="24" r="19"/><circle cx="24" cy="24" r="14"/><path d="m24 15 2.5 5.5 6 .8-4.5 4.1 1.2 6-5.2-3-5.2 3 1.2-6-4.5-4.1 6-.8z"/></>,
    Web: <><path d="M24 4v40M4 24h40M10 10l28 28M10 38l28-28"/><path d="m24 8 11 5 5 11-5 11-11 5-11-5-5-11 5-11zm0 8 6 2 2 6-2 6-6 2-6-2-2-6 2-6z"/></>,
    Panther: <><path d="m8 8 10 7 6-2 6 2 10-7-2 22-7 9-7 5-7-5-7-9z"/><path d="m13 23 9 6-7-2m20-4-9 6 7-2m-13 7 4 4 4-4"/></>,
    Hex: <><path d="m24 3 16 10v20L24 44 8 33V13z"/><path d="m24 10 10 8v12l-10 7-10-7V18zM24 10v27m-10-19 20 12m0-12L14 30"/></>
  };
  return <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">{drawings[type]}</svg>;
}
function Metric({ label, value }) {
  return <div className="arc-metric"><dt>{label}</dt><dd>{value}</dd></div>;
}

function Forge({ active, player }) {
  const engine = useRef(null);
  const gesture = useRef(null);
  const board = useRef(null);
  const [game,setGame] = useState(null);
  const [best,setBest] = useState(0);
  const [announcement,setAnnouncement] = useState('');
  function restart(focus = true) {
    engine.current = createForge();
    setGame(engine.current.snapshot());
    setAnnouncement('New board. Two tiles ready.');
    if (focus) board.current?.focus({preventScroll:true});
  }
  useEffect(() => {
    setBest(storedBest('forge'));
    restart(false);
  }, []);
  function move(dir) {
    if (!active || !engine.current) return;
    const state = engine.current.move(dir);
    setGame(state);
    if (state.score > best) {
      const record = Math.max(state.score, storedBest('forge'));
      setBest(record); save('forge', record);
    }
    const rows = Array.from({length:4}, (_,i) => state.cells.slice(i*4,i*4+4).map(n=>n||'empty').join(', '));
    setAnnouncement(directions[dir] + '. ' + rows.map((row,i) => 'Row ' + (i+1) + ': ' + row).join('. ') + '. Score ' + state.score + '.');
  }
  function keyDown(event) {
    if (Object.hasOwn(keyMap,event.key) && !event.altKey && !event.metaKey && !event.ctrlKey) {
      event.preventDefault();
      move(keyMap[event.key]);
    }
  }
  function pointerDown(event) {
    if (!event.isPrimary || event.button !== 0) return;
    gesture.current = { x:event.clientX, y:event.clientY, id:event.pointerId };
    event.currentTarget.setPointerCapture(event.pointerId);
    board.current?.focus({preventScroll:true});
  }
  function pointerUp(event) {
    const start = gesture.current;
    gesture.current = null;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x, dy = event.clientY - start.y;
    if (Math.max(Math.abs(dx),Math.abs(dy)) < 20) return;
    move(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 1 : 3) : (dy > 0 ? 2 : 0));
  }
  return <section hidden={!active} className="arc-machine" aria-labelledby="forge-name">
    <div className="arc-brief">
      <h2 id="forge-name">Infinity Forge</h2>
      <p>Slide matching tiles together to double their power. Forge a <strong>2048</strong> tile before the grid fills up.</p>
      <dl className="arc-metrics"><Metric label="Score" value={game?.score ?? 0}/><Metric label="Device best" value={best}/></dl>
      <p className="arc-guide" id="forge-help">Swipe across the board, use the direction buttons, or focus the board and press arrow keys or W A S D.</p>
      <button type="button" className="arc-replay" onClick={()=>restart()}>New round</button>
    </div>
    <div className="arc-console">
      <div className="arc-panel-head"><span><Mark type={player.mark}/>{player.name}</span><span>2048</span></div>
      <div className="arc-forge" role="group" aria-label="Infinity Forge board" aria-describedby="forge-help" tabIndex={0} ref={board} onKeyDown={keyDown} onPointerDown={pointerDown} onPointerUp={pointerUp} onPointerCancel={()=>{gesture.current=null;}}>
        {(game?.cells ?? Array(16).fill(0)).map((n,i) => <span key={i} className={'arc-tile arc-tile-' + Math.min(n,2048)} aria-label={'Row ' + (Math.floor(i/4)+1) + ', column ' + (i%4+1) + ': ' + (n||'empty')}>{n || ''}</span>)}
      </div>
      <div className="arc-directions">{directions.map((d,i) => <button key={d} type="button" aria-label={'Slide ' + d.toLowerCase()} onClick={()=>move(i)} disabled={!game||game.over||game.won}>{arrows[i]}</button>)}</div>
      <div className="arc-live" role="status">{game?.won ? '2048 forged. You win!' : game?.over ? 'No moves remain. Start a new round to play again.' : ''}</div>
      <div className="arc-sr" aria-live="polite" aria-atomic="true">{announcement}</div>
    </div>
  </section>;
}

function Match({ active, player }) {
  const [game,setGame] = useState(null);
  const [best,setBest] = useState(0);
  const [note,setNote] = useState('');
  const grid = useRef(null);
  useEffect(() => { setGame(createMemory()); setBest(storedBest('match')); }, []);
  useEffect(() => {
    if (!game || game.selected.length !== 2) return;
    const timer = setTimeout(() => setGame(previous => conceal(previous)), 1050);
    return () => clearTimeout(timer);
  }, [game]);
  const finished = game && game.matched.length === game.deck.length;
  function pick(index) {
    if (!game) return;
    const next = reveal(game,index);
    if (next === game) return;
    setGame(next);
    const pairs = next.matched.length/2;
    const title = next.deck[index];
    if (next.matched.length === next.deck.length) {
      const old = storedBest('match');
      const record = old ? Math.min(old,next.turns) : next.turns;
      save('match',record); setBest(record);
      setNote('All six pairs found in ' + next.turns + ' turns.');
    } else if (next.matched.length > game.matched.length) {
      setNote(title + ' pair matched. ' + pairs + ' of six pairs found.');
    } else if (next.selected.length === 2) {
      setNote(next.deck[next.selected[0]] + ' and ' + title + ' are different. Try another pair.');
    } else setNote(title + ' revealed. Choose a second card.');
  }
  function navigate(event,index) {
    const delta = {ArrowRight:1,ArrowLeft:-1,ArrowDown:4,ArrowUp:-4}[event.key];
    if (!delta) return;
    event.preventDefault();
    const next = (index + delta + 12) % 12;
    grid.current?.children[next]?.focus();
  }
  function restart() { setGame(createMemory()); setNote('New deck. Find six pairs.'); grid.current?.children[0]?.focus(); }
  return <section hidden={!active} className="arc-machine" aria-labelledby="match-name">
    <div className="arc-brief">
      <h2 id="match-name">Hero Recall</h2>
      <p>Turn over two emblems at a time. Match all <strong>six pairs</strong> in as few turns as possible.</p>
      <dl className="arc-metrics"><Metric label="Turns" value={game?.turns ?? 0}/><Metric label="Best turns" value={best || '—'}/></dl>
      <p className="arc-guide" id="match-help">Tap a card, or use Tab or the arrow keys to move between cards. Press Enter or Space to reveal one.</p>
      <button type="button" className="arc-replay" onClick={restart}>New round</button>
    </div>
    <div className="arc-console">
      <div className="arc-panel-head"><span><Mark type={player.mark}/>{player.name}</span><span>{(game?.matched.length ?? 0)/2} / 6 pairs</span></div>
      <div className="arc-match" ref={grid} role="group" aria-label="Hero Recall deck" aria-describedby="match-help">
        {(game?.deck ?? Array(12).fill('')).map((type,i) => {
          const matched = game?.matched.includes(i), visible = matched || game?.selected.includes(i);
          return <button type="button" key={i} className={'arc-card ' + (visible?'arc-shown ':'') + (matched?'arc-matched':'')} aria-label={'Card ' + (i+1) + ', ' + (visible ? type + (matched?', matched':', revealed') : 'face down')} aria-disabled={Boolean(!game || visible || game?.selected.length===2)} onKeyDown={event=>navigate(event,i)} onClick={()=>pick(i)}>
            {visible ? <><Mark type={type}/><span>{type}</span></> : <span className="arc-back" aria-hidden="true">✧</span>}
          </button>;
        })}
      </div>
      <p className={finished?'arc-live arc-won':'arc-live'} role="status">{note}</p>
    </div>
  </section>;
}

export default function Arcade() {
 const [pilot,setPilot]=useState(0);
 useEffect(()=>{const index=players.findIndex(p=>p.name===load('hero'));if(index>=0)setPilot(index);},[]);
 const player=players[pilot];
 const games=[<DoomGame key="doom"/>,<ThorGame key="thor"/>,<IronGame key="iron"/>,<Forge active player={players[3]} key="forge"/>,<Match active player={players[4]} key="match"/>];
 return <div className="arcade ac-arcade" style={{'--arc-accent':player.color}}>
  <header className="arc-intro"><p className="ac-eyebrow">LATVERIA / GAME DIVISION</p><h1>Doom’s Arcade</h1><p>Pick a character. Each one opens a different game, with its own emblem, artwork, and device best.</p></header>
  <fieldset className="ac-roster"><legend>Choose your character</legend><div>{players.map((p,i)=><label key={p.name} className={pilot===i?'ac-picked':''} style={{'--pilot-color':p.color}}>
   <input type="radio" name="arc-hero" value={p.name} checked={pilot===i} onChange={()=>{setPilot(i);save('hero',p.name);}} aria-label={p.name+' — '+p.game}/>
   <HeroArt kind={p.mark}/><span className="ac-roster-copy"><strong>{p.name}</strong><b>{p.game}</b><small>{p.genre}</small></span>
  </label>)}</div></fieldset>
  <div className="ac-current" aria-live="polite"><span>NOW PLAYING</span> <strong>{player.game}</strong></div>
  {games[pilot]}
  <details className="arc-credits"><summary>Game and artwork credits</summary>
   <p>Latveria Lockdown, Bifrost Relay, Stark Flight and the character art were created for this independent fan project. Infinity Forge uses Gabriele Cirulli’s 2048 engine; Hero Recall adapts Tania Rascia’s Memory. Both original projects are MIT licensed.</p>
   <div><a href="/game-licenses/2048-MIT.txt">2048 license</a><a href="/game-licenses/memory-MIT.txt">Memory license</a></div>
  </details></div>;
}
