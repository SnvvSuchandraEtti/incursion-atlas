import Link from 'next/link';
import {titles} from '../../src/data.mjs';
import {pageMeta} from '../../lib/site.mjs';
export const metadata=pageMeta('Marvel films and series','Browse the complete guide, play official trailers and find movie information.','/titles/');
export default function Index(){return <article className="wrap about"><p className="rd-kicker">WATCH GUIDE</p><h1>Films &amp; series</h1><p>Choose a title for its story connections and viewing options.</p><ul className="all-titles">{titles.map(t=><li key={t.id}><Link href={'/titles/'+t.id+'/'}>{t.name}</Link><small>{t.year} · {t.type}</small></li>)}</ul></article>}
