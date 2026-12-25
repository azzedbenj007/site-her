// Un seul message à la fois. Sans JavaScript, le lien ouvre directement le fichier audio.
(()=>{let a=null,b=null;const fin=()=>{if(a)a.pause();if(b)b.removeAttribute('data-joue');a=b=null;};
addEventListener('click',e=>{const s=e.target.closest('a.son');if(!s)return;e.preventDefault();const meme=s===b;fin();if(meme)return;
b=s;a=new Audio(s.href);s.setAttribute('data-joue','');a.onended=fin;a.play().catch(()=>{fin();location.href=s.href;});});})();
