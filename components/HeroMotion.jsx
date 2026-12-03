'use client';
import {useRef,useState} from 'react';
export default function HeroMotion(){
 const el=useRef(null),[paused,setPaused]=useState(false);
 function move(e){
  if(paused||e.pointerType==='touch'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const box=e.currentTarget.getBoundingClientRect();
  el.current.style.setProperty('--rx',((e.clientY-box.top)/box.height-.5)*-13+'deg');
  el.current.style.setProperty('--ry',((e.clientX-box.left)/box.width-.5)*17+'deg');
 }
 function reset(){if(el.current){el.current.style.setProperty('--rx','0deg');el.current.style.setProperty('--ry','0deg');}}
 return <div className={'rq-motion'+(paused?' rq-paused':'')} onPointerMove={move} onPointerLeave={reset}>
  <div ref={el} className="rq-orbit" aria-hidden="true"><i/><i/><i/><b/><b/><b/></div>
  <button type="button" className="rq-motion-toggle" aria-pressed={paused} onClick={()=>{reset();setPaused(!paused);}}>{paused?'Resume motion':'Pause motion'}</button>
 </div>;
}
