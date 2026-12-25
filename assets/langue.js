// Choix de la langue à la première visite. La réponse reste sur l'appareil, rien n'est envoyé.
(()=>{const d=document.getElementById('langue');let v=null;
const lire=()=>{try{return localStorage.getItem('langue')}catch{return null}},garder=c=>{try{localStorage.setItem('langue',c)}catch{}};
addEventListener('click',e=>{const a=e.target.closest('[data-langue]');if(a)garder(a.dataset.langue);});
if(!d)return;v=lire();
if(v==='ar'||v==='zgh'){location.replace(v+'/index.html');return;}
if(v==='fr'||!d.showModal)return;
d.showModal();d.addEventListener('close',()=>garder('fr'));
d.querySelector('[data-langue=fr]').addEventListener('click',e=>{e.preventDefault();d.close();});})();
