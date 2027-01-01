// Lit et contrôle les textes de contenu/ (modifiés dans Pages CMS). Une seule erreur arrête la construction : la version en ligne ne change pas.
import {readdirSync,readFileSync} from 'node:fs';
const C=new URL('../contenu/',import.meta.url),erreurs=[];
const groupesG=['danger','accident','maladie'];
const NG=[['Danger immédiat','خطر فوري'],['Accidents','الحوادث'],['Maladie','المرض']];
const GD={urgence:['Urgence','حالة مستعجلة'],examens:['Consultation et examens','الاستشارة والفحوص'],hospitalisation:['Hospitalisation','الاستشفاء'],sortie:['Sortie et retour à la maison','الخروج والعودة إلى البيت'],assurance:['Assurance et frais','التأمين والمصاريف'],papiers:['Papiers et réclamations','الوثائق والشكايات']};
const TEL=['0801000180','0537676464'];
const txt=v=>String(v??'').replace(/\r/g,'').trim();
const nombres=s=>(s.replace(/[\u2066-\u2069]/g,'').replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/(\d)[ \u00a0](?=\d)/g,'$1').match(/\d+(?:[.,-]\d+)*/g)||[]).map(n=>n.replace(',','.')).sort();
// L'arabe écrit souvent 1 et 2 en lettres (سنة، شهرين) : on ne les compare pas.
const compares=l=>l.filter(n=>n!=='1'&&n!=='2');
// Un texte français et arabe, contrôlé. Renvoie [français, arabe].
function T(o,ou){const fr=txt(o?.fr),ar=txt(o?.ar),e=m=>erreurs.push(`${ou} : ${m}`);
  if(!fr)e('texte français manquant');if(!ar)e('texte arabe manquant');if(!fr||!ar)return [fr,ar];
  if(!/[a-zà-ÿ]/i.test(fr)||/[\u0600-\u06ff]/.test(fr))e('le champ français doit contenir du français');
  if(!/[\u0600-\u06ff]/.test(ar))e('le champ arabe ne contient pas d’arabe');
  if(/[<>]/.test(fr+ar))e('les signes < et > sont interdits');
  if(fr.length>600||ar.length>600)e('texte trop long (600 caractères au plus)');
  const a=compares(nombres(fr)),b=compares(nombres(ar));if(a.join()!==b.join())e(`les nombres ne sont pas les mêmes en français (${a.join(' ; ')||'aucun'}) et en arabe (${b.join(' ; ')||'aucun'})`);
  const p=nombres(fr).filter(n=>n==='1'||n==='2'),q=nombres(ar).filter(n=>n==='1'||n==='2');if(p.some(n=>!q.includes(n))&&q.some(n=>!p.includes(n)))e('les nombres ne sont pas les mêmes en français et en arabe');
  for(const n of a){if(/^\d{8,}$/.test(n)&&!TEL.includes(n))e(`numéro de téléphone inconnu : ${n}`);}
  // après « appelez le », « au », « numéro » : seuls les numéros d'urgence connus sont permis
  for(const m of fr.matchAll(/(?:appel\w*|prévenez|contactez|composez|numéro)[^.!?\d]{0,45}?(\d[\d ]*\d)(?!\s*(?:fois|minutes?|min|heures?|h|jours?|ans|mois|°|%))/gi)){const n=m[1].replace(/ /g,'');if(!['141','15',...TEL].includes(n))e(`numéro d’appel inattendu : ${m[1]}`);}
  return [fr,ar];}
const L=(a,ou,min=0)=>{const l=Array.isArray(a)?a.filter(o=>txt(o?.fr)||txt(o?.ar)):[];if(l.length<min)erreurs.push(`${ou} : au moins ${min} ligne(s) attendue(s)`);return l.map((o,i)=>T(o,`${ou} ${i+1}`));};
const lire=d=>readdirSync(new URL(d+'/',C)).filter(f=>f.endsWith('.json')).map(f=>{const id=f.slice(0,-5),ou=`${d}/${f}`;if(!/^[a-z0-9-]{1,120}$/.test(id))erreurs.push(`${ou} : nom de fichier incorrect`);
  try{return {id,ou,o:JSON.parse(readFileSync(new URL(ou,C),'utf8'))};}catch(e){erreurs.push(`${ou} : fichier illisible`);return null;}}).filter(Boolean);
