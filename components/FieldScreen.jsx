'use client';
import {useEffect,useRef} from 'react';
import {titles} from '../src/data.mjs';
import {renderExplore,showTitle} from '../src/explore.mjs';
import {renderField} from '../src/field.mjs';
import {renderPoll} from '../src/poll.mjs';
import {refreshWatch,toggleWatch,watchedTitles,watchKey} from '../src/watch-store.mjs';

const validIds=new Set(titles.map(t=>t.id));
const validRoutes=new Set(['atlas','guide','progress','planner','quiz','archive','poll','about','home']);
const routePath=key=>key==='home'?'/':'/'+key+'/';
const legacyTitle=()=>{try{return decodeURIComponent(location.hash.slice(7));}catch{return '';}};
const labels={atlas:'Multiverse atlas',guide:'Watch guide',progress:'My progress',planner:'Marathon planner',quiz:'Marvel quiz',archive:'Story archive',poll:'Fan prediction'};

export default function FieldScreen({route}){
  const host=useRef(null), notification=useRef(null);
  useEffect(()=>{
    const root=host.current, cleanup=[];
    let dialog=null, activeId=null, focusTarget=null, needsRender=false, noticeTimer;
    refreshWatch();
    const notice=text=>{if(!notification.current)return;notification.current.textContent=text;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>{if(notification.current)notification.current.textContent='';},4000);};
    function navigateHash(id){
      if(!validIds.has(id))return;
      if(!dialog?.open)focusTarget=document.activeElement;
      if(location.hash!=='#title/'+encodeURIComponent(id))location.hash='title/'+encodeURIComponent(id);
      else handleLocation();
    }
    async function share(text,href=location.href){
      const url=new URL(href,location.href);
      if(validRoutes.has(url.hash.slice(1))){url.pathname=routePath(url.hash.slice(1));url.hash='';}
      if(navigator.share){
        try{await navigator.share({title:'Avengers: Doomsday Ready',text,url:url.href});return;}
        catch(error){if(error.name==='AbortError')return;}
      }
      if(!navigator.clipboard)throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(text+'\n'+url.href);notice('Copied for sharing.');
    }
    const api={
      titles,watched:watchedTitles,share,openTitle:navigateHash,
      toggle(id){if(!toggleWatch(id))notice('Browser storage is unavailable. Changes last for this visit.');},
      onCleanup(fn){cleanup.push(fn);}
    };
    function draw(){
      for(const fn of cleanup.splice(0))fn();
      if(route==='atlas'||route==='guide')renderExplore(root,route,api);
      else if(route==='poll')renderPoll(root,api);
      else renderField(root,route,api);
    }
    function handleLocation(){
      if(location.hash.startsWith('#title/')){
        const id=legacyTitle();
        if(validIds.has(id)){
          if(activeId!==id){
            if(!dialog?.open)focusTarget=document.activeElement;
            activeId=id;dialog=showTitle(id,api);
          }
          return;
        }
      }
      if(activeId){activeId=null;dialog?.close();dialog=null;}
      const target=location.hash.slice(1);
      if(validRoutes.has(target)&&target!==route){
        const url=new URL(routePath(target),location.origin);
        url.search=location.search;
        location.replace(url.href);
      }
    }
    function onClose(event){
      if(event.detail!==activeId)return;
      activeId=null;dialog=null;
      if(location.hash.startsWith('#title/'))history.replaceState(history.state,'',location.pathname+location.search);
      if(needsRender){draw();needsRender=false;}
      if(focusTarget?.isConnected)focusTarget.focus({preventScroll:true});
      else root.querySelector('h1')?.focus?.({preventScroll:true});
    }
    function onWatch(){
      if(route==='planner'||route==='progress'){
        if(dialog?.open)needsRender=true;
        else draw();
      }
    }
    const sync=e=>{if(e.key===watchKey||e.key===null){refreshWatch();window.dispatchEvent(new Event('nexus-watch-change'));}};
    draw();
    document.addEventListener('title-closed',onClose);
    window.addEventListener('hashchange',handleLocation);
    window.addEventListener('storage',sync);
    window.addEventListener('nexus-watch-change',onWatch);
    handleLocation();
    return ()=>{
      window.removeEventListener('hashchange',handleLocation);
      window.removeEventListener('storage',sync);
      window.removeEventListener('nexus-watch-change',onWatch);
      document.removeEventListener('title-closed',onClose);
      activeId=null;
      if(dialog?.open)dialog.close();
      clearTimeout(noticeTimer);
      for(const fn of cleanup.splice(0))fn();
    };
  },[route]);
  return <><div ref={host}><div className="nx-explore"><h1>{labels[route]}</h1><p>Loading interactive tools…</p>
      <noscript>Enable JavaScript for the interactive tools, or <a href="/titles/">browse the title index</a>.</noscript></div></div>
    <div className="nx-toast" role="status" ref={notification}/></>;
}
