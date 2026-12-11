import e from'fs';e.globSync('/input/*.in').map(s=>e.writeFileSync('/output/'+s.slice(7,-2)+'out',(e.readFileSync(s)+'').replace(/^.*\n|(.)\1*/g,(s,e)=>e?s.length+e:'')))
