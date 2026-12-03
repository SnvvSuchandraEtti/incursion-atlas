'use client';
import {useSyncExternalStore,useState} from 'react';
import {titles} from '../src/data.mjs';
import {mediaLinks} from '../src/media-links.mjs';
import {refreshWatch,watchEvent,watchedTitles,subscribeWatch,toggleWatch} from '../src/watch-store.mjs';
import {timeLabel} from '../src/logic.mjs';
import Trailer from './Trailer.jsx';

const names=new Map(titles.map(t=>[t.id,t.name]));
const fileHref=id=>'/titles/'+encodeURIComponent(id)+'/';

export default function TitlePage({title:t}) {
  const on=useSyncExternalStore(subscribeWatch,()=>{refreshWatch();return watchedTitles.has(t.id);},()=>false);
  const [message,setMessage]=useState('');
  const m=mediaLinks(t);
  const facts=[['Year',t.year],['Runtime',t.minutes==null?'Unavailable':(t.runtimeEstimated?'Approx. ':'')+timeLabel(t.minutes)],['Format',t.type],['Watch priority',t.priority]];
  if(t.episodes)facts.push(['Episodes',t.episodes]);
  function toggle(){
    const saved=toggleWatch(t.id);
    window.dispatchEvent(new Event(watchEvent));
    setMessage(saved?'':'Device storage is unavailable. This change lasts for this visit.');
  }
  return <article className="nx-explore nx-title-page">
    <div className="nx-file-breadcrumb"><a href="/guide/">Watch guide</a><span aria-hidden="true"> / </span>{t.universe}</div>
    <header className="nx-intro">
      <h1>{t.name}</h1><p className="nx-lede">{t.summary}</p>
      <div className="nx-file-actions">
        <button type="button" className="nx-solid" aria-pressed={on} onClick={toggle}>{on?'✓ Watched · undo':'Mark as watched'}</button>
        <a className="nx-smallbtn" href="/progress/">My progress</a>
      </div>
      <p role="status">{message}</p>
    </header>
    <dl className="nx-facts">{facts.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    <div className="nx-file-grid"><section className="nx-file-block">
      <h2>Why it matters</h2><p>{t.why}</p>
      {t.characters?.length>0 && <><h2>Characters</h2><p>{t.characters.join(' · ')}</p></>}
      {t.spoiler && !t.relatedAnchor && <details className="nx-spoiler"><summary>Reveal story spoilers</summary><p>{t.spoiler}</p></details>}
      {t.connections?.length>0 && <><h2>Connected titles</h2><ul className="nx-linked">{t.connections.map(c=><li key={c.id}><a href={fileHref(c.id)}>{names.get(c.id)||c.id}</a><span>{c.reason}</span></li>)}</ul></>}
    </section><aside className="nx-file-block">
      <h2>Where to watch in India</h2>
      <div className="nx-file-links">{m.india && <a href={m.india} target="_blank" rel="noopener noreferrer">View on JioHotstar ↗</a>}
      <a href={m.availability} target="_blank" rel="noopener noreferrer">Check India streaming options ↗</a></div>
      <h2>Official trailer</h2>
      {m.video?<Trailer videoId={m.video} title={t.name}/>:<p>Explore the <a href={t.source} target="_blank" rel="noopener noreferrer">original studio page ↗</a> for footage and release information.</p>}
      <h2>Film sources</h2>
      <div className="nx-file-links"><a href={t.source} target="_blank" rel="noopener noreferrer">Studio title information ↗</a>
      {m.imdb && <a href={m.imdb} target="_blank" rel="noopener noreferrer">IMDb title page ↗</a>}</div>
    </aside></div>
  </article>;
}
