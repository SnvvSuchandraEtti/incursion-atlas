export const brand='Avengers: Doomsday Ready';
export const regions={
 IN:{name:'India',label:'17 DEC 2026',zone:'IST',target:'2026-12-17T00:00:00+05:30',source:'https://www.youtube.com/watch?v=x_MXZBmKJ4Y'},
 US:{name:'United States',label:'18 DEC 2026',zone:'ET',target:'2026-12-18T00:00:00-05:00',source:'https://thewaltdisneycompany.com/news/d23-2026-disney-entertainment-showcase/'},
 GB:{name:'United Kingdom',label:'16 DEC 2026',zone:'GMT',target:'2026-12-16T00:00:00Z',source:'https://press.disney.co.uk/news/marvel-studios-avengers-doomsday-debuts-new-trailer-and-poster'}
};
export function timeLeft(target,now=Date.now()){
 const diff=Math.max(0,Math.floor((Date.parse(target)-now)/1000));
 return {released:now>=Date.parse(target),values:[Math.floor(diff/86400),Math.floor(diff/3600)%24,Math.floor(diff/60)%60,diff%60]};
}
