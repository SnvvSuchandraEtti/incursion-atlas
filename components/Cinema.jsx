'use client';
import {useEffect,useState} from 'react';
import {regions,timeLeft} from '../src/settings.mjs';
import {booking} from '../src/media.mjs';

export default function Cinema(){
  const [region,setRegion]=useState('IN'),[now,setNow]=useState(null);
  useEffect(()=>{
    try {const saved=localStorage.getItem('atlas.region');if(Object.hasOwn(regions,saved))setRegion(saved);} catch {}
    setNow(Date.now());const timer=setInterval(()=>setNow(Date.now()),1000);
    return ()=>clearInterval(timer);
  },[]);
  function choose(key){setRegion(key);try{localStorage.setItem('atlas.region',key);}catch{}}
  const local=regions[region],clock=now===null?null:timeLeft(local.target,now),ticket=booking[region];
  return <section id="tickets" aria-label="Cinema release and tickets" className="rd-cinema"><div className="rd-width rd-cinema-inner">
    <div><p className="rd-kicker">CINEMA COUNTDOWN</p><strong className="rd-date">{local.label} <small>· {local.zone}</small></strong></div>
    {clock?.released?<strong className="rd-date">Release day has arrived</strong>:<div className="rd-clock" aria-label="Time until the regional release">{['Days','Hours','Min','Sec'].map((unit,i)=><div key={unit}><b>{clock?String(clock.values[i]).padStart(2,'0'):'––'}</b><small>{unit}</small></div>)}</div>}
    <label className="rd-country">Cinema region<select value={region} onChange={e=>choose(e.target.value)}>{Object.entries(regions).map(([key,r])=><option key={key} value={key}>{r.name}</option>)}</select></label>
    <a className="rd-btn rd-outline" href={ticket.url} target="_blank" rel="noreferrer">Tickets on {ticket.provider} ↗</a>
  </div></section>;
}
