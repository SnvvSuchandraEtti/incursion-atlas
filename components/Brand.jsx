export function Signal({size=38}){
 return <svg className="signal-logo" width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" fill="none"><path d="M24 2 44 13v22L24 46 4 35V13Z" stroke="currentColor" strokeWidth="2"/><circle cx="24" cy="24" r="14.5" stroke="currentColor" strokeWidth="1.3" strokeDasharray="11 3"/><path d="m14 19 10 17 10-17z" stroke="currentColor" strokeWidth="2.4"/><path d="m19 22 5 8 5-8z" fill="currentColor"/></svg>;
}
export default function Brand(){
 return <span className="ready-brand doom-brand"><img src="/assets/marvel-doomsday-title.webp" alt="" width="800" height="322"/><span><strong>READY</strong><small>FAN GUIDE</small></span></span>;
}
