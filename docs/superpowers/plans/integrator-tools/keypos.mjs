import {readdirSync} from 'fs';
const [o,n]=process.argv.slice(2);let cnt=0,moved=[],nlen=[];
const pos=q=>q.kind==='order'||q.items||q.pairs?null:q.answers?q.answers.map(a=>(q.options||q.choices).indexOf(a)).sort().join():(q.options||q.choices)?String((q.options||q.choices).indexOf(q.answer)):null;
const walk=(m)=>{const out={};if(m.items)for(const i of m.items)out['bank#'+i.id]=i;else for(const l of m.lessons||[])for(const f of ['pre','recall','practice','quiz']){const v=l[f];if(Array.isArray(v))v.forEach((q,i)=>out[l.id+'#'+f[0]+i]=q);else if(v&&v.q)out[l.id+'#'+f[0]]=v;}
return out;};
for(const d of ['pm','eng','speak','perf','world','banks']){for(const f of readdirSync(`${n}/src/content/courses/${d}`).filter(f=>/\.nl\.js$/.test(f))){
 const imp=async(r,l)=>{try{const m=(await import(`${r}/src/content/courses/${d}/${f.replace('.nl.','.'+l+'.')}`)).default;return walk(Array.isArray(m)?{items:m}:m)}catch(e){return {}}};
 const N=await imp(n,'nl'),E=await imp(n,'en'),O=await imp(o,'nl');
 for(const k in N){const p=pos(N[k]);if(p===null)continue;cnt++;if(p.includes('-1'))moved.push(`NOANSWER ${f} ${k}`);
  if(E[k]&&pos(E[k])!==p)nlen.push(`${f} ${k} nl ${p} en ${pos(E[k])}`);
  if(O[k]&&pos(O[k])!==null&&pos(O[k])!==p)moved.push(`${f} ${k} old ${pos(O[k])} new ${p}`);}}}
console.log('checked',cnt,'moved',moved.length,'nl/en differ',nlen.length);console.log(moved.join('\n'));console.log('--');console.log(nlen.join('\n'));
