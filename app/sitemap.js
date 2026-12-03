import {siteUrl,sections} from '../lib/site.mjs';
import {titles} from '../src/data.mjs';
export const dynamic='force-static';
export default function sitemap(){return ['/','/arcade/','/titles/','/about/',...Object.keys(sections).map(s=>'/'+s+'/'),...titles.map(t=>'/titles/'+t.id+'/')].map(path=>({url:siteUrl+path}));}
