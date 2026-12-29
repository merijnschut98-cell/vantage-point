import fs from 'node:fs';const r=process.cwd();const {MODULES,loadModule}=await import(r+'/src/content/courses/index.js');
for(const m of MODULES.filter(x=>x.lessons?.length)){let c;try{c=await loadModule(m.subject,m.id,'nl')}catch{continue}
let n=0,parts=0;for(const l of c.lessons)for(const p of l.parts??[]){parts++;if(p.model)n++;}console.log(String(n).padStart(3),String(c.lessons.length).padStart(3),m.id,fs.existsSync(`${r}/src/content/courses/models/${m.id}.js`)?'':'-')}
