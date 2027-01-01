// Moteur de recherche du site, sans IA ni envoi : tout se passe dans l'appareil du visiteur.
const VIDES=new Set(`a au aux avec c ce ces cet cette comment d dans de des du elle en est et etre faire fait faut il ils j je l la le les leur lui m ma mes moi mon n ne nous on ou par pas peut peux pour qu que quel quelle quelles quels qui quoi s sa se ses si son sont sur t te tu un une va vais veux vous y avoir ai as ont suis etes votre vos notre dois doit puis bonjour svp merci
في من على الى عن مع هل ما ماذا كيف اين متى هذا هذه ان او و لا كيفاش كيفاه شنو اش اشنو فين امتا واش بغيت خاصني ديال ديالي ديالو لي اللي عندي عندو راه انا كي باش كاين السلام عليكم شكرا
kifach kifash chno chnou ach fin feen fach wach bghit khassni dyal dyali dyalo li lli 3endi 3ndi 3endo 3ndo rah ana bach salam`.split(/\s+/).map(norm));
// Mots présents partout : ils ne comptent que s'ils sont seuls.
const FAIBLES=new Set('enfant enfants fils fille petit petite hopital bebe طفل طفلي اطفال ولدي بنتي وليدي ابني ابنتي مستشفي سبيطار weldi wldi benti sbitar'.split(' ').map(norm));
export function norm(s){return String(s).toLowerCase().replace(/œ/g,'oe').normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640\u2066-\u2069]/g,'')
 .replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/ة/g,'ه').replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[^a-z0-9\u0600-\u06ff]+/g,' ').trim();}
const racine=w=>/[\u0600-\u06ff]/.test(w)?(w.match(/^(?:وال|بال|فال|كال|لل|ال)(.{3,})$/)?.[1]??w):w.length>3?w.replace(/[sx]$/,''):w;
const mots=s=>norm(s).split(' ').filter(Boolean).map(racine);
function ecart(a,b,max){if(Math.abs(a.length-b.length)>max)return max+1;let p=Array.from({length:b.length+1},(_,i)=>i),pp;
 for(let i=1;i<=a.length;i++){const l=[i];for(let j=1;j<=b.length;j++){l[j]=Math.min(p[j]+1,l[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])l[j]=Math.min(l[j],pp[j-2]+1);}pp=p;p=l;}return p[b.length];}
// Ressemblance entre un mot tapé et un mot de la fiche, de 0 à 1.
function proche(q,w,flou){if(q===w)return 1;if(q.length>=3&&w.startsWith(q))return q.length>=4||flou?.85:.5;if(!flou)return 0;
 if(/\d/.test(q)&&/^\d+$/.test(q))return 0;
 let n=0;while(n<q.length&&q[n]===w[n])n++;if(n>=5&&n>=.6*Math.max(q.length,w.length))return .7;
 if(q.length>=5&&w.length>=5){const m=q.length>=8?2:1;const e=ecart(q,w,m);if(e<=m)return e===1?.65:.5;}return 0;}
export function preparer(index){const df=new Map();
 const fiches=index.fiches.map(f=>{const o={f,t:[...new Set(mots(f.t.join(' ')))],m:[...new Set(mots(f.m))],p:[...new Set(mots(f.p))],b:new Set(mots(f.b))};for(const w of new Set([...o.t,...o.m,...o.p,...o.b]))df.set(w,(df.get(w)||0)+1);return o;});
 const connus=[...df.keys()];
 return {chercher(texte,max=6){
  const bruts=norm(texte).split(' ').filter(Boolean);let q=[...new Set(bruts.filter(w=>!VIDES.has(w)&&!(w.length===1)))];
  const forts=q.filter(w=>!FAIBLES.has(w));if(forts.length)q=forts;q=q.slice(0,12).map(racine);if(!q.length)return [];
  const poids=q.map(w=>{let d=df.get(w)||0;if(!d)for(const c of connus)if(c.startsWith(w)&&w.length>=3)d=Math.max(d,df.get(c));return Math.log(1+fiches.length/(d||1));});
  const total=poids.reduce((a,b)=>a+b,0),res=[];
  for(const o of fiches){let s=0,vu=0,net=0;
   q.forEach((w,i)=>{let b=0;for(const x of o.t)b=Math.max(b,10*proche(w,x,true));for(const x of o.p)b=Math.max(b,12*proche(w,x,true));for(const x of o.m)b=Math.max(b,9*proche(w,x,true));
    if(b<3)for(const x of o.b){const r=x===w?1:w.length>=5&&x.startsWith(w)?.8:0;if(r){b=Math.max(b,3*r);if(r===1)break;}}
    if(b){s+=b*poids[i];vu+=poids[i];if(b>4)net++;}});
   if(!vu||vu/total<.34)continue;s=s/total*(.5+.5*vu/total);
   // Une fiche trouvée seulement par son texte doit contenir presque toute la demande.
   if(!net&&vu/total<.75)continue;res.push({f:o.f,s});}
  res.sort((a,b)=>b.s-a.s);const haut=res[0]?.s||0;return haut<1.6?[]:res.filter(r=>r.s>=haut*.42).slice(0,max).map(r=>r.f);}};}
