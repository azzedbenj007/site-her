// Assistant du site. Sans adresse « data-api », tout se passe dans le navigateur : rien n'est envoyé.
// Ne jamais mettre de clé d'API ici : ce fichier est public.
(()=>{
const b=document.querySelector('.aide'),d=document.getElementById('assistant');if(!b||!d||!d.showModal)return;
const ar=document.documentElement.lang==='ar',f=d.querySelector('form'),z=d.querySelector('input'),fil=d.querySelector('.fil'),api=d.dataset.api;
const T=ar?{rien:'لم أجد الجواب في الموقع. اتصلوا بالاستقبال أو اطلعوا على الأسئلة الشائعة.',faq:'أسئلة شائعة',tel:'اتصال',voir:'هذا ما وجدته في الموقع:',sante:'لا يمكنني تقييم حالة صحية. إذا كانت حالة طفلكم تقلقكم، اتصلوا بالرقم 141 أو توجهوا إلى المستعجلات.',app:'الاتصال بالرقم 141',sig:'علامات الخطر',att:'جارٍ البحث…',plus:'عرض الصفحة',ia:'جواب من إعداد الذكاء الاصطناعي، قد يتضمن أخطاء.'}
:{rien:'Je n’ai pas trouvé la réponse sur ce site. Appelez le standard ou consultez les questions fréquentes.',faq:'Questions fréquentes',tel:'Contact',voir:'Voici ce que j’ai trouvé sur le site :',sante:'Je ne peux pas évaluer un problème de santé. Si l’état de votre enfant vous inquiète, appelez le 141 ou allez aux urgences.',app:'Appeler le 141',sig:'Signes d’alerte',att:'Recherche…',plus:'Voir la page',ia:'Réponse rédigée par une IA, elle peut contenir des erreurs.'};
const norme=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/œ/g,'oe');
const vides=new Set('les des une est que qui quoi quel quelle quels quelles pour avec dans sur mon mes son ses votre vos notre comment faire peut puis faut avoir etre sont pas plus par aux vous nous enfant hopital اين كيف ماذا هل ما هي هو من في على الى عن مع طفل طفلي مستشفي يمكن'.split(' '));
const mots=s=>norme(s).split(/[^a-z0-9\u0621-\u064a]+/).map(m=>m.replace(/^(وال|بال|لل|ال)(?=.{3})/,'').replace(/^(.{4,}?)(s|x)$/,'$1')).filter(m=>m.length>2&&!vides.has(m));
const sante=/convuls|respir|etouff|inconscien|evanoui|saign|sang\b.*(tousse|vomi|selle)|aval[eé]|poison|intoxi|empoison|brul|fievre|temperature|vomi|diarrh|deshydrat|scorpion|serpent|morsure|piqure|\bbleu|douleur|\bmal (a|au|aux|de)\b|souffre|malade|tousse|\btoux|bouton|fracture|tomb[eé]|chute|reveill|\bdose|paracetamol|doliprane|ibuprofene|medicament.*(donner|combien)|(donner|combien).*medicament|تشنج|تنفس|يتنفس|يختنق|اختناق|فاقد الوعي|غيبوب|نزيف|ينزف|ابتلع|بلع|تسمم|حرق|حروق|حمي|حراره|سخانه|سخون|يتقي|تقيا|قيء|اسهال|جفاف|عقرب|افعي|الم\b|وجع|يوجع|مريض|سعال|يسعل|كسر|سقط|طاح|جرعه|دوليبران|باراسيتامول/;
let base;const charge=()=>base??=fetch(d.dataset.base).then(r=>{if(!r.ok)throw 0;return r.json()}).catch(()=>{base=undefined;return[]});
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
const lien=(t,h)=>{const a=el('a','',t);a.href=h;a.onclick=()=>{if(!h.startsWith('tel:'))d.close()};return a};
const msg=(c,...n)=>{const e=el('div','msg '+c);e.append(...n);fil.append(e);e.scrollIntoView({block:'nearest'});return e};
const cherche=async q=>{const m=[...new Set(mots(q).filter(k=>!/^(trouve|trouver|situe)$/.test(k)))];if(/^ou\b|\bou (est|se)\b|(^| )(اين|فين)( |$)/.test(norme(q)))m.push(ar?'عنوان':'adresse');if(!m.length)return[];return(await charge()).map(o=>{const t=mots(o.t),x=mots(o.x);const pres=(l,k)=>l.some(w=>w===k||(k.length>3&&w.startsWith(k))||(w.length>4&&k.startsWith(w)));
  let s=0,n=0;for(const k of m){const v=pres(t,k)?3:pres(x,k)?1:0;s+=v;n+=v>0}return{...o,s:s*n/m.length}}).filter(o=>o.s>=1).sort((a,c)=>c.s-a.s).slice(0,3)};
const local=async q=>{const r=await cherche(q);if(!r.length)return msg('rep',el('p','',T.rien),lien(T.faq,'faq.html'),lien(T.tel,'contact.html'));
  const [p,...s]=r,x=el('div');x.append(el('strong','',p.t),el('p','',p.x),lien(T.plus,p.u));for(const o of s)x.append(lien(o.t,o.u));msg('rep',el('p','',T.voir),x)};
let occupe=false;
async function demande(q){q=q.trim().slice(0,300);if(!q||occupe)return;occupe=true;z.value='';msg('moi',el('p','',q));
  try{if(sante.test(norme(q))){const a=lien(T.app,'tel:141');a.className='btn r';msg('rep alerte',el('p','',T.sante),a,lien(T.sig,'urgences.html'));return}
    if(!api)return await local(q);
    const w=msg('rep',el('p','',T.att));
    try{const r=await fetch(api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:q,langue:ar?'ar':'fr'}),signal:AbortSignal.timeout(25000)});const j=r.ok&&await r.json();
      if(!j||typeof j.reponse!=='string'||!j.reponse.trim())throw 0;w.replaceChildren(el('p','',j.reponse.slice(0,1500)),el('small','',T.ia))}
    catch{w.remove();await local(q)}
  }finally{occupe=false}}
b.hidden=false;b.onclick=()=>{d.showModal();charge();z.focus()};
d.querySelector('.ferme').onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()};
f.onsubmit=e=>{e.preventDefault();demande(z.value)};
for(const p of d.querySelectorAll('.idees button'))p.onclick=()=>demande(p.textContent);
})();
