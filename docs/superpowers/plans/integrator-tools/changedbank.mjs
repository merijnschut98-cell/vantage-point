import {execSync} from 'node:child_process';import {mkdtempSync,writeFileSync} from 'node:fs';
// changedbank.mjs <repo> <from> <to> <modules,comma>: ids whose Dutch text changed
const [,,R,A,B,M]=process.argv;const get=async(r,m)=>{const d=mkdtempSync('/tmp/cb-');const f=d+'/x.mjs';writeFileSync(f,execSync(`git -C ${R} show ${r}:src/content/courses/banks/${m}.nl.js`));const x=await import(f);const v=Object.values(x)[0];return v.items||v};
const o={};for(const m of M.split(',')){const a=await get(A,m),b=await get(B,m);const s=i=>JSON.stringify([i.q,i.options,i.items,i.pairs,i.text,i.why]);o[m]=b.filter(i=>s(i)!==s(a.find(j=>j.id===i.id)||{})).map(i=>i.id)}
console.log(JSON.stringify(o));
