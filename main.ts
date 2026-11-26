import{mkdirSync,writeFileSync}from"node:fs";
const o=process.env.MAKEFUN_OUTPUT_DIR||"/output";
mkdirSync(o,{recursive:true});
writeFileSync(o+"/entry.txt","One star: gorgeous from Earth, but no air, no signal, and it keeps changing shape like it cannot commit.\n");
