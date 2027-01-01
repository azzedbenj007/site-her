// Document de connaissances de l'assistant : assets/assistant.json. Lancé à la fin de build.mjs, à partir des mêmes textes que les pages.
// n8n copie ce contenu dans un Google Doc privé. Les gestes et les signes d'alerte n'y sont pas : l'assistant donne seulement leur lien.
import {writeFileSync,readFileSync} from 'node:fs';import {createHash} from 'node:crypto';
import {cle} from './cle.mjs';import {demarches,modeles,liens} from './demarches.mjs';import {gestes} from './gestes.mjs';import {lieux} from './plan.mjs';
const R=new URL('../',import.meta.url),U='https://azzedbenj007.github.io/site-her/';
const D=JSON.parse(readFileSync(new URL('donnees.json',import.meta.url),'utf8')),{infos,services,questions}=D;
const AC=['À confirmer par l’hôpital','في انتظار تأكيد المستشفى'],ATT='Affiché sur le site, pas encore validé par l’hôpital';
const F=[];
// Une fiche : blocs = [[titre fr, titre ar] ou null, [[fr, ar], …], numéroté]
const fiche=(partie,id,titre,page,blocs,etat=ATT)=>F.push({id,partie,titre,lien:[U+page,U+'ar/'+page],blocs:blocs.filter(b=>b[1].length),etat});
// Textes écrits dans les pages : lus dans les pages construites, pour n'avoir qu'une seule version.
const lire=p=>['','ar/'].map(l=>readFileSync(new URL(l+p+'.html',R),'utf8').split('<main')[1].split('</main>')[0]);
const net=s=>s.replace(/<br>/g,' ').replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<[^>]+>/g,' ').replace(/&#(\d+);/g,(_,c)=>String.fromCharCode(c)).replace(/&amp;/g,'&').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').replace(/ ([.,،])/g,'$1').trim();
function bloc(page,titre){const [fr,ar]=lire(page).map(h=>h.split(/<h2[^>]*>/).slice(1).map(b=>{const [t,c='']=b.split('</h2>');
  const corps=c.split('</section>')[0];return {t:net(t),l:[...corps.matchAll(/<(li|p|tr)[^>]*>([\s\S]*?)<\/\1>/g)].map(m=>m[1]==='tr'?net(m[2].replace('</th>',' : ')):net(m[2])).filter(Boolean)};}));
  const i=fr.findIndex(b=>b.t===titre);if(i<0||!ar[i]||fr[i].l.length!==ar[i].l.length||!fr[i].l.length)throw new Error(`assistant : section « ${titre} » introuvable dans ${page}.html`);
  return [[fr[i].t,ar[i].t],fr[i].l.map((x,k)=>[x,ar[i].l[k]])];}
const info=k=>infos[k]?[infos[k][0]+(infos[k][2]?'':' ('+AC[0]+')'),infos[k][1]+(infos[k][2]?'':' ('+AC[1]+')')]:AC;
const P={num:'Numéros et contact',urg:'Urgence',venir:'Venir à l’hôpital',serv:'Services',dem:'Démarches',q:'Questions fréquentes',dr:'Droits et réclamations',doc:'Modèles à imprimer'};
const tel=info('telephone'),adr=info('adresse');
fiche(P.num,'numeros',['Numéros à appeler','الأرقام الهاتفية'],'contact.html',[[null,[
 ['141 : SAMU, urgence médicale','141: المساعدة الطبية المستعجلة'],['15 : Protection civile, accident ou incendie','15: الوقاية المدنية، حادث أو حريق'],['0801 000 180 : Centre antipoison, 24 h/24','0801 000 180: مركز محاربة التسمم، 24/24'],
 [`${tel[0]} : standard de l’hôpital`,`${tel[1]}: الاستقبال الهاتفي للمستشفى`]]]]);
fiche(P.num,'adresse',['Adresse et horaires','العنوان والأوقات'],'contact.html',[[null,[[`Adresse : ${adr[0]}`,`العنوان: ${adr[1]}`],
 ...[['horaires_rendez_vous','Bureau des rendez-vous','مكتب المواعيد'],['horaires_admissions','Bureau des admissions','مكتب القبول'],['horaires_visites','Heures de visite','أوقات الزيارة']].map(([k,f,a])=>[`${f} : ${info(k)[0]}`,`${a}: ${info(k)[1]}`])]]]);
fiche(P.urg,'danger',['L’enfant est en danger ou son état inquiète','الطفل في خطر أو حالته مقلقة'],'urgences.html',[[null,[['L’assistant ne donne pas de conseil médical. Appelez le 141 ou venez directement aux urgences. Les signes d’alerte sont sur la page Urgences.','لا يقدم المساعد نصائح طبية. اتصلوا بالرقم 141 أو توجهوا مباشرة إلى المستعجلات. علامات الخطر موجودة في صفحة المستعجلات.']]]]);
fiche(P.urg,'loin',['Vous êtes loin et c’est grave','أنتم بعيدون والحالة خطيرة'],'urgences.html',[[null,bloc('urgences','Vous êtes loin et c’est grave ?')[1]]]);
fiche(P.urg,'arrivee',['À l’arrivée aux urgences','عند الوصول إلى المستعجلات'],'urgences.html',[[null,bloc('urgences','À l’arrivée')[1].slice(0,1)]]);
fiche(P.urg,'gestes',['Premiers gestes : pages à ouvrir','الإسعافات الأولية: صفحات للفتح'],'urgences.html#gestes',[[['L’assistant donne seulement le lien','يعطي المساعد الرابط فقط'],gestes.map(g=>[`${g.n[0]} : ${U}urgences.html#${g.id}`,`${g.n[1]}: ${U}ar/urgences.html#${g.id}`])]]);
fiche(P.venir,'ville',['Venir d’une autre ville','القدوم من مدينة أخرى'],'venir.html',[[null,bloc('venir','Vous venez d’une autre ville')[1]]]);
fiche(P.venir,'sur-place',['Où se présenter','أين تتوجهون'],'venir.html',[[null,bloc('venir','Une fois sur place')[1]]]);
fiche(P.venir,'plan',['Trouver un lieu dans l’hôpital','إيجاد مكان داخل المستشفى'],'venir.html#plan',[[null,lieux.map(o=>[`${o.nom[0]} : ${o.d[0]}${o.ac?` (${AC[0]})`:''}`,`${o.nom[1]}: ${o.d[1]}${o.ac?` (${AC[1]})`:''}`])]]);
fiche(P.venir,'acces',['Fauteuil ou brancard','كرسي متحرك أو نقالة'],'venir.html',[[null,bloc('venir','Accès facilité')[1]]]);
// Services dont la place est connue sur le plan : numéro du lieu.
const OU={urgences:'1','hemato-oncologie':'8',prelevements:'7',radiologie:'5'};
for(const s of services)fiche(P.serv,'service-'+s.id,s.n,'services.html#'+s.id,[[['Où c’est','المكان'],OU[s.id]?[lieux.find(o=>o.n===OU[s.id]).d]:[]],[['Rôle','الدور'],[s.r]],[['Comment y accéder','كيفية الولوج'],[s.a]],[['À apporter','ما يجب إحضاره'],[s.d]],[['Horaires','الأوقات'],[s.h&&s.h[0]?s.h:AC]]],s.confirme?ATT:'À confirmer par l’hôpital');
for(const d of demarches)fiche(P.dem,'demarche-'+d.id,d.n,'demarches.html#'+d.id,[[['Étapes','الخطوات'],d.e,!d.puces],...d.s,[['À apporter','ما يجب إحضاره'],d.p],
 [['Modèles à imprimer','نماذج للطباعة'],d.m.map(k=>modeles[k].map(x=>`${x} : ${U}documents/${k}.pdf`))],[['Liens officiels','روابط رسمية'],d.l.map(k=>[0,1].map(i=>`${liens[k][i]} : ${liens[k][2]}`))],
 [['À confirmer par l’hôpital','في انتظار تأكيد المستشفى'],d.c]],d.val?`Validé le ${d.val.date} (${d.val.service})`:ATT);
questions.forEach((q,i)=>fiche(P.q,'question-'+(i+1),q.q,'faq.html#'+cle(q.q[0]),[[null,[q.r]]]));
fiche(P.dr,'droits',['Droits et devoirs','الحقوق والواجبات'],'droits.html',[bloc('droits','Vous pouvez demander'),bloc('droits','Nous vous demandons')]);
fiche(P.dr,'reclamation',['Déposer une réclamation','تقديم شكاية'],'contact.html#reclamation',[[null,[...bloc('contact','Déposer une réclamation')[1].filter((_,i)=>i!==1),liens.chikaya.slice(0,2).map(x=>`${x} : ${liens.chikaya[2]}`)]]]);
fiche(P.doc,'modeles',['Modèles à imprimer','نماذج للطباعة'],'demarches.html#documents',[[['Modèles d’aide, pas des formulaires officiels','نماذج للمساعدة وليست مطبوعات رسمية'],[...Object.entries(modeles).map(([k,v])=>v.map(x=>`${x} : ${U}documents/${k}.pdf`)),['Plan de l’hôpital','تصميم المستشفى'].map(x=>`${x} : ${U}documents/plan-patient.pdf`)]]]);
// Version mise en page pour le Google Doc.
const e=s=>s.replace(/[&<>]/g,c=>`&#${c.charCodeAt()};`),// Les numéros sont isolés (\u2066…\u2069), sinon leurs groupes s'inversent dans un texte arabe.
url=s=>e(s).replace(/\b0\d{1,3}(?: \d{2,3})+\b/g,n=>`\u2066${n}\u2069`).replace(/https:\/\/[^\s<]+/g,u=>`<a href="${u}">${u}</a>`);
const corps=(f,i)=>f.blocs.map(([t,l,n])=>(t?`<p${i?' dir="rtl"':''}><b>${e(t[i])}</b></p>`:'')+(l.length>1?`<${n?'ol':'ul'}${i?' dir="rtl"':''}>${l.map(x=>`<li${i?' dir="rtl"':''}>${url(x[i])}</li>`).join('')}</${n?'ol':'ul'}>`:`<p${i?' dir="rtl"':''}>${url(l[0][i])}</p>`)).join('');
let partie='';
const html=`<html><head><meta charset="utf-8"></head><body><h1>Assistant HER : base de connaissances</h1><p>Document créé automatiquement à partir du site. Ne le modifiez pas ici : vos changements seraient effacés. Modifiez Pages CMS ou le Sheet du contenu.</p><p>${F.length} fiches, en français et en arabe. Aucune information confidentielle.</p>${F.map(f=>{const h=f.partie!==partie?`<h1>${e(partie=f.partie)}</h1>`:'';
 return h+`<h2>${e(f.titre[0])}</h2><p><b>Lien :</b> ${url(f.lien[0])}</p><p><b>État :</b> ${e(f.etat)}</p>${corps(f,0)}<h3 dir="rtl">${e(f.titre[1])}</h3><p dir="rtl">${url(f.lien[1])}</p>${corps(f,1)}`;}).join('')}</body></html>`;
// Dernier contrôle : ni adresse e-mail, ni fiche non publiée, ni numéro inconnu.
const brut=JSON.stringify(F);if(/@[a-z]|undefined|\[object/.test(brut)||F.some(f=>!f.titre[0]||!f.titre[1]))throw new Error('assistant : contenu inattendu');
for(const n of net(html).replace(/https:\S+/g,'').match(/\b0[\d ]{8,13}\d\b/g)||[])if(!['0801000180',tel[0].replace(/\D/g,'')].includes(n.replace(/ /g,'')))throw new Error('assistant : numéro inconnu '+n);
writeFileSync(new URL('assets/assistant.json',R),JSON.stringify({version:createHash('sha256').update(html).digest('hex').slice(0,12),nombre:F.length,fiches:F,html}));
console.log(`assistant : ${F.length} fiches, ${html.length} caractères`);
