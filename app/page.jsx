import Link from 'next/link';
import Cinema from '../components/Cinema';
import TrailerRoom from '../components/TrailerRoom';
import HeroMotion from '../components/HeroMotion';
import {Roadmap,QuickPlanner,IndiaStreaming,StoryRecap} from '../components/Rewatch';
import {Signal} from '../components/Brand';

export default function Home(){return <>
<section className="rd-hero rq-hero doom-hero">
 <img className="rd-hero-art" src="/assets/doom-studio-poster.jpg" alt="" fetchPriority="high"/>
 <HeroMotion/>
 <div className="rd-width rd-intro"><p className="rd-kicker"><span className="rd-line"/> INDEPENDENT MARVEL FAN GUIDE</p>
 <h1 className="doom-title" aria-label="Avengers: Doomsday Ready"><img src="/assets/marvel-doomsday-title.webp" alt="" width="800" height="322"/><em>FAN GUIDE / READY</em></h1>
 <p>Know what to watch before Doomsday. Pick a film, track what you’ve seen, or build a rewatch in minutes.</p>
 <div className="rd-actions"><a className="rd-btn rd-gold" href="#roadmap">Start your rewatch ↓</a><a className="rd-btn rd-outline" href="#trailer">Watch trailer</a></div></div>
</section>
<Cinema/>
<nav className="rq-jumps" aria-label="Rewatch tools"><div className="rd-width"><a href="#roadmap">01 · Watch map</a><a href="#quick-plan">02 · Marathon</a><a href="#streaming">03 · Where to watch</a><a href="#recap">04 · Story recap</a></div></nav>
<div className="rd-width rq-flow">
 <Roadmap/><QuickPlanner compact/><IndiaStreaming/><StoryRecap/>
</div>
<TrailerRoom/>
<section className="rd-width rd-arc rq-arcade"><div className="rd-reactor" aria-hidden="true"><Signal size={88}/></div><div><p className="rd-kicker">LATVERIA / GAME DIVISION</p><h2>Doom’s Arcade</h2><p>Choose Doom, Thor, Iron Man, Captain America or Black Panther. Five characters, five different games.</p></div><Link href="/arcade/" className="rd-btn rd-gold">Enter the arcade →</Link></section>
</>}
