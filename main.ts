import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
mkdirSync('/output',{recursive:true});
for(const f of readdirSync('/input').filter((x)=>x.endsWith('.in'))){
const lines=readFileSync('/input/'+f,'utf8').split(/\r?\n/);
const n=parseInt(lines[0],10)||0;
const body=Array.from({length:n},(_,i)=>lines[i+1]??'');
const out=body.map((s)=>s.replace(/(.)\1*/g,(m)=>m.length+m[0])).join('\n');
writeFileSync('/output/'+f.replace(/\.in$/,'.out'),n?out+'\n':'');
}
