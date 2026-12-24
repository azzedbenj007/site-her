document.documentElement.classList.remove('sansjs');
const m=document.querySelector('.menu'),n=document.querySelector('nav');
m.onclick=()=>m.setAttribute('aria-expanded',n.classList.toggle('ouv'));
for(const g of document.querySelectorAll('.filtres')){g.hidden=false;g.onclick=e=>{const b=e.target.closest('button');if(!b)return;
  for(const x of g.children)x.setAttribute('aria-pressed',x===b);
  for(const d of document.querySelectorAll('[data-cat]'))d.hidden=b.value!=='tout'&&d.dataset.cat!==b.value;}}
const ouvre=()=>{const d=location.hash&&document.getElementById(decodeURIComponent(location.hash.slice(1)));if(d&&d.tagName==='DETAILS'){d.open=true;d.scrollIntoView();}};
addEventListener('hashchange',ouvre);ouvre();
