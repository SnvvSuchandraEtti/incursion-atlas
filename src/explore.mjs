import {mediaLinks,videoFrameAttributes,videoUrl} from './media-links.mjs';
// The atlas and catalog share one set of filters and one title detail view.
const svgNamespace = 'http://www.w3.org/2000/svg';
const ranks = { Essential: 0, Recommended: 1, Context: 2 };
const palettes = ['#d5fa50', '#91bcfd', '#fdac82', '#c7a5f1', '#86d7c0', '#e7cc81'];
const duration = n => n >= 60 ? Math.floor(n / 60) + 'h' + (n % 60 ? ' ' + n % 60 + 'm' : '') : n + 'm';
const idKey = id => String(id);
const watched = (api, t) => api.watched.has(t.id);
const byRank = (a, b) => (ranks[a.priority] ?? 9) - (ranks[b.priority] ?? 9) || a.year - b.year || a.name.localeCompare(b.name);
const str = v => String(v ?? '');

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}
function svg(tag, attributes, text) {
  const node = document.createElementNS(svgNamespace, tag);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, str(value));
  if (text !== undefined) node.textContent = text;
  return node;
}
function button(label, className, action) {
  const node = el('button', className, label);
  node.type = 'button';
  node.addEventListener('click', action);
  return node;
}
function safeLink(label, url, className = '') {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'https:') return null;
    const link = el('a', className, label);
    link.href = parsed.href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  } catch { return null; }
}
function selectFilter(label, options, changed) {
  const wrapper = el('label', 'nx-filter');
  wrapper.append(el('span', '', label));
  const select = el('select');
  for (const [value, name] of options) {
    const item = el('option', '', name);
    item.value = value;
    select.append(item);
  }
  select.addEventListener('change', () => changed(select.value));
  wrapper.append(select);
  return { wrapper, select };
}
function fact(term, value) {
  const item = el('div');
  item.append(el('dt', '', term), el('dd', '', value));
  return item;
}
function connectIndex(titles) {
  const byId = new Map(titles.map(t => [idKey(t.id), t]));
  const neighbors = new Map(titles.map(t => [idKey(t.id), new Map()]));
  for (const t of titles) {
    for (const c of t.connections || []) {
      const from = idKey(t.id), to = idKey(c.id);
      if (!byId.has(to) || from === to) continue;
      const reason = c.reason || 'Editorial viewing connection.';
      if (!neighbors.get(from).has(to)) neighbors.get(from).set(to, reason);
      if (!neighbors.get(to).has(from)) neighbors.get(to).set(from, reason);
    }
  }
  return { byId, neighbors };
}
function openFile(api, t) {
  if (api.openTitle) api.openTitle(t.id);
  else showTitle(t.id, api);
}
function changedWatch(api, t) {
  api.toggle(t.id);
  window.dispatchEvent(new CustomEvent('nexus-watch-change', { detail: t.id }));
}
function searchText(t) {
  return [t.name, t.universe, t.year, ...(t.characters || [])].join(' ').toLocaleLowerCase();
}
function timeOrder(t) {
  // Chronology is meaningful within individual story lines. Entries with no
  // explicit chronology fall back to release year inside their own universe.
  return t.chronology ?? t.chronologicalYear ?? t.year;
}
const metric = t => [t.year, t.type, Number(t.minutes) > 0 ? duration(t.minutes) : null].filter(Boolean).join(' · ');

