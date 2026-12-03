import {notFound} from 'next/navigation';
import {sections,pageMeta} from '../../lib/site.mjs';
import FieldScreen from '../../components/FieldScreen';
export const dynamicParams=false;
export const generateStaticParams=()=>Object.keys(sections).map(section=>({section}));
export async function generateMetadata({params}){const {section}=await params;if(!sections[section])return {};return pageMeta(...sections[section],'/'+section+'/');}
export default async function Screen({params}){const {section}=await params;if(!sections[section])notFound();return <FieldScreen route={section}/>;}
