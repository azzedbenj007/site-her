document.documentElement.classList.remove('sansjs');
const m=document.querySelector('.menu'),n=document.querySelector('nav');
m.onclick=()=>m.setAttribute('aria-expanded',n.classList.toggle('ouv'));
for(const g of document.querySelectorAll('.filtres')){g.hidden=false;g.onclick=e=>{const b=e.target.closest('button');if(!b)return;
  for(const x of g.children)x.setAttribute('aria-pressed',x===b);
  for(const d of document.querySelectorAll('[data-cat]'))d.hidden=b.value!=='tout'&&d.dataset.cat!==b.value;}}
const ouvre=()=>{const d=location.hash&&document.getElementById(decodeURIComponent(location.hash.slice(1)));if(d&&d.tagName==='DETAILS'){d.hidden=false;d.open=true;d.scrollIntoView();}};
addEventListener('hashchange',ouvre);ouvre();
// Mesure d'audience anonyme : ni cookie, ni identifiant, ni adresse IP. Rien n'est envoyé si le navigateur demande de ne pas être suivi.
// Pour ne pas compter votre propre appareil : ouvrir une fois la page avec ?stats=non (?stats=oui pour revenir).
(()=>{const u=document.querySelector('meta[name=stats]')?.content,lg=document.documentElement.lang==='ar'?'ar':'fr';
const r=new URLSearchParams(location.search).get('stats');
try{if(r==='non')localStorage.setItem('stats','non');if(r==='oui')localStorage.removeItem('stats');if(localStorage.getItem('stats')==='non')return}catch{}
if(!u||location.hostname!=='azzedbenj007.github.io'||navigator.webdriver&&r!=='test'||navigator.globalPrivacyControl||navigator.doNotTrack==='1')return;
const page=(location.pathname.split('/').pop()||'index.html').replace('.html','')||'index',vu=new Set(),q=[];
const note=(t,c)=>{const k=t+'|'+c;if(c&&!vu.has(k)&&vu.size<60){vu.add(k);q.push([t,c])}};
note('page',page);note('langue',lg);
let nouvelle=true;try{nouvelle=!sessionStorage.getItem('visite');sessionStorage.setItem('visite','1')}catch{}
if(nouvelle){note('visite','visite');const w=innerWidth;note('appareil',w<700?'telephone':w<1100?'tablette':'ordinateur');
 let o='direct';try{const h=new URL(document.referrer).hostname;o=/google\./.test(h)?'google':/facebook|fb\./.test(h)?'facebook':/instagram/.test(h)?'instagram':/whatsapp|wa\.me/.test(h)?'whatsapp':/bing|duckduckgo|yahoo|ecosia/.test(h)?'autre-moteur':h===location.hostname?'direct':'autre-site'}catch{}note('origine',o);}
const genre={urgences:'geste',demarches:'demarche',services:'service',faq:'question'}[page];
const fiche=d=>{if(genre&&d)note(genre,d.dataset.q||d.id)};
document.addEventListener('mesure',e=>note('action',e.detail));
const h=()=>{const d=location.hash&&document.getElementById(decodeURIComponent(location.hash.slice(1)));if(d?.tagName==='DETAILS')fiche(d)};h();addEventListener('hashchange',h);
document.addEventListener('click',e=>{const s=e.target.closest('summary');if(s&&!s.parentElement.open)fiche(s.parentElement);
 const a=e.target.closest('a[href]');if(!a)return;const l=a.href;
 if(l.startsWith('tel:'))note('action',{'tel:141':'appel-141','tel:15':'appel-15','tel:0801000180':'appel-antipoison'}[l]||'appel-hopital');
 else if(/\/documents\/([\w-]+)\.pdf/.test(l))note('document',RegExp.$1);
 else if(a.hostname!==location.hostname)note('action',/google\.com\/maps/.test(l)?'itineraire-google':/waze/.test(l)?'itineraire-waze':/openstreetmap/.test(l)?'itineraire-osm':/wa\.me/.test(l)?'partage-whatsapp':'lien-officiel');
},true);
const envoi=()=>{if(!q.length)return;const d=JSON.stringify(q.splice(0));
 fetch(u,{method:'POST',body:new URLSearchParams({d}),keepalive:true,credentials:'omit',referrerPolicy:'no-referrer'}).catch(()=>{})};
addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')envoi()});addEventListener('pagehide',envoi);})();