export function renderExplore(root, mode, api) {
  const titles = api.titles;
  const { byId, neighbors } = connectIndex(titles);
  const universes = [...new Set(titles.map(t => t.universe))];
  const colors = new Map(universes.map((u, i) => [u, palettes[i % palettes.length]]));
  const isAtlas = String(mode).replace(/^#/, '') === 'atlas';
  const q = { query: '', universe: '', priority: '', type: '', order: 'priority', hide: false };
  let selectedId = null, layout = 'focus', destroyGraph = () => {}, displayed = [];
  const shell = el('section', 'nx-explore');
  const head = el('header', 'nx-intro');
  head.append(el('p', 'nx-kicker', 'DOOMSDAY FIELD GUIDE'),
    el('h1', '', isAtlas ? 'Multiverse atlas' : 'Watch guide'),
    el('p', 'nx-lede', isAtlas ? 'Trace the story connections between films, series and the worlds they bring together.' : 'Build your watchlist, find the essentials and keep track of the stories you’ve seen.'));
  const viewNav = el('nav', 'nx-viewnav');
  viewNav.setAttribute('aria-label', 'Explore the catalog');
  for (const [path, label] of [['atlas', 'Atlas'], ['guide', 'Watch guide']]) {
    const link = el('a', '', label);
    link.href = '/' + path + '/';
    if ((path === 'atlas') === isAtlas) link.setAttribute('aria-current', 'page');
    viewNav.append(link);
  }
  head.append(viewNav);

  const controls = el('div', 'nx-controls');
  const search = el('label', 'nx-search');
  search.append(el('span', '', 'Search the archive'));
  const input = el('input');
  input.type = 'search';
  input.placeholder = 'Title, character or year';
  input.addEventListener('input', () => { q.query = input.value.trim().toLocaleLowerCase(); paint(); });
  search.append(input);
  controls.append(search);
  const filters = [];
  const filter = (key, label, entries) => {
    const result = selectFilter(label, entries, v => { q[key] = v; paint(); });
    controls.append(result.wrapper);
    filters.push([key, result.select]);
  };
  filter('universe', 'Universe', [['', 'All universes'], ...universes.map(u => [u, u])]);
  filter('priority', 'Priority', [['', 'All priorities'], ...Object.keys(ranks).map(p => [p, p])]);
  filter('type', 'Format', [['', 'Films & series'], ...[...new Set(titles.map(t => t.type))].map(v => [v,v])]);
  filter('order', 'Order', [['priority','Doomsday prep'],['release','Release year'],['universe','Universe & release'],['name','Title A–Z']]);
  const actions = el('div', 'nx-filterfoot');
  const stat = el('p','nx-stat');
  stat.setAttribute('aria-live', 'polite');
  const checkLabel = el('label','nx-check');
  const check = el('input'); check.type = 'checkbox';
  check.addEventListener('change', () => { q.hide = check.checked; paint(); });
  checkLabel.append(check, el('span', '', 'Hide watched'));
  const reset = button('Clear filters', 'nx-textbtn', () => {
    q.query = ''; q.universe = ''; q.priority = ''; q.type = ''; q.order = 'priority'; q.hide = false;
    input.value = ''; check.checked = false;
    for (const [key, control] of filters) control.value = q[key];
    paint();
  });
  actions.append(stat, checkLabel, reset);
  const result = el('div','nx-results');
  shell.append(head,controls,actions,result);
  root.replaceChildren(shell);

  function getMatches() {
    const items = titles.filter(t => (!q.query || searchText(t).includes(q.query)) &&
      (!q.universe || q.universe === t.universe) && (!q.priority || q.priority === t.priority) &&
      (!q.type || q.type === t.type) && (!q.hide || !watched(api,t)));
    if (q.order === 'release') items.sort((a,b) => a.year-b.year || titles.indexOf(a)-titles.indexOf(b));
    else if (q.order === 'universe') items.sort((a,b) => a.universe.localeCompare(b.universe) || timeOrder(a)-timeOrder(b) || a.name.localeCompare(b.name));
    else if (q.order === 'name') items.sort((a,b) => a.name.localeCompare(b.name));
    else items.sort(byRank);
    return items;
  }
  function guideCard(t) {
    const box = el('article', 'nx-card');
    box.style.setProperty('--nx-group', colors.get(t.universe));
    const meta = el('div','nx-card-meta');
    meta.append(el('span','nx-tag',t.priority),el('span','nx-universe',t.universe));
    const h = el('h2');
    const link = el('a','',t.name); link.href = '/titles/' + encodeURIComponent(t.id) + '/';
    link.addEventListener('click', e => {
      if (e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault(); openFile(api,t);
    });
    h.append(link);
    const bottom = el('div','nx-card-bottom');
    const toggle = button(watched(api,t) ? '✓ Watched' : '+ Watched','nx-smallbtn',() => changedWatch(api,t));
    toggle.dataset.focus = 'watch-' + t.id;
    toggle.setAttribute('aria-pressed', String(watched(api,t)));
    toggle.setAttribute('aria-label', (watched(api,t) ? 'Unmark ' : 'Mark ') + t.name + ' as watched');
    bottom.append(el('span','',metric(t)),toggle);
    box.append(meta,h,el('p','nx-card-summary',t.summary),bottom);
    return box;
  }
  function paint() {
    destroyGraph(); destroyGraph = () => {};
    const previousFocus = result.contains(document.activeElement) ? document.activeElement?.getAttribute('data-focus') : null;
    const indexScroll = result.querySelector('.nx-index-list')?.scrollTop || 0;
    const restore = () => {
      const indexList = result.querySelector('.nx-index-list');
      if (indexList) indexList.scrollTop = indexScroll;
      if (!previousFocus) return;
      const target = [...result.querySelectorAll('[data-focus]')].find(n=>n.getAttribute('data-focus')===previousFocus);
      (target || result.querySelector('.nx-smallbtn,.nx-index-item') || input).focus({preventScroll:true});
    };
    result.replaceChildren();
    displayed = getMatches();
    stat.textContent = displayed.length + (displayed.length === 1 ? ' title' : ' titles') + ' of ' + titles.length;
    reset.hidden = !q.query && !q.universe && !q.priority && !q.type && !q.hide && q.order === 'priority';
    if (!displayed.length) {
      const empty = el('div','nx-empty'); empty.append(el('h2','','No matching titles'),el('p','','Try another title or clear your filters.'));
      result.append(empty); restore(); return;
    }
    if (!isAtlas) {
      const grid = el('div','nx-grid');
      for (const t of displayed) grid.append(guideCard(t));
      result.append(grid); restore(); return;
    }
    if (!displayed.some(t => idKey(t.id) === selectedId)) {
      const hub = displayed.find(t => neighbors.get(idKey(t.id)).size > 2);
      selectedId = idKey((hub || displayed[0]).id);
    }
    const atlas = el('div','nx-atlas');
    const plot = el('div','nx-plot');
    const toolbar = el('div','nx-plotbar');
    const modes = el('div','nx-segment');
    for (const [id,label] of [['focus','Connections'],['all','Overview']]) {
      const b = button(label,'',() => { if(layout !== id) {layout = id; paint();} });
      b.dataset.focus = 'mode-' + id; b.setAttribute('aria-pressed', String(layout === id)); modes.append(b);
    }
    const camera = el('div','nx-camera');
    toolbar.append(modes,camera);
    const stage = el('div','nx-stage');
    const detail = el('div','nx-map-info');
    const legend = el('div','nx-legend');
    legend.setAttribute('aria-label','Universe colors');
    for (const u of [...new Set((layout === 'all' ? displayed : [byId.get(selectedId), ...displayed.filter(t=>neighbors.get(selectedId).has(idKey(t.id))).sort(byRank).slice(0,6)]).map(t=>t.universe))]) {
      const key = el('span','',u); key.style.setProperty('--nx-group', colors.get(u)); legend.append(key);
    }
    plot.append(toolbar,stage,legend,detail);
    const index = el('aside','nx-index');
    const indexHead = el('h2','','Title index');
    const indexList = el('div','nx-index-list');
    for (const t of displayed) {
      const active = idKey(t.id) === selectedId;
      const b = button('', 'nx-index-item', () => { selectedId = idKey(t.id); layout='focus'; paint(); });
      b.append(el('span','nx-index-name',t.name), el('span','nx-index-sub', t.year + ' · ' + t.priority + (watched(api,t) ? ' · Watched' : '')));
      b.dataset.focus = 'index-' + t.id; b.setAttribute('aria-pressed',String(active)); indexList.append(b);
    }
    index.append(indexHead,indexList);
    atlas.append(plot,index); result.append(atlas);
    function focusTitle(id) {
      if (!displayed.some(t => idKey(t.id) === id)) { openFile(api,byId.get(id)); return; }
      selectedId = id; layout='focus'; paint();
    }
    const current = byId.get(selectedId);
    function explain(name,summary,t) {
      detail.replaceChildren();
      const copy = el('div');
      copy.append(el('h3','',name),el('p','',summary));
      detail.append(copy,button('Open title file','nx-solid',() => openFile(api,t)));
    }
    explain(current.name, layout === 'all' ? 'Select a title to trace its connections.' : current.why, current);
    destroyGraph = mountGraph({stage,camera,current,displayed,byId,neighbors,colors,layout,api,focusTitle,explain});
    restore();
  }
  const refresh = () => { if (shell.isConnected) paint(); };
  window.addEventListener('nexus-watch-change',refresh);
  const cleanup = () => { destroyGraph(); window.removeEventListener('nexus-watch-change',refresh); };
  api.onCleanup?.(cleanup);
  paint();
  return cleanup;
}

function wrapTitle(value, limit) {
  const words = value.split(/\s+/), lines = [];
  let line = '';
  for (const word of words) {
    if (!line || (line + ' ' + word).length <= limit) line += (line ? ' ' : '') + word;
    else { lines.push(line); line = word; }
  }
  if (line) lines.push(line);
  if (lines.length > 2) lines.splice(1,lines.length-1,lines.slice(1).join(' '));
  return lines.slice(0,2).map(s => s.length > limit+1 ? s.slice(0, limit-1).replace(/\s+$/,'') + '…' : s);
}
function mountGraph({stage,camera,current,displayed,byId,neighbors,colors,layout,api,focusTitle,explain}) {
  let scale=1, dx=0, dy=0, w=760, h=400;
  let world, viewport, live=true, frame=0, moved=false, lastPinch=0, lastMid;
  const pointers=new Map();
  const titleId=idKey(current.id);
  const visibleIds=new Set(displayed.map(t=>idKey(t.id)));
  const related=[...neighbors.get(titleId).keys()].filter(id=>visibleIds.has(id)).map(id=>byId.get(id)).sort(byRank);
  const edges=[], positions=new Map();
  function transform() { world?.setAttribute('transform','translate('+dx+' '+dy+') scale('+scale+')'); }
  function zoomAt(f,x=w/2,y=h/2) {
    const n=Math.min(4,Math.max(0.28,scale*f)), r=n/scale;
    dx=x-(x-dx)*r; dy=y-(y-dy)*r; scale=n; transform();
  }
  function fit() {
    if (!positions.size || !world) return;
    const bounds=world.getBBox(), pad=13;
    scale=Math.min(1.15,(w-2*pad)/Math.max(bounds.width,1),(h-2*pad)/Math.max(bounds.height,1));
    dx=(w-bounds.width*scale)/2-bounds.x*scale; dy=(h-bounds.height*scale)/2-bounds.y*scale;
    transform();
  }
  for (const [label,symbol,fn] of [['Zoom out','−',()=>zoomAt(1/1.3)],['Zoom in','+',()=>zoomAt(1.3)],['Fit map','Fit',fit]]) {
    const b=button(symbol,'',fn); b.setAttribute('aria-label',label); b.title=label; camera.append(b);
  }
  function actionable(node,label,fn) {
    node.setAttribute('role','button'); node.setAttribute('aria-label',label); node.setAttribute('tabindex','0');
    node.addEventListener('click',()=>{if(!moved) fn();});
    node.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fn();}});
  }
  function draw() {
    if (!live || !stage.isConnected || stage.clientWidth < 1) return;
    const oldW=w; w=stage.clientWidth;
    h=layout==='all' ? (w<520?405:460) : (w<510?Math.max(274,120+Math.ceil(Math.min(related.length,6)/2)*93):420);
    const small=w<510, nodeWidth=layout==='all'?150:(small?Math.min(148,(w-38)/2):Math.min(164,(w-64)/3.1));
    const half=nodeWidth/2, nodeH=57;
    positions.clear(); edges.length=0;
    const underlays=[];
    if(layout==='focus') {
      positions.set(titleId, {x:w/2,y:small?54:h/2});
      const shown=related.slice(0,6);
      shown.forEach((t,i)=>{
        const row=Math.floor(i/2), col=i%2;
        const oddEnd=small && shown.length%2===1 && i===shown.length-1;
        const x=small ? (oddEnd?w/2:(col? w*0.75:w*0.25)) : (col ? w-half-16:half+16);
        const sideCount=Math.ceil((shown.length-col)/2);
        const y=small?154+row*92:h*(row+1)/(sideCount+1);
        positions.set(idKey(t.id),{x,y}); edges.push([titleId,idKey(t.id),neighbors.get(titleId).get(idKey(t.id))]);
      });
    } else {
      const groups=new Map();
      for(const t of displayed){if(!groups.has(t.universe)) groups.set(t.universe,[]); groups.get(t.universe).push(t);}
      let y=46;
      const cols=Math.max(2,Math.min(5,Math.ceil(Math.sqrt(displayed.length/2))));
      const colW=196, rowH=87;
      for(const [universe,group] of groups){
        underlays.push(svg('text',{x:8,y:y-18,class:'nx-band-label',fill:colors.get(universe)},universe.toUpperCase()));
        group.forEach((t,i)=>positions.set(idKey(t.id),{x:94+(i%cols)*colW,y:y+23+Math.floor(i/cols)*rowH}));
        y+=Math.ceil(group.length/cols)*rowH+44;
      }
      for(const [from] of positions) for(const [to, reason] of neighbors.get(from)) {
        if(positions.has(to) && from<to) edges.push([from,to,reason]);
      }
    }
    viewport=svg('svg',{viewBox:'0 0 '+w+' '+h,role:'group','aria-label':'Interactive multiverse map. Select a title or connection. Use zoom controls or drag the map.'});
    viewport.style.height=h+'px';
    world=svg('g',{});
    world.append(...underlays);
    for(const [from,to,reason] of edges) {
      const a=positions.get(from), b=positions.get(to);
      const middle=(a.x+b.x)/2;
      const d='M '+a.x+' '+a.y+' C '+middle+' '+a.y+' '+middle+' '+b.y+' '+b.x+' '+b.y;
      const route=svg('g',{class:'nx-route'});
      const narrative='Connection between '+byId.get(from).name+' and '+byId.get(to).name;
      route.append(svg('title',{},narrative+'. '+reason),svg('path',{d,class:'nx-route-hit'}),svg('path',{d,class:'nx-route-line'}));
      actionable(route,narrative,()=>explain(byId.get(from).name+' × '+byId.get(to).name,reason,byId.get(to)));
      world.append(route);
    }
    for(const [id,pos] of positions) {
      const t=byId.get(id), isCenter=id===titleId, group=svg('g',{class:'nx-node'+(isCenter?' nx-selected':''),transform:'translate('+pos.x+' '+pos.y+')'});
      const name=t.name, color=colors.get(t.universe);
      group.setAttribute('data-focus','graph-'+id);
      group.append(svg('title',{},name+' — '+t.universe+' · '+t.priority),svg('rect',{x:-half,y:-nodeH/2,width:nodeWidth,height:nodeH,rx:3,class:'nx-node-body'}));
      group.append(svg('rect',{x:-half,y:-nodeH/2,width:3,height:nodeH,fill:color,rx:1}));
      const left=-half+11;
      const lines=wrapTitle(name,Math.floor((nodeWidth-20)/7));
      lines.forEach((line,i)=>group.append(svg('text',{x:left,y:lines.length===1?-1:-7+i*15,class:'nx-node-name'},line)));
      group.append(svg('text',{x:left,y:21,class:'nx-node-year'},str(t.year)+(watched(api,t)?' · WATCHED':'')));
      actionable(group,name,()=>{if(layout==='focus' && isCenter)openFile(api,t);else focusTitle(id);});
      world.append(group);
    }
    viewport.append(world); stage.replaceChildren(viewport);
    if(oldW!==w||scale===1||layout==='all')fit();else transform();
  }
  let clickTimer;
  const loc=e=>{const r=stage.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top};};
  const midpoint=(a,b)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2});
  const distance=(a,b)=>Math.max(1,Math.hypot(a.x-b.x,a.y-b.y));
  function down(e) {
    if(e.button!==0) return;
    clearTimeout(clickTimer); const p=loc(e);
    if(!pointers.size)moved=false; pointers.set(e.pointerId,p);
    if(pointers.size===2){const [a,b]=[...pointers.values()]; lastPinch=distance(a,b);lastMid=midpoint(a,b);}
  }
  function move(e) {
    if(!pointers.has(e.pointerId))return;
    const p=loc(e), prev=pointers.get(e.pointerId);
    if(pointers.size===1&&!moved&&Math.hypot(p.x-prev.x,p.y-prev.y)<4)return;
    pointers.set(e.pointerId,p);moved=true;stage.setPointerCapture?.(e.pointerId);
    if(pointers.size===1){dx+=p.x-prev.x;dy+=p.y-prev.y;transform();}
    else if(pointers.size===2){
      const [a,b]=[...pointers.values()], mid=midpoint(a,b), dist=distance(a,b);
      if(lastMid){dx+=mid.x-lastMid.x;dy+=mid.y-lastMid.y;}
      if(lastPinch)zoomAt(dist/lastPinch,mid.x,mid.y);
      lastMid=mid;lastPinch=dist;
    }
  }
  function up(e){pointers.delete(e.pointerId);if(pointers.size<2){lastPinch=0;lastMid=null;} if(!pointers.size)clickTimer=setTimeout(()=>{moved=false;},120);}
  function wheel(e){if(!e.ctrlKey && !e.metaKey)return;e.preventDefault();const p=loc(e);zoomAt(Math.exp(-e.deltaY*0.012),p.x,p.y);}
  function keys(e) {
    if(e.target!==stage)return;
    const v={ArrowLeft:[32,0],ArrowRight:[-32,0],ArrowUp:[0,32],ArrowDown:[0,-32]}[e.key];
    if(v){e.preventDefault();dx+=v[0];dy+=v[1];transform();}
  }
  stage.tabIndex=0;stage.setAttribute('aria-label','Map viewport. Arrow keys pan the map.');
  stage.addEventListener('pointerdown',down);stage.addEventListener('pointermove',move);
  stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
  stage.addEventListener('pointerleave',e=>{if(!stage.hasPointerCapture?.(e.pointerId))up(e);});
  stage.addEventListener('wheel',wheel,{passive:false});stage.addEventListener('keydown',keys);
  draw();
  const observer=typeof ResizeObserver==='undefined'?null:new ResizeObserver(()=>{if(stage.clientWidth!==w){cancelAnimationFrame(frame);frame=requestAnimationFrame(draw);}});
  observer?.observe(stage);
  return ()=>{live=false;clearTimeout(clickTimer);observer?.disconnect();cancelAnimationFrame(frame);};
}

