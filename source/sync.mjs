// Lit le Google Sheet, contrôle chaque ligne et écrit donnees.json. Ne lit que les lignes « Publié » ou « À confirmer ».
import {readFileSync,writeFileSync} from 'node:fs';import {pathToFileURL} from 'node:url';
import {cats,sujets} from './contenu.mjs';
const F=JSON.parse(readFileSync(new URL('feuille.json',import.meta.url)));
const sortie=new URL('donnees.json',import.meta.url);
const avis=m=>console.log('::warning::'+m.replace(/[\r\n%]/g,' '));

export function csv(s){const R=[[]];let c='',q=false;for(let i=0;i<s.length;i++){const k=s[i];
  if(q){if(k==='"'){if(s[i+1]==='"'){c+='"';i++}else q=false}else c+=k}
  else if(k==='"')q=true;else if(k===','){R.at(-1).push(c);c=''}else if(k==='\n'){R.at(-1).push(c);c='';R.push([])}else if(k!=='\r')c+=k}
  R.at(-1).push(c);return R}
export function lignes(texte,colonnes,onglet){const [t,...r]=csv(texte.replace(/^\ufeff/,''));const e=t.map(v=>v.trim());
  for(const c of colonnes)if(!e.includes(c))throw Error(`Onglet ${onglet} : colonne « ${c} » introuvable`);
  return r.map((l,i)=>({...Object.fromEntries(e.map((k,j)=>[k,(l[j]??'').trim()])),_n:i+2})).filter(l=>/^(publié|publie|à confirmer|a confirmer)$/i.test(l.Statut))}
const inv=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[v[0].toLowerCase(),k]));
export function dateIso(v){let m;const s=(m=v.match(/^(\d{4})-(\d\d?)-(\d\d?)$/))?[m[1],m[2],m[3]]:(m=v.match(/^(\d\d?)\/(\d\d?)\/(\d{4})$/))?[m[3],m[2],m[1]]:null;if(!s)return null;
  const d=s.map((x,i)=>i?x.padStart(2,'0'):x).join('-');const o=new Date(d+'T12:00Z');return !isNaN(o)&&o.toISOString().startsWith(d)?d:null}
