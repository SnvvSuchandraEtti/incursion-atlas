// Authorize only inline framework scripts actually emitted by this static build.
import {readdirSync,readFileSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
function visit(folder){
 for(const item of readdirSync(folder,{withFileTypes:true})){
  const path=join(folder,item.name);
  if(item.isDirectory()){visit(path);continue;}
  if(!item.name.endsWith('.html'))continue;
  const doc=readFileSync(path,'utf8'), hashes=new Set();
  for(const match of doc.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){
   if(!match[2]||/\bsrc=/.test(match[1]))continue;
   hashes.add("'sha256-"+createHash('sha256').update(match[2]).digest('base64')+"'");
  }
  const policy="script-src 'self' "+[...hashes].join(' ')+"; object-src 'none'; base-uri 'self'";
  writeFileSync(path,doc.replace('<head>','<head><meta http-equiv="Content-Security-Policy" content="'+policy+'">'));
 }
}
visit('out');
