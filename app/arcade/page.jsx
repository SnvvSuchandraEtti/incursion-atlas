import Arcade from '../../components/Arcade';
import {pageMeta} from '../../lib/site.mjs';
export const metadata=pageMeta('Doom’s Arcade','Play five distinct Marvel-inspired games. Choose Doctor Doom, Thor, Iron Man, Captain America or Black Panther.','/arcade/');
export default function ArcadePage(){return <Arcade/>;}
