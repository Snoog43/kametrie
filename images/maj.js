// À lancer après avoir ajouté ou retiré des images : node images/maj.js
const fs=require('fs'),path=require('path');global.window={};
require('../js/donnees.js');const D=window.DONNEES;
const slug=s=>s.toLowerCase().replace(/œ/g,'oe').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const noms={classes:Object.values(D.classes).map(c=>c.n),sorts:D.sorts.map(s=>s.n),objets:D.objets.map(o=>o.n)},liste={};
let md='# Noms des images\n\nFormats acceptés : png, webp, jpg. Exemple : `images/sorts/pression.png`.\n';
for(const k in noms){const ok=new Map(noms[k].map(n=>[slug(n),n]));if(ok.size!=noms[k].length)throw Error('noms en double dans '+k);liste[k]={};
 for(const f of fs.readdirSync(path.join(__dirname,k)).sort()){const m=f.match(/^(.+)\.(png|webp|jpe?g)$/i);if(!m){if(f!='.gitkeep')console.log('Ignoré, format non accepté :',k+'/'+f);continue}
  if(ok.has(m[1]))liste[k][m[1]]=f;else console.log('Ignoré, nom inconnu :',k+'/'+f)}
 console.log(`${k} : ${Object.keys(liste[k]).length} sur ${ok.size}`);
 md+=`\n## ${k}\n\n| Nom | Fichier |\n|---|---|\n`+[...ok].map(([s,n])=>`| ${n} | \`${s}.png\` |`).join('\n')+'\n'}
fs.writeFileSync(path.join(__dirname,'liste.js'),'// Généré par images/maj.js\nwindow.IMAGES='+JSON.stringify(liste)+';\n');
fs.writeFileSync(path.join(__dirname,'NOMS.md'),md);
