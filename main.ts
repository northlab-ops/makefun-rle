import * as fs from "node:fs";
fs.mkdirSync("/output",{recursive:true});
for(const f of fs.readdirSync("/input"))
if(f.endsWith(".in")){
const a=fs.readFileSync("/input/"+f,"utf8").split("\n");
const out=a.slice(1,1+ +a[0]).map((s)=>s.replace(/(.)\1*/g,(m)=>m.length+m[0])).join("\n");
fs.writeFileSync("/output/"+f.slice(0,-3)+".out",out+"\n"); }