const choix=(v,l,ou)=>{if(!l.includes(v))erreurs.push(`${ou} : choix « ${v??''} » inconnu`);return v;};
const rang=(a,b)=>(a.ordre-b.ordre)||a.id.localeCompare(b.id);
const ordre=o=>Number.isFinite(+o.ordre)&&o.ordre!==''&&o.ordre!==null?+o.ordre:999;
function valide(v,ou){const o=v||{};if((o.statut||'a-valider')!=='valide')return null;
  if(!txt(o.service)||!/^\d{4}-\d\d-\d\d/.test(txt(o.date)))erreurs.push(`${ou} : « Validé » demande le service et la date`);return {service:txt(o.service),date:txt(o.date).slice(0,10)};}
// — Signes d'alerte —
const SG=lire('signes').map(({id,ou,o})=>({id,ordre:ordre(o),h:T({fr:o.titre,ar:o.titre_ar},ou+' : titre'),s:(Array.isArray(o.signes)?o.signes:[]).map((s,i)=>{const r=`${ou}, signe ${i+1}${s?.repere?` (${s.repere})`:''}`;choix(s?.conduite,['141','urg'],r+', conduite');
  if(s?.statut==='valide'&&!/^\d{4}-\d\d-\d\d/.test(txt(s.date)))erreurs.push(`${r} : « Validé » demande la date`);return [...T(s,r),s?.conduite,txt(s?.source)||'?',txt(s?.specialite),s?.statut==='valide'];})})).sort(rang);
export const signes=SG.map(g=>[g.h,g.s]);
// — Premiers gestes —
export const groupesGestes=NG;
export const gestes=lire('gestes').filter(({o})=>o.publie!==false).map(({id,ou,o})=>({id,ordre:ordre(o),g:groupesG.indexOf(choix(o.groupe,groupesG,ou+', groupe')),v:o.bouton?1:0,n:T({fr:o.titre,ar:o.titre_ar},ou+' : titre'),i:T(o.a_savoir,ou+', à savoir'),e:L(o.etapes,ou+', étape',2),non:L(o.ne_pas_faire,ou+', à ne pas faire',1),apres:T(o.ensuite,ou+', ensuite'),s:txt(o.source)||'?',sp:txt(o.specialite),val:valide(o.validation,ou)})).sort((a,b)=>a.g-b.g||rang(a,b));
// — Démarches —
export const toutes=lire('demarches').map(({id,ou,o})=>({id,ordre:ordre(o),gr:choix(o.groupe,Object.keys(GD),ou+', groupe'),cat:choix(o.icone,['urg','med','chir','exam'],ou+', icône'),num:txt(o.repere),n:T({fr:o.titre,ar:o.titre_ar},ou+' : titre'),e:L(o.etapes,ou+', étape',1),p:L(o.apporter,ou+', à apporter'),
  s:(Array.isArray(o.rubriques)?o.rubriques:[]).map((r,i)=>[T({fr:r?.titre,ar:r?.titre_ar},`${ou}, rubrique ${i+1}`),L(r?.points,`${ou}, rubrique ${i+1}, point`,1)]),m:o.modeles||[],l:o.liens||[],c:L(o.a_confirmer,ou+', à confirmer'),...(o.numeroter===false?{puces:1}:{}),...(o.publie===false?{prive:1}:{}),source:txt(o.source),rel:txt(o.relecteurs),val:valide(o.validation,ou)})).sort(rang);
export const demarches=toutes.filter(d=>!d.prive);
export const groupes=Object.entries(GD).map(([k,n])=>[n,demarches.filter(d=>d.gr===k).map(d=>d.id)]).filter(g=>g[1].length);
export function controler({modeles,liens}){
  for(const d of toutes){for(const m of d.m)if(!modeles[m])erreurs.push(`demarches/${d.id}.json : modèle « ${m} » inconnu`);for(const k of d.l)if(!liens[k])erreurs.push(`demarches/${d.id}.json : lien « ${k} » inconnu`);}
  const nb=signes.reduce((a,g)=>a+g[1].length,0);
  if(nb<20)erreurs.push(`il ne reste que ${nb} signes d’alerte (20 au moins)`);if(gestes.length<10)erreurs.push(`il ne reste que ${gestes.length} gestes publiés (10 au moins)`);if(demarches.length<10)erreurs.push(`il ne reste que ${demarches.length} démarches publiées (10 au moins)`);
  for(const id of ['arret','etouffement-bebe','etouffement-enfant'])if(!gestes.some(g=>g.id===id))erreurs.push(`le geste « ${id} » ne peut pas être retiré`);
  if(!demarches.some(d=>d.id==='urgence'))erreurs.push('la démarche « urgence » ne peut pas être retirée');
  return erreurs;}
