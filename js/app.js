(()=>{'use strict';
const {classes:CL,objets:OB,sorts:SO}=window.DONNEES,EQ=window.EQUIPES,IC=window.ICONES;
const BUDGET=6000,BASE=600,MAX=6;
const TYPE={1:'Arme',2:'Familier',3:'Cape',4:'Coiffe',5:'Dofus'};
const ORDRE=Object.keys(CL),TEINTE=Object.fromEntries(ORDRE.map((c,i)=>[c,Math.round(i*360/ORDRE.length)]));
const oById=new Map(OB.map(o=>[o.id,o])),sById=new Map(SO.map(s=>[s.id,s]));
const $=(q,r=document)=>r.querySelector(q);
const h=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nu=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe');
const nb=n=>Math.round(n*100)/100+'',K=n=>n.toLocaleString('fr-FR')+' K',fr=n=>nb(n).replace('.',',');

/* ---------- bonus ---------- */
const RES=['rf','rt','re','ra'],DMG=['df','dt','de','da'],EL=['feu','terre','eau','air'];
const moy=(b,ks)=>ks.reduce((s,k)=>s+(b[k]||0),0)/4,maxi=(b,ks)=>Math.max(...ks.map(k=>b[k]||0));
const STATS={pa:['PA',b=>b.pa],pm:['PM',b=>b.pm],po:['PO',b=>b.po],pv:['PV',b=>b.pv],res:['Résistance',b=>maxi(b,RES),b=>moy(b,RES)],dmg:['Dégâts',b=>maxi(b,DMG),b=>moy(b,DMG)],cc:['Critique',b=>b.cc],renvoi:['Renvoi',b=>b.renvoi],esquive:['Esquive',b=>b.esquive],blocage:['Blocage',b=>b.blocage],ini:['Initiative',b=>b.ini],soin:['Soin',b=>b.soin]};
const PCT=new Set(['res','dmg','cc','renvoi','esquive','blocage','soin']);
function texteBonus(b){const r=[],sg=v=>(v>0?'+':'−')+Math.abs(v);
 if(b.pa)r.push(sg(b.pa)+' PA');if(b.pm)r.push(sg(b.pm)+' PM');if(b.po)r.push(sg(b.po)+' PO');if(b.pv)r.push(sg(b.pv)+' PV');
 for(const[ks,l]of[[RES,'résistance'],[DMG,'dégâts']]){const v=ks.map(k=>b[k]||0),m=Math.min(...v);if(m)r.push(sg(m)+' % '+l);
  const par={};v.forEach((x,i)=>{if(x>m)(par[x-m]||=[]).push(EL[i])});for(const x in par)r.push(`${sg(+x)} % ${l} ${par[x].join(' et ')}`)}
 for(const[k,l]of[['cc','critique'],['renvoi','renvoi de dégâts'],['esquive','esquive'],['blocage','blocage'],['soin','soins'],['rzone','résistance aux zones']])if(b[k])r.push(sg(b[k])+' % '+l);
 if(b.ini)r.push(sg(b.ini)+' initiative');return r.join(', ')}
const texteObjet=o=>[o.a&&`${o.a}, ${o.pa} PA, ${o.po[1]>1?`PO ${o.po[0]}-${o.po[1]}`:'au contact'}`,texteBonus(o.b)].filter(Boolean).join(' · ');

/* ---------- état ---------- */
const vide=()=>({nom:'Nouvelle équipe',p:[]});
let E=vide(),sel=0,onglet='sorts',choix=false;
const vue={o:{tri:'v',type:0,q:''},s:{tri:'dpa',cls:'',tag:'',q:''}};
const cout=p=>BASE+p.s.reduce((a,i)=>a+sById.get(i).k,0)+p.o.reduce((a,i)=>a+oById.get(i).k,0);
const total=e=>e.p.reduce((a,p)=>a+cout(p),0);
function bilan(p){const c=CL[p.c],b={pa:6,pm:3,po:0,pv:c.pv,ini:c.ini,blocage:c.bl,esquive:100};for(const i of p.o)for(const[k,v]of Object.entries(oById.get(i).b))b[k]=(b[k]||0)+v;return b}
const coder=e=>[encodeURIComponent(e.nom),...e.p.map(p=>[p.c,p.s.join('.'),p.o.join('.'),encodeURIComponent(p.n||''),...(allure(p)=='m1'?[]:[p.v])].join(':'))].join(';');
function decoder(t){const[n,...ps]=t.split(';'),e={nom:decodeURIComponent(n).slice(0,60)||'Équipe',p:[]};
 for(const x of ps.slice(0,MAX)){const[c,s='',o='',nm='',v='']=x.split(':');if(!Object.hasOwn(CL,c)||e.p.filter(p=>p.c==c).length>1)continue;
  const p={c,s:[],o:[],n:decodeURIComponent(nm).slice(0,30)};if(/^[mf][12]$/.test(v))p.v=v;for(const i of s.split('.').map(Number))if(sById.get(i)?.c==c&&!p.s.includes(i))p.s.push(i);
  for(const i of o.split('.').map(Number)){const y=oById.get(i);if(y&&!p.o.some(j=>oById.get(j).s==y.s))p.o.push(i)}e.p.push(p)}return e}
const lire=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const ecrire=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const garder=()=>ecrire('kametrie.courante',coder(E));
let tt;const dire=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)};

