export const siteName = 'Avengers: Doomsday Ready';
export const siteUrl = 'https://avengers-doomsday-ready.vercel.app';
export const description = 'Ready for Avengers: Doomsday? Watch official trailers, find cinema tickets, play superhero mini-games and plan your Marvel rewatch.';
export const sections = {
 atlas: ['Multiverse map', 'Trace the connections between Marvel heroes, films and timelines.'],
 guide: ['Watch guide', 'Choose from 59 films and series, see where to watch, and track your Marvel rewatch.'],
 planner: ['Marathon planner', 'Build a realistic Marvel movie marathon from the time you have.'],
 progress: ['My progress', 'Find your Doomsday readiness score and share your watch progress.'],
 archive: ['Story archive', 'Explore Marvel characters, story checkpoints, official trailers and updates.'],
 quiz: ['Marvel quiz', 'Challenge your friends to three levels of Marvel trivia.'],
 poll: ['Fan prediction', 'Pick the team you would send to face Doctor Doom.']
};
export function pageMeta(title,desc,path){
 const url=new URL(path,siteUrl).href;
 return {title,description:desc,alternates:{canonical:url},openGraph:{type:'website',siteName,title:title===siteName?title:title+' | '+siteName,description:desc,url,images:[{url:siteUrl+'/assets/ready-social.jpg',width:1200,height:630,alt:'Avengers: Doomsday Ready fan guide'}]},twitter:{card:'summary_large_image',title:title===siteName?title:title+' | '+siteName,description:desc,images:[siteUrl+'/assets/ready-social.jpg']}};
}
