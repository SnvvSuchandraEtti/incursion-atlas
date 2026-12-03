import {notFound} from 'next/navigation';
import {sections,pageMeta} from '../../lib/site.mjs';
import {QuickPlanner} from '../../components/Rewatch';
import FieldScreen from '../../components/FieldScreen';
export const dynamicParams=false;
export const generateStaticParams=()=>Object.keys(sections).map(section=>({section}));
export async function generateMetadata({params}){const {section}=await params;if(!sections[section])return {};return pageMeta(...sections[section],'/'+section+'/');}
export default async function Screen({params}){const {section}=await params;if(!sections[section])notFound();return section==='planner'?<><div className="rd-width rq-flow rq-planner-page"><QuickPlanner/><a className="rq-quiet" href="#custom-budget">Set a custom daily limit or open a shared plan ↓</a></div><div id="custom-budget"><FieldScreen route={section}/></div></>:<FieldScreen route={section}/>;}
