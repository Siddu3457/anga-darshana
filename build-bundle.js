const fs=require('fs');const d={};
for(const k of ['asanas','mudras','surya','sources','roadmap'])d[k]=JSON.parse(fs.readFileSync(__dirname+'/data/'+k+'.json','utf8'));
fs.writeFileSync(__dirname+'/data/bundle.js','window.IKS_DATA='+JSON.stringify(d)+';');console.log('bundle written');
