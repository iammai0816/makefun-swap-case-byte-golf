import{readdirSync as r,readFileSync as f,writeFileSync as w}from"fs"
const n=r("/input")[0]
w("/output/"+n.slice(0,-2)+"out",f("/input/"+n).map(c=>(c|32)>96&&(c|32)<123?c^32:c))
