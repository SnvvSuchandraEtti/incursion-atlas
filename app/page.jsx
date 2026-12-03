import Link from 'next/link';
import Cinema from '../components/Cinema';
import TrailerRoom from '../components/TrailerRoom';
import {Signal} from '../components/Brand';
const classics=[
 ['thor','Thor','2011','One hammer. Two worlds.','classic-thor'],
 ['avengers','The Avengers','2012','The first time the team assembled.','classic-avengers'],
 ['x-men','X-Men','2000','Meet Xavier’s original team.','classic-xmen']
];
export default function Home(){return <>
<section className="rd-hero"><picture><source media="(max-width:650px)" srcSet="/assets/assemble-mobile.webp"/><img className="rd-hero-art" src="/assets/assemble-hero.webp" alt="Iron Man’s glowing gauntlet, Captain America’s shield and Thor’s hammer in the Avengers hangar" fetchPriority="high"/></picture><div className="rd-sparks" aria-hidden="true"><i/><i/><i/></div><div className="rd-width rd-intro"><p className="rd-kicker"><span className="rd-line"/> INDEPENDENT MARVEL FAN GUIDE</p><h1><span>Avengers:</span>Doomsday <em>Ready</em></h1><p>Catch up with the heroes, challenge a friend, and find your seats for Avengers: Doomsday.</p><div className="rd-actions"><a className="rd-btn rd-gold" href="#trailer">▶ &nbsp;Watch trailer</a><Link className="rd-btn rd-outline" href="/guide/">Start your rewatch →</Link></div></div></section>
<Cinema/>
<section className="rd-width rd-section"><div className="rd-heading"><div><p className="rd-kicker">BEFORE DOOMSDAY</p><h2>Revisit the classics</h2></div><Link href="/titles/">All 36 titles →</Link></div><div className="rd-cards">{classics.map(([id,name,year,line,asset])=><Link className="rd-card" key={id} href={'/titles/'+id+'/'}><img src={'/assets/'+asset+'.webp'} alt="" loading="lazy"/><div><small>{year} · FILM</small><h3>{name}</h3><p>{line}</p></div><span aria-hidden="true">↗</span></Link>)}</div></section>
<section className="rd-width rd-arc"><div className="rd-reactor" aria-hidden="true"><Signal size={88}/></div><div><p className="rd-kicker">AVENGERS ARCADE</p><h2>Suit up. Game on.</h2><p>Pick your hero. Forge a 2048 tile in Infinity Forge or match six pairs in Hero Recall.</p></div><Link href="/arcade/" className="rd-btn rd-gold">Enter the arcade →</Link></section>
<TrailerRoom/>
<section className="rd-width rd-section rd-more"><p className="rd-kicker">EXPLORE THE MULTIVERSE</p><h2>Your next mission</h2><div>{[['/atlas/','Explore the map','Follow the connections between films.'],['/planner/','Build a marathon','Fit your rewatch around the time you have.'],['/poll/','Pick your team','Choose who faces Doctor Doom.']].map(([url,name,desc])=><Link href={url} key={url}><strong>{name} ↗</strong><span>{desc}</span></Link>)}</div></section></>}