/* ---------- fichiers .atd du jeu ---------- */
const RACE=['','Feca','Osa','Enu','Sram','Xel','Eca','Eni','Iop','Cra','Sadi','Sacri','Panda','Roub'];
function lireAtd(buf,nom){const d=new DataView(buf),e={nom,p:[]};let o=2;const n=d.getUint16(0);
 for(let k=0;k<n;k++){const l=d.getUint16(o);let q=o+2;o+=2+l;const c=RACE[d.getUint8(q+3)],nl=d.getUint8(q+4),nm=new TextDecoder().decode(new Uint8Array(buf,q+5,nl));q+=5+nl;
  const ap=[...new Uint8Array(buf,q,5)];q+=5;const s=[],ob=[];let z=d.getUint16(q);q+=2;for(let i=0;i<z;i+=4)s.push(d.getInt32(q+i));q+=z;z=d.getUint16(q);q+=2;for(let i=0;i<z;i+=6)ob.push(d.getInt32(q+i+2));
  if(!c)throw Error('classe inconnue');e.p.push({c,n:nm,ap,s:s.filter(i=>sById.get(i)?.c==c),o:ob.filter(i=>oById.has(i))})}return e}
function ecrireAtd(e){const out=[],u16=(a,v)=>a.push(v>>8&255,v&255),i32=(a,v)=>a.push(v>>>24&255,v>>16&255,v>>8&255,v&255);u16(out,e.p.length);
 e.p.forEach((p,i)=>{const r=[1];u16(r,cout(p));r.push(RACE.indexOf(p.c));let nm=[...new TextEncoder().encode(p.n||CL[p.c].n+(i+1))];if(nm.length>255)nm=nm.slice(0,255);r.push(nm.length,...nm,...(p.ap||[0,255,1,8,25]));
  u16(r,p.s.length*4);p.s.forEach(x=>i32(r,x));u16(r,p.o.length*6);p.o.forEach(x=>{u16(r,oById.get(x).s-1);i32(r,x)});u16(out,r.length);out.push(...r)});return new Uint8Array(out)}

