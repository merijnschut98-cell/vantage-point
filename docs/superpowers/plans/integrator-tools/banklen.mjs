import {readdirSync} from 'node:fs';import {pathToFileURL} from 'node:url';
const d=process.argv[2]+'/src/content/courses/banks/';const n=t=>String(t||'').trim().split(/\s+/).length;
for(const f of readdirSync(d).filter(f=>f.endsWith('.nl.js'))){const m=await import(pathToFileURL(d+f));const v=Object.values(m).find(x=>x&&(Array.isArray(x)||Array.isArray(x.items)));const it=Array.isArray(v)?v:v?.items;if(!it){console.log(f,'?');continue}
const L=it.map(i=>n(i.q)+[...(i.options||i.items||[])].flat().reduce((a,o)=>a+n(typeof o==='string'?o:JSON.stringify(o)),0));const q=it.map(i=>n(i.q));
console.log(f.padEnd(26),'items',it.length,'q avg',Math.round(q.reduce((a,b)=>a+b)/q.length),'q>45',q.filter(x=>x>45).length,'card avg',Math.round(L.reduce((a,b)=>a+b)/L.length),'card>90',L.filter(x=>x>90).length)}
