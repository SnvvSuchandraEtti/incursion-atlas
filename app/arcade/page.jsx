import Arcade from '../../components/Arcade';
import {pageMeta} from '../../lib/site.mjs';
export const metadata=pageMeta('Superhero arcade','Pick your hero and play quick Marvel-inspired browser games.','/arcade/');
export default function ArcadePage(){return <Arcade/>;}
