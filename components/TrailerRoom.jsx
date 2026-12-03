'use client';
import {useState} from 'react';
import {videos} from '../src/data.mjs';
import Trailer from './Trailer';
export default function TrailerRoom(){
 const [index,setIndex]=useState(0), item=videos[index],id=new URL(item.url).searchParams.get('v');
 return <section id="trailer" className="rd-width rd-section"><p className="rd-kicker">SCREENING ROOM</p><h2>Doomsday trailers</h2><div className="rd-screen">
 <div className="rd-projector" style={{backgroundImage:'linear-gradient(0deg,rgba(0,0,0,.82),rgba(0,0,0,.12)),url(https://i.ytimg.com/vi/'+id+'/hqdefault.jpg)'}}><Trailer key={id} videoId={id} title={'Avengers: Doomsday — '+item.name}/></div>
 <div className="rd-program"><p className="rd-kicker">SELECT A TRAILER</p>{videos.map((v,i)=><button key={v.url} aria-pressed={i===index} onClick={()=>setIndex(i)}><span aria-hidden="true">{i===index?'▶':'▷'}</span>{v.name}</button>)}<p className="rd-caption">{item.summary}</p></div></div></section>;
}