/* ---------- morceaux d'écran ---------- */
const jeton=c=>IC.classe(c,TEINTE[c]);
// Allure : "m1", "f2"… = sexe et tenue. Sans image, l'emblème de classe prend la place.
const allure=p=>/^[mf][12]$/.test(p.v||'')?p.v:'m1';
const corps=(c,v='m1')=>`<span class="corps" style="--h:${TEINTE[c]}"><img src="images/grands/${nu(CL[c].n)}-${v[0]}-tenue${v[1]}.webp" alt="" onerror="this.parentNode.classList.add('sans')">${jeton(c)}</span>`;
const F=(attr,val,act,txt)=>`<button class="f" data-${attr}="${val}" aria-pressed="${act}">${txt}</button>`;
const jauge=e=>`<div class="jauge" aria-hidden="true">${e.p.map(p=>`<i style="--h:${TEINTE[p.c]};width:${cout(p)/Math.max(BUDGET,total(e))*100}%"></i>`).join('')}</div>`;
const badge=o=>o.v?`<span class="val ${o.v>=1?'bon':o.v<.8?'trop':''}" title="Prix juste estimé : ${o.juste} K">valeur ${fr(o.v)}</span>`:'';
function statsPerso(p){const b=bilan(p),r=moy(b,RES),d=moy(b,DMG);return `<div class="stats"><span><b>${b.pv}</b> PV</span><span><b>${b.pa}</b> PA</span><span><b>${b.pm}</b> PM</span>${b.po?`<span><b>+${b.po}</b> PO</span>`:''}<span><b>${b.ini}</b> ini.</span>${r?`<span><b>${fr(r)} %</b> rés. moy.</span>`:''}${d?`<span><b>+${fr(d)} %</b> dég. moy.</span>`:''}${b.renvoi?`<span><b>${b.renvoi} %</b> renvoi</span>`:''}${b.cc?`<span><b>+${b.cc} %</b> crit.</span>`:''}</div>`}
function listeObjets(ajout){const v=vue.o,st=STATS[v.tri],val=o=>st?st[1](o.b)||0:0,moyen=o=>st?.[2]?st[2](o.b):0;
 let l=OB.filter(o=>(!v.type||o.s==v.type)&&(!v.q||nu(o.n).includes(nu(v.q)))&&(!st||(v.tri=='ini'?val(o)!=0:val(o)>0)));
 l.sort(st?(a,b)=>val(b)-val(a)||moyen(b)-moyen(a)||a.k-b.k:v.tri=='k'?(a,b)=>a.k-b.k||(b.v||0)-(a.v||0):(a,b)=>(b.v||0)-(a.v||0)||a.k-b.k);
 const p=ajout&&E.p[sel],reste=BUDGET-total(E);
 return `<div class="filtres"><div class="groupe" role="group" aria-label="Trier par"><span>Trier par</span>${F('trio','v',v.tri=='v','Rentabilité')}${F('trio','k',v.tri=='k','Prix')}${Object.entries(STATS).map(([k,s])=>F('trio',k,v.tri==k,s[0])).join('')}</div>
 <div class="groupe" role="group" aria-label="Type"><span>Type</span>${F('type',0,!v.type,'Tous')}${Object.entries(TYPE).map(([k,t])=>F('type',k,v.type==k,t)).join('')}</div>
 <input class="cherche" data-q="o" type="search" placeholder="Chercher un objet" aria-label="Chercher un objet" value="${h(v.q)}"></div>
 <div>${l.map(o=>{const mis=p&&p.o.includes(o.id),anc=p&&p.o.find(i=>oById.get(i).s==o.s),diff=o.k-(anc&&!mis?oById.get(anc).k:0);
  const x=st?Math.abs(val(o)):0,info=st?`${fr(o.k/x)} K par ${PCT.has(v.tri)?'%':v.tri=='ini'?'point':st[0]}`:TYPE[o.s];
  return `<div class="rang">${IC.objet(o)}<div><span class="t">${h(o.n)}</span> ${badge(o)}<div class="e">${st?TYPE[o.s]+' · ':''}${texteObjet(o)}</div></div><div class="k"><b>${K(o.k)}</b><small>${info}</small></div>${p?`<button class="btn petit ajout" data-obj="${o.id}" ${mis?'aria-pressed="true"':''}>${mis?'Retirer':anc?'Remplacer':'Équiper'}${!mis&&diff>reste?' <span class="trop">(hors budget)</span>':''}</button>`:''}</div>`}).join('')||'<p class="vide">Aucun objet ne correspond. Change le type ou efface la recherche.</p>'}</div>`}