// Refuse tout point situé hors de Rabat : une erreur de saisie enverrait les familles ailleurs.
export function gps(v){const m=String(v).match(/^(\d{2}\.\d{4,})\s*,\s*(-\d\.\d{4,})$/);return m&&m[1]>33.95&&m[1]<34.05&&m[2]<-6.78&&m[2]>-6.92?[m[1],m[2]]:null}
export function convertir(T){
  const deux=(l,k)=>l[k+' FR']&&l[k+' AR']?[l[k+' FR'],l[k+' AR']]:null;
  const garde=(o,l,oblig)=>{const m=oblig.filter(k=>!o[k]);if(m.length){avis(`${o._o} ligne ${l._n} ignorée : ${m.join(', ')} manquant ou incorrect`);return false}delete o._o;return true};
  const infos={};
  for(const l of lignes(T.Infos,['Clé','Texte FR','Texte AR','Statut'],'Infos')){const v=deux(l,'Texte');
    if(!v||(l['Clé']==='gps_urgences'&&!gps(v[0]))||(l['Clé']==='telephone'&&!/^(\+212|0)[\d ]{9,14}$/.test(v[0])))avis(`Infos ligne ${l._n} ignorée`);else infos[l['Clé']]=[...v,/^publi/i.test(l.Statut)]}
  const C=inv(cats),Q=inv(sujets),vus=new Set();
  const services=lignes(T.Services,['Identifiant','Catégorie','Nom FR','Nom AR','Rôle FR','Rôle AR','Accès FR','Accès AR','À apporter FR','À apporter AR','Horaires FR','Horaires AR','Statut'],'Services').map(l=>[l,{_o:'Services',id:/^[a-z0-9-]+$/.test(l.Identifiant)&&!vus.has(l.Identifiant)&&(vus.add(l.Identifiant),l.Identifiant),cat:C[l['Catégorie'].toLowerCase()],confirme:/^publi/i.test(l.Statut),n:deux(l,'Nom'),r:deux(l,'Rôle'),a:deux(l,'Accès'),d:deux(l,'À apporter'),h:deux(l,'Horaires')}]).filter(([l,o])=>garde(o,l,['id','cat','n','r','a','d'])).map(x=>x[1]);
  const questions=lignes(T.Questions,['Sujet','Question FR','Question AR','Réponse FR','Réponse AR','Statut'],'Questions').map(l=>[l,{_o:'Questions',sujet:Q[l.Sujet.toLowerCase()],q:deux(l,'Question'),r:deux(l,'Réponse')}]).filter(([l,o])=>garde(o,l,['sujet','q','r'])).map(x=>x[1]);
  const actualites=lignes(T['Actualités'],['Date','Titre FR','Titre AR','Texte FR','Texte AR','Source','Lien','Statut'],'Actualités').map(l=>[l,{_o:'Actualités',date:dateIso(l.Date),t:deux(l,'Titre'),x:deux(l,'Texte'),source:l.Source,lien:/^https:\/\/[^\s"<>]+$/.test(l.Lien)?l.Lien:''}]).filter(([l,o])=>garde(o,l,['date','t','x'])).map(x=>x[1]).sort((a,b)=>b.date.localeCompare(a.date));
  // Les lignes « signe_… » servent au traducteur : elles ne sont jamais publiées depuis la feuille (validation médicale d'abord).
  const amazighe={};
  for(const l of lignes(T.Amazighe,['Clé','Texte amazighe (tifinagh)','Statut'],'Amazighe')){const v=l['Texte amazighe (tifinagh)'];
    if(!/^(nom|appeler|itineraire|loin|adresse|telephone|signes|gestes|papiers|venir)$/.test(l['Clé']))continue;
    if(!/^[\u2d30-\u2d7f\d\s.,:;!?'’()-]+$/.test(v)||!/[\u2d30-\u2d7f]/.test(v)||(/^(appeler|loin)$/.test(l['Clé'])&&!v.includes('141')))avis(`Amazighe ligne ${l._n} ignorée : texte en tifinagh attendu`);else amazighe[l['Clé']]=[v,/^publi/i.test(l.Statut)]}
  if(!services.length)throw Error('Aucun service publié : la feuille semble vide');
  return {infos,services,questions,actualites,amazighe}}
async function principal(){
  let publie=null;try{const r=await fetch(F.site+'donnees.json',{cache:'no-store'});if(r.ok)publie=await r.json()}catch{}
  const sans=o=>JSON.stringify({...o,maj:0},(k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort()):v);
  try{const T={};
    for(const [o,g] of Object.entries(F.onglets)){const r=await fetch(`https://docs.google.com/spreadsheets/d/${F.id}/export?format=csv&gid=${g}`);
      if(!r.ok||!/text\/csv/.test(r.headers.get('content-type')||''))throw Error(`onglet ${o} illisible (${r.status}). Le partage « Tous les utilisateurs disposant du lien : Lecteur » est-il actif ?`);T[o]=await r.text()}
    const n=convertir(T);const ref=publie||JSON.parse(readFileSync(sortie));
    n.maj=sans(n)===sans(ref)?ref.maj:new Date().toISOString().slice(0,10);
    writeFileSync(sortie,JSON.stringify(n,null,1)+'\n');console.log(`Feuille lue : ${n.services.length} services, ${n.questions.length} questions, ${n.actualites.length} actualités`)
  }catch(e){avis('Google Sheet non utilisé, dernière version conservée : '+e.message);if(publie)writeFileSync(sortie,JSON.stringify(publie,null,1)+'\n')}}
if(import.meta.url===pathToFileURL(process.argv[1]).href)await principal();
