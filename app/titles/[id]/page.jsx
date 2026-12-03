import {titles} from '../../../src/data.mjs';
import {pageMeta} from '../../../lib/site.mjs';
import {notFound} from 'next/navigation';
import TitlePage from '../../../components/TitlePage';
export const dynamicParams=false;
export const generateStaticParams=()=>titles.map(({id})=>({id}));
export async function generateMetadata({params}){const {id}=await params;const t=titles.find(v=>v.id===id);return t?pageMeta(t.name,t.summary,'/titles/'+id+'/'):{};}
export default async function Dossier({params}){const {id}=await params;const title=titles.find(t=>t.id===id);if(!title)notFound();return <TitlePage title={title}/>;}