const TRIS={dpa:['Dégâts / PA',s=>s.d?s.d/Math.max(1,s.pa):0,x=>fr(x)+' dég./PA'],dk:['Dégâts / prix',s=>s.d?s.d/s.k*100:0,x=>fr(x)+' dég./100 K'],d:['Dégâts',s=>s.d||0,x=>fr(x)+' dégâts'],h:['Soin',s=>s.h||0,x=>fr(x)+' PV'],rpa:['Retrait PA',s=>s.rpa||0,x=>'−'+x+' PA'],rpm:['Retrait PM',s=>s.rpm||0,x=>x>=3?'immobilise':'−'+x+' PM'],po:['Portée',s=>s.po[1]>1&&s.po[1]<30?s.po[1]:0,x=>x+' cases'],pa:['Coût en PA',s=>-s.pa],k:['Prix',s=>-s.k]};
const TAGS=['zone','placement','buff','debuff','protection','invocation','poison','invisible','piège'],NT={buff:'Bonus',debuff:'Malus',invisible:'Invisibilité'};
function listeSorts(ajout){const v=vue.s,t=TRIS[v.tri],p=ajout&&E.p[sel],cls=p?p.c:v.cls,reste=BUDGET-total(E),neg=v.tri=='pa'||v.tri=='k';
 let l=SO.filter(s=>(!cls||s.c==cls)&&(p||!v.tag||s.g?.includes(v.tag))&&(!v.q||nu(s.n+' '+s.t).includes(nu(v.q))));if(!p&&!neg)l=l.filter(s=>t[1](s)>0);
 l.sort((a,b)=>t[1](b)-t[1](a)||a.k-b.k);
 return `<div class="filtres"><div class="groupe" role="group" aria-label="Trier par"><span>Trier par</span>${Object.entries(TRIS).map(([k,x])=>F('tris',k,v.tri==k,x[0])).join('')}</div>
 ${p?'':`<div class="groupe" role="group" aria-label="Classe"><span>Classe</span>${F('cls','',!v.cls,'Toutes')}${ORDRE.map(c=>F('cls',c,v.cls==c,CL[c].n)).join('')}</div><div class="groupe" role="group" aria-label="Effet"><span>Effet</span>${F('tag','',!v.tag,'Tous')}${TAGS.map(g=>F('tag',g,v.tag==g,NT[g]||g[0].toUpperCase()+g.slice(1))).join('')}</div><input class="cherche" data-q="s" type="search" placeholder="Chercher un sort" aria-label="Chercher un sort" value="${h(v.q)}">`}</div>
 <div>${l.map(s=>{const mis=p&&p.s.includes(s.id),x=t[1](s);return `<div class="rang">${IC.sort(s)}<div><span class="t">${h(s.n)}</span> ${p?'':`<span class="doux">${CL[s.c].n}</span>`}<div class="e">${h(s.t)}</div><div class="e">${s.pa} PA · ${s.po[1]==0?'sur soi':s.po[1]>30?'toute la carte':s.po[0]==s.po[1]?'PO '+s.po[0]:`PO ${s.po[0]}-${s.po[1]}`}${s.li?' en ligne':''}${s.cd=='0'?'':s.cd=='1 fois'?' · 1 fois par combat':` · relance ${s.cd} tour${s.cd>1?'s':''}`}</div></div><div class="k"><b>${K(s.k)}</b><small>${!neg&&x>0?t[2](x):''}</small></div>${p?`<button class="btn petit ajout" data-sort="${s.id}">${mis?'Retirer':'Ajouter'}${!mis&&s.k>reste?' <span class="trop">(hors budget)</span>':''}</button>`:''}</div>`}).join('')||'<p class="vide">Aucun sort ne correspond. Enlève un filtre pour en voir plus.</p>'}</div>`}
function conseils(p){const reste=BUDGET-total(E),r=[];for(const i of p.o){const o=oById.get(i);if(o.v&&o.v<.8){const m=OB.filter(x=>x.s==o.s&&x.k<=o.k&&x.v>o.v+.2).sort((a,b)=>b.v-a.v)[0];if(m)r.push(`<p>${h(o.n)} est cher pour son bonus général. Regarde ${h(m.n)} (${K(m.k)}), sauf si ce perso ne joue qu'un élément.</p>`)}}
 const pris=new Set(p.o.map(i=>oById.get(i).s)),best=OB.filter(o=>o.v>=1&&o.k<=reste&&o.s!=1&&!pris.has(o.s)).sort((a,b)=>b.v-a.v).slice(0,3);
 if(best.length)r.push(`<p>Bons achats possibles avec les ${K(reste)} restants : ${best.map(o=>`${h(o.n)} (${K(o.k)})`).join(', ')}.</p>`);
 if(!p.s.some(i=>sById.get(i).d||sById.get(i).g?.includes('invocation'))&&!p.o.some(i=>oById.get(i).d))r.push('<p>Ce perso n\'a aucun moyen de faire des dégâts.</p>');return r.length?`<div class="conseil">${r.join('')}</div>`:''}
const grille=()=>`<div class="classes">${ORDRE.map(c=>`<button data-classe="${c}" ${E.p.filter(p=>p.c==c).length>1?'disabled title="Deux par classe au maximum"':''}>${corps(c)}<span>${CL[c].n}<small>${CL[c].pv} PV</small></span></button>`).join('')}</div>`;
function pageBuilder(){const t=total(E),r=BUDGET-t,p=E.p[sel],ch=choix||!p;const S=E.p.map(bilan),so=k=>S.reduce((a,b)=>a+b[k],0);
 return `<div class="barre"><input class="nom" id="nom" maxlength="60" aria-label="Nom de l'équipe" value="${h(E.nom)}"><button class="btn" data-a="neuve">Nouvelle</button><button class="btn" data-a="importer">Importer un .atd</button><button class="btn" data-a="exporter" ${E.p.length?'':'disabled'}>Exporter pour le jeu</button><button class="btn" data-a="lien" ${E.p.length?'':'disabled'}>Copier le lien</button><button class="btn" data-a="texte" ${E.p.length?'':'disabled'}>Copier en texte</button><button class="btn fort" data-a="sauver" ${E.p.length?'':'disabled'}>Enregistrer</button></div>
 <section class="compte" aria-label="Budget"><div class="lig"><span class="gros ${r<0?'trop':''}">${K(t)} <small>sur ${K(BUDGET)}</small></span><span class="${r<0?'trop':'bon'}">${r<0?K(-r)+' de trop':K(r)+' restants'}</span><span class="stats"><span><b>${so('pv')}</b> PV</span><span><b>${so('pa')}</b> PA</span><span><b>${so('pm')}</b> PM</span></span></div>${jauge(E)}</section>
 ${scene(ch)}
 ${ch?`<section class="panneau"><div class="barre"><div style="flex:1"><h2>Choisis une classe</h2><p class="intro">600 K par combattant, deux par classe au maximum.</p></div>${E.p.length?'<button class="btn" data-a="annuler">Annuler</button>':''}</div>${grille()}</section>`:`<div class="atelier">${fiche(p)}<section class="panneau"><div class="onglets"><button data-ong="sorts" aria-pressed="${onglet=='sorts'}">Sorts (${p.s.length})</button><button data-ong="objets" aria-pressed="${onglet=='objets'}">Objets (${p.o.length} sur 5)</button></div>${onglet=='sorts'?listeSorts(1):listeObjets(1)}</section></div>`}`}
