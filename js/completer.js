// Complète une équipe : choisit des kits (sorts + objets) mesurés en simulation, sans dépasser 6 000 K ni deux combattants par classe.
// Un kit : [sorts, objets, points, dégâts par tour, prix, rôles]. Les points tiennent déjà compte du prix.
(function(g){
const STYLES={equilibre:'Équilibré',degats:'Dégâts',soin:'Soin',controle:'Contrôle',protection:'Protection',invocation:'Invocations',poison:'Poison'};
const R={soin:1,controle:2,protection:4,invocation:8,poison:16},VOULU=[0,.9,.6,.15,0,0,0],BUDGET=6000;
const pair=(P,a,b)=>P[a<b?a+b:b+a]||0;
// base : [{c,s,o,k}] ; un combattant sans sort est seulement une classe, son kit est à choisir.
function completer(K,base,style,taille,nb=5,large){
 const fixes=base.filter(p=>p.s.length),vides=base.filter(p=>!p.s.length),bit=R[style]||0,L=[];
 for(const c in K.kits)K.kits[c].forEach((k,i)=>L.push({c,i,k,p:k[2]+(style=='degats'?(k[3]-K.moy)*.07:0)}));
 L.sort((a,b)=>b.p-a.p);const haut={};for(const c in K.kits)haut[c]=Math.max(...K.kits[c].map(k=>k[2])); // un combattant choisi par le joueur reçoit un des bons kits de sa classe
 const note=(eq,c,x)=>{let v=x.p;if(bit&&x.k[5]&bit)v+=VOULU[1+eq.r]||0;for(const q of eq.cl)v+=pair(K.paires,c,q);return v};
 const role=x=>bit&&x.k[5]&bit?1:0,r0=fixes.filter(p=>bit&&K.roles(p.s)&bit).length;
 let F=[{ch:[],cl:fixes.map(p=>p.c),prix:fixes.reduce((a,p)=>a+p.k,0),v:0,r:r0}],fin=[];
 if(F[0].prix>BUDGET)return[];
 const max=taille||6;
 for(let e=0;F.length&&base.length-vides.length+e<max;e++){const S=[],vu=new Set();
  for(const q of F)for(const x of L){const imp=vides[e];if(imp&&(x.c!=imp.c||!large&&x.k[2]<haut[imp.c]-.12&&!(bit&&x.k[5]&bit)))continue;
   // les classes imposées restantes gardent leur place et leur budget
   if(!imp&&q.cl.filter(c=>c==x.c).length>1)continue;const apres=vides.slice(e+1);if(q.prix+x.k[4]+Math.max(apres.length,(taille||0)-fixes.length-e-1)*750>BUDGET)continue;
   if(q.ch.some(y=>y.c==x.c&&y.i==x.i)&&x.k[5]&~16&&x.c!='Iop'&&x.c!='Cra')continue;
   const ch=[...q.ch,x],cle=ch.map(y=>y.c+y.i).sort().join();if(vu.has(cle))continue;vu.add(cle);S.push({ch,cl:[...q.cl,x.c],prix:q.prix+x.k[4],v:q.v+note(q,x.c,x),r:q.r+role(x)})}
  // on compare à dépense égale : un kama gardé vaut son prix moyen
  S.sort((a,b)=>b.v-a.v);const par={};F=S.filter(s=>{const t=s.prix/300|0;return(par[t]=(par[t]||0)+1)<=40});
  const n=fixes.length+e+1;if(e+1>=vides.length&&(taille?n==taille:n>=4))fin.push(...F.map(s=>({...s,n:s.v-(BUDGET-s.prix)*K.kama-(bit&&!s.r?3:0)})))}
 // rien ne rentre avec les meilleurs kits des classes choisies : on accepte aussi leurs kits moins chers
 if(!fin.length)return large?[]:completer(K,base,style,taille,nb,1);
 if(bit&&fin.some(s=>s.r))fin=fin.filter(s=>s.r);
 fin.sort((a,b)=>b.n-a.n);const out=[];
 for(const s of fin){if(out.every(o=>s.ch.filter(x=>!o.ch.includes(x)).length>=Math.min(2,s.ch.length)))out.push(s);if(out.length>=nb)break}
 return out.map(s=>({prix:s.prix,note:s.n,sans:!!bit&&!s.r,p:remettre(base,s.ch.map(x=>({c:x.c,s:[...x.k[0]],o:[...x.k[1]]})),vides.length)}));
}
// les combattants de départ gardent leur place
function remettre(base,ch,nv){const v=ch.slice(0,nv);return[...base.map(p=>p.s.length?{...p,s:[...p.s],o:[...p.o]}:{...p,...v.shift()}),...ch.slice(nv)]}
g.COMPLETER={STYLES,R,completer}})(typeof window=='undefined'?globalThis:window);
