import Link from 'next/link';
import Nav from '../components/Nav';
import Brand from '../components/Brand';
import LegacyLinks from '../components/LegacyLinks';
import '../src/base.css';
import '../src/explore.css';
import '../src/field.css';
import '../src/poll.css';
import './ready.css';
import './rewatch.css';
import {siteName,siteUrl,description,pageMeta} from '../lib/site.mjs';
export const metadata={metadataBase:new URL(siteUrl),...pageMeta(siteName,description,'/'),title:{default:siteName,template:'%s | '+siteName},icons:{icon:'/assets/ready-icon.svg'}};
export const viewport={themeColor:'#0a1014'};
export default function Layout({children}){
 return <html lang="en"><body><a className="skip" href="#main">Skip to content</a><Nav/><LegacyLinks/><main id="main" tabIndex="-1">{children}</main><footer className="ready-foot"><div><Link href="/" aria-label="Avengers: Doomsday Ready home"><Brand/></Link><nav aria-label="More to explore"><Link href="/archive/">Story archive</Link><Link href="/quiz/">Marvel quiz</Link><Link href="/poll/">Fan predictions</Link><Link href="/titles/">All films &amp; series</Link><Link href="/about/">Sources &amp; privacy</Link></nav></div><p>Independent fan project. Marvel characters and titles belong to their respective owners.</p></footer></body></html>;
}