const scene=ch=>`<section class="scene" aria-label="Équipe">${[...Array(MAX)].map((_,i)=>{const q=E.p[i];return q?`<button class="place ${i==sel&&!ch?'actif':''}" data-sel="${i}" aria-pressed="${i==sel&&!ch}" style="--h:${TEINTE[q.c]}">${corps(q.c,allure(q))}${plaque(q,i)}</button>`:`<button class="place libre" data-a="ajouter" aria-label="Ajouter un combattant, place ${i+1}"><span class="socle">+</span><strong>Libre</strong><small>dès ${K(BASE)}</small></button>`}).join('')}</section>`;
// Rang de jeu : la plus haute initiative commence.
const rang=i=>1+E.p.filter((q,j)=>{const a=bilan(q).ini,b=bilan(E.p[i]).ini;return a>b||a==b&&j<i}).length;
const plaque=(q,i)=>{const b=bilan(q),n=rang(i);return `<span class="plaque"><strong>${h(q.n||CL[q.c].n)}</strong><span class="prix">${K(cout(q))}</span><span class="mesures"><span><b>${b.pv}</b> PV</span><span><b>${b.pa}</b> PA</span><span><b>${b.pm}</b> PM</span></span><span class="ordre" title="Initiative ${b.ini}">Joue ${n==1?'en 1er':'en '+n+'e'} · ${b.ini} ini.</span><span class="sac">${q.s.map(x=>IC.sort(sById.get(x))).join('')||'<em>Aucun sort</em>'}</span><span class="sac stuff">${q.o.map(x=>IC.objet(oById.get(x))).join('')||'<em>Aucun objet</em>'}</span></span>`};
const fiche=p=>`<section class="panneau fiche"><div class="heros">${corps(p.c,allure(p))}<div class="cote"><h2>${h(p.n||CL[p.c].n)}</h2><p class="doux">${p.n?CL[p.c].n+' · ':''}${K(cout(p))}</p>${statsPerso(p)}</div></div>
 <div class="barre"><button class="btn petit" data-allure="s">${allure(p)[0]=='m'?'Version femme':'Version homme'}</button><button class="btn petit" data-allure="t">Autre tenue</button><button class="btn petit" data-dup="${sel}" ${E.p.length>=MAX||E.p.filter(x=>x.c==p.c).length>1?'disabled':''}>Copier</button><button class="btn petit" data-sup="${sel}">Retirer</button></div>
 <div><h3>Sorts</h3><div class="puces">${p.s.map(x=>`<button class="puce sort" data-ps="${sel}.${x}" title="Retirer ce sort">${IC.sort(sById.get(x))}${h(sById.get(x).n)}</button>`).join('')||'<span class="doux">Aucun sort choisi</span>'}</div></div>
 <div><h3>Objets</h3><div class="cases">${Object.entries(TYPE).map(([k,t])=>{const o=p.o.map(x=>oById.get(x)).find(x=>x.s==k);return o?`<button class="case" data-po="${sel}.${o.id}" title="Retirer cet objet">${IC.objet(o)}<span>${h(o.n)}<small>${texteObjet(o)}</small></span></button>`:`<button class="case libre" data-vide="${k}"><span>${t}<small>Choisir</small></span></button>`}).join('')}</div></div>${conseils(p)}</section>`;
