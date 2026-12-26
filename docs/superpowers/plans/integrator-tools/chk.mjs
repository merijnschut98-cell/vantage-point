import {createHash} from 'node:crypto';import fs from 'node:fs';
const U='https://www.vantagepoint-academy.nl/';const j=JSON.parse(fs.readFileSync('shell.json','utf8'));const f=j.files||j;const l=Array.isArray(f)?f:Object.entries(f);
let i=0,ok=0,bad=[];const w=async()=>{while(i<l.length){const [p,h]=l[i++];try{const r=await fetch(U+p);const b=Buffer.from(await r.arrayBuffer());const d=createHash('sha256').update(b);const hex=createHash('sha256').update(b).digest('hex'),b64=d.digest('base64');(hex.startsWith(String(h).replace('sha256-',''))||b64===String(h).replace('sha256-','')||hex===h)?ok++:bad.push([p,r.status,h,hex.slice(0,12)])}catch(e){bad.push([p,e.message])}}};
await Promise.all(Array.from({length:12},w));console.log(l.length,'ok',ok,'bad',bad.length,bad.slice(0,4));
