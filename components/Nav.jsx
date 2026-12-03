'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect,useState} from 'react';
import Brand from './Brand';
const links=[['/','Home'],['/#roadmap','Watch roadmap'],['/planner/','Marathon planner'],['/guide/','All titles'],['/arcade/','Arcade']];
export default function Nav(){
 const path=usePathname(),[open,setOpen]=useState(false);
 useEffect(()=>{setOpen(false);},[path]);
 useEffect(()=>{function close(e){if(e.key==='Escape')setOpen(false);}window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close);},[]);
 return <header className="ready-mast"><div className="ready-bar"><Link href="/" aria-label="Avengers: Doomsday Ready home"><Brand/></Link><nav aria-label="Main navigation" className={open?'ready-nav expanded':'ready-nav'} id="ready-nav">{links.map(([href,name])=><Link key={href} href={href} onClick={()=>setOpen(false)} aria-current={path===href?'page':undefined}>{name}</Link>)}</nav><Link href="/progress/" className="ready-progress"><span aria-hidden="true">▥</span> My progress</Link><button className="ready-menu" aria-label={open?'Close navigation':'Open navigation'} aria-controls="ready-nav" aria-expanded={open} onClick={()=>setOpen(!open)}><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 5h18M3 12h18M3 19h18"/></svg></button></div></header>;
}