const membres=e=>`<div class="membres">${e.p.map(p=>`<div class="membre"><div class="tete">${corps(p.c,allure(p))}<strong>${CL[p.c].n}<br><small class="doux">${K(cout(p))}</small></strong></div>${statsPerso(p)}<div class="puces">${p.s.map(i=>`<span class="puce sort fixe">${IC.sort(sById.get(i))}${h(sById.get(i).n)}</span>`).join('')}${p.o.map(i=>`<span class="puce fixe">${IC.objet(oById.get(i))}${h(oById.get(i).n)}</span>`).join('')}</div></div>`).join('')}</div>`;
function pageEquipes(){const m=lire('kametrie.equipes',[]);return `<div><h1>Équipes optimisées</h1><p class="intro">Trois façons de dépenser 6 000 K. Le score vient d'un simulateur simplifié contre 42 équipes de joueurs : il sert à comparer les équipes entre elles. Il n'a deviné que 5 vrais combats sur 10, donc ne le lis pas comme un taux de victoire.</p></div>
 ${EQ.map((q,i)=>{const e=decoder(q.code);return `<article class="equipe"><div class="barre"><div style="flex:1 1 300px"><h2>${h(q.nom)}</h2><p class="intro">${h(q.idee)}</p></div><span class="doux">${K(total(e))} · score ${q.score} %</span><button class="btn" data-exp="${i}">Exporter</button><button class="btn fort" data-ouvre="${i}">Ouvrir dans le builder</button></div>${jauge(e)}${membres(e)}<ul>${q.notes.map(n=>`<li>${h(n)}</li>`).join('')}</ul></article>`}).join('')}
 <div><h1>Mes équipes</h1><p class="intro">Gardées dans ce navigateur seulement.</p></div>${m.map((c,i)=>{const e=decoder(c);return `<article class="equipe"><div class="barre"><h2 style="flex:1">${h(e.nom)}</h2><span class="doux">${K(total(e))}</span><button class="btn" data-expm="${i}">Exporter</button><button class="btn fort" data-mienne="${i}">Ouvrir</button><button class="btn" data-oublie="${i}">Supprimer</button></div>${membres(e)}</article>`}).join('')||'<p class="vide">Aucune équipe enregistrée. Compose-en une dans le builder, puis clique sur Enregistrer.</p>'}`}
/* ---------- classement ---------- */
const CS=window.CLASSEMENT,vc={ong:'o',type:0,cls:''};
const VUES={o:['Objets','Force gagnée (survie et dégâts) pour 100 K, sur un combattant de 68 PV.'],d:['Sorts de dégâts','Gain par tour sur les mains nues, pour 100 K. Les armes suivent la même règle.'],e:['Sorts à effet','Soins, retraits, invocations, protections. L\'effet est converti en PV avec des hypothèses : le chiffre est l\'impact estimé par tour, et le tri tient compte du prix et des PA.'],eq:['Équipes',`Pistes à tester, jamais jouées. Leur score ne désigne le camp en tête que dans ${CS.validation[0]} vrais combats sur ${CS.validation[1]}, à peine mieux que le hasard.`]};
const f1=x=>fr(Math.round(x*10)/10);
const ligne=(i,ico,nom,sous,txt,val,info)=>`<div class="rang"><span class="medaille"><b>${i+1}</b>${ico}</span><div><span class="t">${h(nom)}</span> <span class="doux">${sous}</span><div class="e">${txt}</div></div><div class="k"><b>${val}</b><small>${info}</small></div></div>`;
const texteSort=s=>`${h(s.t)} · ${s.pa} PA${s.id==131?' · exige Picole, valeur comptée sur 250 K':''}`,fois=(n,t)=>n?`joué par ${n} sur ${t}`:'jamais vu joué';
function pageClassement(){const v=vc.ong,classes=()=>`<div class="filtres"><div class="groupe" role="group" aria-label="Classe"><span>Classe</span>${F('cc','',!vc.cls,'Toutes')}${ORDRE.map(c=>F('cc',c,vc.cls==c,CL[c].n)).join('')}</div></div>`;let r;
 if(v=='o')r=`<div class="filtres"><div class="groupe" role="group" aria-label="Type"><span>Type</span>${F('ct',0,!vc.type,'Tous')}${Object.entries(TYPE).filter(([k])=>k!=1).map(([k,t])=>F('ct',k,vc.type==k,t)).join('')}</div></div><div>${CS.o.map(x=>[oById.get(x[0]),...x]).filter(([o])=>!vc.type||o.s==vc.type).map(([o,,val,sol,n],i)=>ligne(i,IC.objet(o),o.n,TYPE[o.s],`${texteObjet(o)}<br>top 10 dans ${sol} % des essais · ${n?`porté ${n} fois`:'jamais vu porté'}`,fr(val),K(o.k))).join('')}</div>`;
 else if(v=='d')r=classes()+`<div>${CS.d.map(x=>[x[1]?oById.get(x[0]):sById.get(x[0]),...x]).filter(([s,,arme])=>!vc.cls||(!arme&&s.c==vc.cls)).map(([s,,arme,val,imp,n,t],i)=>ligne(i,arme?IC.objet(s):IC.sort(s),s.n,arme?'Arme':CL[s.c].n,`${arme?texteObjet(s):texteSort(s)}<br>impact ${f1(imp)} par tour · ${fois(n,t)}`,f1(val),K(s.k))).join('')}</div>`;
 else if(v=='e')r=classes()+`<div>${CS.e.map(x=>[sById.get(x[0]),...x]).filter(([s])=>!vc.cls||s.c==vc.cls).map(([s,,imp,n,t,base],i)=>ligne(i,IC.sort(s),s.n,CL[s.c].n,`${texteSort(s)}<br>compté : ${h(base)} · ${fois(n,t)}`,'≈ '+f1(imp),K(s.k)+' · PV/tour')).join('')}</div>`;
 else r=CS.eq.map((c,i)=>{const e=decoder(c);return `<article class="equipe"><div class="barre"><h2 style="flex:1 1 200px">${h(e.nom)}</h2><span class="doux">${K(total(e))}</span><button class="btn fort" data-cq="${i}">Ouvrir dans le builder</button></div>${jauge(e)}${membres(e)}</article>`}).join('');
 return `<div><h1>Classement valeur / prix</h1><p class="intro">Calculé sur les chiffres du jeu et ${CS.combats} combats réels du 23 au 26 décembre 2026. La page Objets compare le prix payé au prix habituel d'un bonus ; ici, on mesure ce que l'achat apporte en combat.</p></div><section class="panneau"><div class="onglets">${Object.entries(VUES).map(([k,x])=>`<button data-cl="${k}" aria-pressed="${v==k}">${x[0]}</button>`).join('')}</div><p class="intro">${VUES[v][1]}</p>${r}</section>`}
