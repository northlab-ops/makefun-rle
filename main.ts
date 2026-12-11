import F from'fs'
F.globSync('/input/*.in').map(f=>F.writeFileSync('/output/'+f.slice(7,-2)+'out',(''+F.readFileSync(f)).replace(/^[^\n]*\n?|(.)\1*/gs,(m,c)=>c?m.length+c:'')))
