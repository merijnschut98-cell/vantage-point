// draftsheet.mjs <worktree> <draft.nl.js> <outdir> <keydir>
import fs from 'node:fs';const [w,f,o,k]=process.argv.slice(2);const {makeSheets}=await import(w+'/scripts/guess-sheet.mjs');
const d=(await import(f));const v=d.default??Object.values(d)[0];const lessons=Array.isArray(v)?v:v.lessons??Object.values(v).flatMap(x=>x.lessons??x);
const E=[];for(const l of lessons)for(const p of ['pre','recall','practice'])[l[p]??[]].flat().forEach((q,i)=>E.push({id:`${l.id}#${p[0]}${i}`,level:0,q}));
makeSheets(E).forEach((s,i)=>{fs.writeFileSync(`${o}/sheet${i+1}.txt`,s.text);fs.writeFileSync(`${k}/key${i+1}.json`,JSON.stringify(s.key));console.log(E.length,s.key.length)});
