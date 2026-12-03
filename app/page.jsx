import Link from 'next/link';
import Cinema from '../components/Cinema';
import TrailerRoom from '../components/TrailerRoom';
import HeroMotion from '../components/HeroMotion';
import {Roadmap,QuickPlanner,IndiaStreaming,StoryRecap} from '../components/Rewatch';
import {Signal} from '../components/Brand';

export default function Home(){return <>
<section className="rd-hero rq-hero">
 <picture><source media="(max-width:650px)" srcSet="/assets/assemble-mobile.webp"/><img className="rd-hero-art" src="/assets/assemble-hero.webp" alt="" fetchPriority="high"/></picture>
 <HeroMotion/>
 <div className="rd-width rd-intro"><p className="rd-kicker"><span className="rd-line"/> INDEPENDENT MARVEL FAN GUIDE</p>
 <h1><span>Avengers:</span>Doomsday <em>Ready</em></h1>
 <p>Know what to watch before Doomsday. Pick a film, track what you’ve seen, or build a rewatch in minutes.</p>
 <div className="rd-actions"><a className="rd-btn rd-gold" href="#roadmap">Start your rewatch ↓</a><a className="rd-btn rd-outline" href="#trailer">Watch trailer</a></div></div>
</section>
<Cinema/>
<nav className="rq-jumps" aria-label="Rewatch tools"><div className="rd-width"><a href="#roadmap">01 · Watch map</a><a href="#quick-plan">02 · Marathon</a><a href="#streaming">03 · Where to watch</a><a href="#recap">04 · Story recap</a></div></nav>
<div className="rd-width rq-flow">
 <Roadmap/><QuickPlanner compact/><IndiaStreaming/><StoryRecap/>
</div>
<TrailerRoom/>
<section className="rd-width rd-arc rq-arcade"><div className="rd-reactor" aria-hidden="true"><Signal size={88}/></div><div><p className="rd-kicker">AVENGERS ARCADE</p><h2>Suit up. Game on.</h2><p>Pick your hero. Forge a 2048 tile in Infinity Forge or match six pairs in Hero Recall.</p></div><Link href="/arcade/" className="rd-btn rd-gold">Enter the arcade →</Link></section>
</>}
