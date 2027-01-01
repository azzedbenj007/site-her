// Fenêtre de recherche. Le texte tapé reste dans l'appareil : il n'est ni envoyé, ni gardé.
(()=>{const d=document.getElementById('rech');if(!d||!d.showModal)return;
const ar=document.documentElement.lang==='ar'?1:0,t=(f,a)=>ar?a:f,base=new URL(ar?'../':'./',location.href),pages=new URL('./',location.href);
const champ=d.querySelector('input'),liste=d.querySelector('.res'),etat=d.querySelector('.etat'),idees=d.querySelector('.idees'),danger=d.querySelector('.danger');
const ici=document.currentScript.src,fichier=n=>new URL(n+new URL(ici).search,ici).href;let moteur,types,attente,minuteur;
const mesure=c=>document.dispatchEvent(new CustomEvent('mesure',{detail:c}));
const charger=()=>attente??=Promise.all([import(fichier('recherche-moteur.js')),fetch(fichier('recherche.json')).then(r=>{if(!r.ok)throw 0;return r.json()})])
 .then(([m,i])=>{types=i.types;moteur=m.preparer(i)}).catch(e=>{attente=null;throw e});
const el=(n,c,x)=>{const e=document.createElement(n);if(c)e.className=c;if(x)e.textContent=x;return e};
function carte(f,un){const a=el('a','carte carte-'+f.k),li=el('li');a.href=new URL(f.u,f.k==='p'?base:pages);
 a.append(el('small','type',types[f.k][ar]),el('b','',f.t[ar]));
 if(f.x.length){if(un&&f.x.length>1){const u=el(f.k==='d'?'ol':'ul');for(const x of f.x)u.append(el('li','',x[ar]));a.append(u)}else a.append(el('span','',f.x[0][ar]))}
 a.append(el('em','',f.k==='p'?t('Ouvrir le PDF','فتح الملف'):f.k==='u'?t('Ouvrir la page','فتح الصفحة'):t('Ouvrir la fiche','فتح البطاقة')));li.append(a);return li}
function montrer(){const q=champ.value.trim();clearTimeout(minuteur);idees.hidden=q.length>1;danger.hidden=true;liste.replaceChildren();etat.textContent='';etat.hidden=q.length<2;if(q.length<2)return;
 if(!moteur){etat.textContent=t('Chargement…','جارٍ التحميل…');charger().then(montrer,()=>{etat.textContent=t('La recherche ne répond pas. Vérifiez votre connexion ou utilisez le menu.','البحث لا يستجيب. تحققوا من الاتصال أو استعملوا القائمة.')});return}
 const r=moteur.chercher(q);danger.hidden=r.length>0&&!r.slice(0,3).some(f=>f.k==='u');
 if(!r.length){etat.textContent=t('Aucune fiche trouvée. Essayez un seul mot, par exemple « papiers » ou « visite ».','لم نجد أي بطاقة. جربوا كلمة واحدة، مثل «وثائق» أو «زيارة».');d.querySelector('.rien').hidden=false;idees.hidden=false}
 else{etat.textContent=r.length===1?t('1 résultat','نتيجة واحدة'):t(r.length+' résultats','عدد النتائج: '+r.length);d.querySelector('.rien').hidden=true;liste.append(...r.map((f,i)=>carte(f,!i)))}
 minuteur=setTimeout(()=>mesure(r.length?'recherche':'recherche-vide'),1500)}
const fermer=()=>d.close();
for(const b of document.querySelectorAll('[data-rech]')){b.hidden=false;b.onclick=()=>{d.showModal();document.documentElement.classList.add('fige');champ.focus();champ.select();charger().catch(()=>{})}}
d.addEventListener('close',()=>document.documentElement.classList.remove('fige'));
d.querySelector('.fermer').onclick=fermer;d.addEventListener('click',e=>{if(e.target===d)fermer();
 const a=e.target.closest('.res a');if(a&&a.pathname===location.pathname&&!e.ctrlKey&&!e.metaKey){fermer();if(a.hash===location.hash)setTimeout(()=>dispatchEvent(new HashChangeEvent('hashchange')));}});
idees.onclick=e=>{const b=e.target.closest('button');if(b){champ.value=b.textContent;montrer();champ.focus()}};
champ.addEventListener('input',()=>{d.querySelector('.rien').hidden=true;montrer()});
d.addEventListener('keydown',e=>{const l=[...liste.querySelectorAll('a.carte')],i=l.indexOf(document.activeElement);
 if(e.key==='Enter'&&e.target===champ){e.preventDefault();if(matchMedia('(pointer:coarse)').matches)champ.blur();else l[0]?.focus()}
 if(e.key==='ArrowDown'&&l.length){e.preventDefault();(l[i+1]||l[l.length-1]).focus()}
 if(e.key==='ArrowUp'&&i>=0){e.preventDefault();i?l[i-1].focus():champ.focus()}});
})();
