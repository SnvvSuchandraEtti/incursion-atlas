'use client';
import {useEffect} from 'react';
import {sections} from '../lib/site.mjs';
import {titles} from '../src/data.mjs';
const ids=new Set(titles.map(t=>t.id));
export default function LegacyLinks(){
 useEffect(()=>{
  function migrate(){if(location.pathname!=='/')return;const hash=location.hash.slice(1);
   if(hash.startsWith('title/')&&ids.has(hash.slice(6)))location.replace('/titles/'+hash.slice(6)+'/'+location.search);
   else if(Object.hasOwn(sections,hash)||['arcade','about'].includes(hash))location.replace('/'+hash+'/'+location.search);
  }
  migrate();window.addEventListener('hashchange',migrate);return()=>window.removeEventListener('hashchange',migrate);
 },[]);return null;
}