export function showTitle(id,api) {
  const {byId,neighbors}=connectIndex(api.titles), t=byId.get(idKey(id));
  if(!t)return null;
  const previous=document.querySelector('dialog.nx-dialog');
  if(previous?.open)previous.close();
  previous?.remove();
  const dlg=el('dialog','nx-dialog');
  dlg.setAttribute('aria-labelledby','nx-dialog-title');
  const top=el('div','nx-dlg-head');
  const close=button('Close','nx-smallbtn',()=>dlg.close());
  top.append(el('span','nx-kicker','TITLE FILE'),close);
  const inside=el('div','nx-dlg-body');
  const tHeading=el('h2','',t.name);tHeading.id='nx-dialog-title';
  const data=el('dl','nx-facts');
  data.append(fact('Released',str(t.year)),fact('Format',t.type),fact(t.type==='Series'?'Season length':'Runtime',t.minutes?duration(t.minutes):'Unlisted'),fact('Priority',t.priority));
  if(t.episodes)data.append(fact('Episodes',str(t.episodes)));
  const lead=el('p','nx-dlg-lede',t.summary);
  inside.append(el('p','nx-eyeline',t.universe),tHeading,lead,data);
  if(t.why)inside.append(el('h3','','Why it matters'),el('p','',t.why));
  if(t.characters?.length){
    inside.append(el('h3','','Characters'),el('p','nx-chars',t.characters.join(' · ')));
  }
  if(t.spoiler){
    const sensitive=el('details','nx-spoiler');sensitive.append(el('summary','','Reveal story spoilers'),el('p','',t.spoiler));inside.append(sensitive);
  }
  const related=neighbors.get(idKey(t.id));
  if(related.size){
    inside.append(el('h3','','Story connections'));
    const list=el('ul','nx-linked');
    for(const [dest,reason] of related){
      const target=byId.get(dest),li=el('li');
      const link=el('a','',target.name);link.href='/titles/'+encodeURIComponent(target.id)+'/';
      link.addEventListener('click',e=>{
        if(e.button||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
        e.preventDefault();openFile(api,target);
      });
      li.append(link,el('span','',reason));list.append(li);
    }
    inside.append(list);
  }
  const source=safeLink('Source information ↗',t.source);
  if(source)inside.append(source);
  const media=mediaLinks(t);
  const resources=el('div','nx-media-links');
  for(const [label,url] of [['JioHotstar India ↗',media.india],['IMDb title page ↗',media.imdb]]) {
    const a=url && safeLink(label,url);
    if(a)resources.append(a);
  }
  const permanent=el('a','','Permanent title page');
  permanent.href='/titles/'+encodeURIComponent(t.id)+'/';
  resources.append(permanent);
  inside.append(resources);
  if(media.video) {
    inside.append(el('h3','','Official trailer'));
    const player=el('div','nx-trailer'), link=safeLink('Watch on YouTube ↗',videoUrl(media.video));
    const play=button('▶  Play official trailer','nx-play',()=>{
      const frame=el('iframe');
      Object.assign(frame,videoFrameAttributes(media.video,t.name));
      play.replaceWith(frame);
    });
    player.append(play,link);inside.append(player);
  }
  const footer=el('div','nx-dlg-foot');
  const toggle=button('','nx-solid',()=>{changedWatch(api,t);sync();});
  const sync=()=>{const on=watched(api,t);toggle.textContent=on?'✓ Watched · undo':'Mark as watched';toggle.setAttribute('aria-pressed',String(on));};
  sync();
  const where=safeLink('Where to watch in India ↗',media.availability,'nx-smallbtn');
  footer.append(toggle,where);
  dlg.append(top,inside,footer);document.body.append(dlg);
  const clickedOutside=e=>{if(e.target!==dlg)return;const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close();};
  dlg.addEventListener('click',clickedOutside);
  dlg.addEventListener('close',()=>{dlg.remove();document.dispatchEvent(new CustomEvent('title-closed',{detail:t.id,bubbles:true}));},{once:true});
  dlg.showModal();close.focus({preventScroll:true});
  return dlg;
}