const PAGES={builder:pageBuilder,classement:pageClassement,equipes:pageEquipes,objets:()=>`<div><h1>Objets</h1><p class="intro">Clique sur PA, PM ou une autre stat pour ne voir que les objets qui en donnent, du plus fort au moins cher. La valeur compare le prix payé au prix juste : au-dessus de 1, tu fais une affaire. Un bonus sur un seul élément y vaut moins, même s'il peut suffire à un perso mono-élément.</p></div><section class="panneau">${listeObjets()}</section>`,sorts:()=>`<div><h1>Sorts</h1><p class="intro">Dégâts moyens sur une seule cible, hors critique et bonus. Couper est compté sur une cible à 70 PV (25 % des PV) et Pulsar avec 3 PA et 3 PM restants.</p></div><section class="panneau">${listeSorts()}</section>`};

/* ---------- navigation ---------- */
let page='builder';
function dessiner(){const a=document.activeElement,q=a?.dataset?.q,pos=q&&a.selectionStart;$('#page').innerHTML=PAGES[page]();document.querySelectorAll('nav a').forEach(l=>l.hash=='#'+page?l.setAttribute('aria-current','page'):l.removeAttribute('aria-current'));if(q){const n=$(`[data-q="${q}"]`);if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch{}}}}
function route(){const x=location.hash.slice(1);if(x.startsWith('e=')){try{E=decoder(x.slice(2));sel=0;choix=false;garder()}catch{dire('Ce lien est abîmé')}history.replaceState(null,'','#builder');page='builder'}else page=Object.hasOwn(PAGES,x)?x:'builder';dessiner();scrollTo(0,0)}
const ouvrir=e=>{E=e;sel=0;choix=false;garder();if(location.hash=='#builder')route();else location.hash='builder'};
const maj=()=>{garder();dessiner()};
const bascule=(l,i)=>{const k=l.indexOf(i);k<0?l.push(i):l.splice(k,1)};
function telecharger(e){const u=URL.createObjectURL(new Blob([ecrireAtd(e)])),l=document.createElement('a');l.href=u;l.download=e.nom.replace(/[\\/:*?"<>|]/g,'_')+'.atd';document.body.append(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),1000);dire(total(e)>BUDGET?'Exportée, mais elle dépasse 6 000 K':'Fichier .atd prêt : mets-le dans saves/Teams')}
const enTexte=e=>[`${e.nom} (${K(total(e))})`,...e.p.map(p=>`- ${CL[p.c].n}, ${K(cout(p))} : ${p.s.map(i=>sById.get(i).n).join(', ')||'aucun sort'} | ${p.o.map(i=>oById.get(i).n).join(', ')||'aucun objet'}`)].join('\n');
async function copier(t,m){try{await navigator.clipboard.writeText(t);dire(m)}catch{prompt('Copie ce texte :',t)}}
const ACT={neuve(){if(E.p.length&&!confirm("Vider l'équipe en cours ? Enregistre-la d'abord si tu veux la garder."))return;E=vide();sel=0;choix=false;maj()},importer(){$('#fichier').click()},ajouter(){choix=true;dessiner()},annuler(){choix=false;dessiner()},
 exporter(){telecharger(E)},texte(){copier(enTexte(E),'Équipe copiée en texte')},
 lien(){copier(location.href.split('#')[0]+'#e='+coder(E),'Lien copié')},
 sauver(){const m=lire('kametrie.equipes',[]),i=m.findIndex(c=>decoder(c).nom==E.nom);i<0?m.unshift(coder(E)):m[i]=coder(E);dire(ecrire('kametrie.equipes',m)?i<0?'Équipe enregistrée':'Équipe mise à jour':'Le navigateur refuse l\'enregistrement')}};
document.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;const d=b.dataset,p=E.p[sel];
 if(d.a)return ACT[d.a]();if(d.classe){E.p.push({c:d.classe,s:[],o:[]});sel=E.p.length-1;choix=false;onglet='sorts';return maj()}
 if(d.sel){sel=+d.sel;choix=false;return dessiner()}if(d.allure){const v=allure(p);p.v=d.allure=='s'?(v[0]=='m'?'f':'m')+v[1]:v[0]+(v[1]=='1'?'2':'1');return maj()}if(d.vide){onglet='objets';vue.o.type=+d.vide;return dessiner()}if(d.dup){const q=E.p[+d.dup];E.p.splice(+d.dup+1,0,{c:q.c,v:q.v,s:[...q.s],o:[...q.o]});sel=+d.dup+1;return maj()}
 if(d.sup){E.p.splice(+d.sup,1);if(sel>=E.p.length||sel>+d.sup)sel=Math.max(0,sel-1);return maj()}
 if(d.ps){const[i,x]=d.ps.split('.').map(Number);bascule(E.p[i].s,x);return maj()}if(d.po){const[i,x]=d.po.split('.').map(Number);bascule(E.p[i].o,x);return maj()}
 if(d.sort){bascule(p.s,+d.sort);return maj()}if(d.obj){const i=+d.obj,o=oById.get(i);if(p.o.includes(i))bascule(p.o,i);else{p.o=p.o.filter(j=>oById.get(j).s!=o.s);p.o.push(i)}return maj()}
 if(d.ong){onglet=d.ong;return dessiner()}if('cl'in d)vc.ong=d.cl;else if('ct'in d)vc.type=+d.ct;else if('cc'in d)vc.cls=d.cc;else if('cq'in d)return ouvrir(decoder(CS.eq[+d.cq]));else if('trio'in d)vue.o.tri=d.trio;else if('type'in d)vue.o.type=+d.type;else if('tris'in d)vue.s.tri=d.tris;else if('cls'in d)vue.s.cls=d.cls;else if('tag'in d){vue.s.tag=d.tag;if(d.tag&&!['pa','k'].includes(vue.s.tri))vue.s.tri='k'}
 else if(d.exp)return telecharger(decoder(EQ[+d.exp].code));else if(d.expm)return telecharger(decoder(lire('kametrie.equipes',[])[+d.expm]));
 else if(d.ouvre)return ouvrir(decoder(EQ[+d.ouvre].code));else if(d.mienne)return ouvrir(decoder(lire('kametrie.equipes',[])[+d.mienne]));
 else if(d.oublie){const m=lire('kametrie.equipes',[]);if(!confirm(`Supprimer « ${decoder(m[+d.oublie]).nom} » ?`))return;m.splice(+d.oublie,1);ecrire('kametrie.equipes',m)}else return;dessiner()});
document.addEventListener('input',ev=>{const t=ev.target;if(t.id=='nom'){E.nom=t.value||'Équipe';garder()}else if(t.dataset.q){vue[t.dataset.q].q=t.value;dessiner()}});
$('#fichier').addEventListener('change',async ev=>{const f=ev.target.files[0];ev.target.value='';if(!f)return;try{const e=lireAtd(await f.arrayBuffer(),f.name.replace(/\.atd$/i,''));ouvrir(e);dire('Équipe importée')}catch{dire('Fichier illisible : choisis un .atd du dossier saves/Teams')}});
addEventListener('hashchange',route);
const c0=lire('kametrie.courante','');if(c0)try{E=decoder(c0)}catch{}
window.KAMETRIE={enTexte,lireAtd,ecrireAtd,decoder,coder,total};
route()})();
