// Moteur de recherche du site, sans IA ni envoi : tout se passe dans l'appareil du visiteur.
// Il comprend le français, l'arabe et la darija (lettres arabes ou latines : سخانة, skhana, s5ana).
export function norm(s){return String(s).toLowerCase().replace(/œ/g,'oe').normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640\u2066-\u2069]/g,'')
 .replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/ة/g,'ه').replace(/[ڤ]/g,'ف').replace(/[گݣڭ]/g,'ك').replace(/پ/g,'ب').replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[^a-z0-9\u0600-\u06ff]+/g,' ').trim();}
const ENS=s=>new Set(s.split(/\s+/).map(norm));
const VIDES=ENS(`a au aux avec c ce ces cet cette comment d dans de des du elle en est et etre faire fait faut il ils j je l la le les leur lui m ma mes moi mon n ne nous on ou par pas peut peux pour qu que qu quel quelle quelles quels qui quoi s sa se ses si son sont sur t te tu un une va vais veux vous y avoir ai as ont suis etes votre vos notre dois doit puis bonjour salut svp merci plus tout tous toute chez apres avant beaucoup tres aussi alors quand mettre demain hier aujourd hui maintenant
في من على الى عن مع هل ما ماذا كيف اين متى هذا هذه ان او و لا كان هي هو هما انا انت حنا انتم يمكن اريد احصل يجب
كيفاش كيفاه شنو شنا اش اشنو اشمن فين امتا ايمتا واش بغيت بغات بغا بغينا خاصني خاصو خاصها خاصنا خاص ديال ديالي ديالو ديالها ديالكم ديالنا لي اللي عندي عندو عندها عندنا راه راها كي كان باش كاين كاينه كاينين السلام عليكم شكرا سلام ندير نديرو يدير يديرو دير نقدر يقدر تقدر ناخد ناخذ ياخد غادي غا بزاف شي حاجه حتي تا دابا اليوم غدا ليه ليها ليا ليكم معايا معاكم فيه فيها هاد داك ديك علي عليه عليها ضروري مسموح قالو لينا جاه جا جات قادر قادره قدرت نجي يجي تجي خرجو لواحد واحد باقي والو عفاك الله شكون علاش كيجي كيدير كيديرو فاش وخا بقا
kifach kifash kifah chno chnou chnahoma homa houma howa hiya ach achmen fin feen fach wach wash bghit bghina bgha khassni khasni khasna khasso khass khas dyal dyali dyalo dyalha dyalkom dial diali dialo li lli 3endi 3ndi 3endo 3ndo rah raha ana bach salam slm ndir ndiro ydir n9der ne9der n9dar y9der y9dar nakhod nakhoud yakhod ghadi gha bzaf bzzaf chi haja 7aja daba lyoum ghda lih liha liya likom m3aya fih fiha had dak dik 3la 3lih darori darouri darouria mn men f b l w o u d mnin 3afak afak chkoun 3lach fach wakha wa lina ina nji ja jat jit 9der 9ader 9adra 9dert n3ref 3tini kayn kayna kaynin tal hit`);
// Mots présents partout : ils ne comptent que s'ils sont seuls.
const FAIBLES=ENS('enfant enfants fils fille garcon petit petite hopital bebe طفل طفلي اطفال ولد الولد ولدي ولدو ولاد الولاد بنت بنتي البنت ابني ابنتي وليدي درري الدري الدراري مستشفي المستشفي سبيطار السبيطار فالسبيطار service services مصلحه لولدي لبنتي لولدو لبنتو لطفلي weldi waldi walidi wldi weld wld wlad lwlad benti bnti bent drari derri sbitar lsbitar');
// Mots qui montrent que la phrase est en darija écrite en lettres latines.
const DARIJA=/^(?:l[bcdfghjklmnpqrstvz]|n[bcdfgjklmnpqrstvxz]|t[bcdfgjkmnpqtvz]|m[bcdfghjklnpqrstvz]|d[bcdfgjkmnpqtz]|b[bcdfgjkmnpqstz]|k[bcdfgjkmpqstz]|h[bcdfgjklmnpqrstz])|[a-z][35679]|[35679][a-z]|kh|gh|^(?:wach|chno|chnou|fin|feen|bghit|weldi|waldi|walidi|wldi|benti|dyal|kifach|kifash|imta|fih|fiha|lih|liha|kay[a-z]{2,}|kat[a-z]{3,})/;
// Demandes fréquentes sans fiche sur le site : mieux vaut ne rien proposer qu'une fiche approchante.
const ABSENTS=ENS('dentiste dentaire dent dents cardiologie cardiologue pharmacie pharmacien dermatologue dermatologie ophtalmologue psychologue psychiatre gynecologue emploi recrutement stage concours meteo iphone wifi visa film match recette بشار الطقس الطبخ وظيفه مباراه الصيدليه صيدليه فرماسيان سنان اسنان درسه derso dersa snan pharmaciane') ;
const AR=/[\u0600-\u06ff]/;
const racine=w=>AR.test(w)?(w.match(/^(?:وال|بال|فال|كال|لل|ال)(.{3,})$/)?.[1]??w):w.length>3?w.replace(/[sx]$/,''):w;
const mots=s=>norm(s).split(' ').filter(Boolean).map(racine);
// — Darija : le son d'un mot, sans voyelles. Les lettres que les familles confondent ont le même code.
const SON={ب:'b',ت:'t',ث:'t',ط:'t',ج:'j',ح:'h',ه:'h',خ:'x',د:'d',ذ:'d',ض:'d',ظ:'d',ر:'r',ز:'z',س:'s',ص:'s',ش:'c',غ:'g',ف:'f',ق:'k',ك:'k',ل:'l',م:'m',ن:'n',
 b:'b',p:'b',t:'t','6':'t',j:'j','7':'h',h:'h','5':'x',x:'x',d:'d',r:'r',z:'z',s:'s',C:'c',G:'g',f:'f',v:'f',q:'k','9':'k',k:'k',c:'k',g:'k',l:'l',m:'m',n:'n'};
function son(w){const l=AR.test(w);let s=l?w.replace(/ه$/,''):w.replace(/kh/g,'x').replace(/gh/g,'G').replace(/[cs]h/g,'C').replace(/([a-z0-9])\1+/g,'$1');let o='';for(const c of s){const k=SON[c];if(k&&k!==o.at(-1))o+=k}return o;}
// Deuxième code, avec les voyelles longues et le ع (3), pour les mots à deux consonnes : شوفو = chofo, عظام = 3dam.
const LONG={ا:'a',و:'o',ي:'i',ع:'3',a:'a',o:'o',u:'o',w:'o',y:'i',i:'i','3':'3'};
function son2(w){const s=AR.test(w)?w.replace(/ه$/,''):w.replace(/kh/g,'x').replace(/gh/g,'G').replace(/[cs]h/g,'C').replace(/ou/g,'o');let o='';for(const c of s){const k=SON[c]||LONG[c];if(k&&k!==o.at(-1))o+=k}return o.length>=4||o.length===3&&o.includes('3')?o:'';}
// Formes possibles d'un mot : sans préfixe ni suffixe de la darija.
function formes(w){const f=new Set([w]),a=AR.test(w),
 pre=a?[/^(?:و|ف|ب|ل|ه)?(?:ال|ل)/,/^[وفبل]/,/^(?:ما|م)?(?:كا|كت|كي|كن|تا|غا|غات|غاي|غان|ت|ي|ن|ا)/,/^ما/]:[/^(?:w|f|b|m)?(?:l|el|al|le)(?=[a-z0-9]{3})/,/^(?:ma|m)?(?:kay|kat|kan|ka|tay|tat|tan|gha|ghay|ghat|ghan|i|y|t|n|ti|ni)/,/^ma/],
 suf=a?[/(?:هوم|هم|كم|ها|نا|ني|وه|ات|ين|يه|يها|وا|و|ه|ك|ي|ت|ا)$/]:[/(?:hom|kom|ha|na|ni|ou|et|at|in|ine|ih|iha)$/,/[ohkiaet]$/];
 const ajoute=x=>{if(x.length>=(a?2:3))f.add(x)};
 if(a?/^م.+ش$/.test(w):/^m.+(?:ch|sh|x)$/.test(w))ajoute(w.replace(a?/ش$/:/(?:ch|sh|x)$/,''));
 if(a?/^(?:كي|كت|كا|ي|ت).+ش$/.test(w):/^(?:ka|ya|yi|ta|ti).+ch$/.test(w))ajoute(w.replace(a?/ش$/:/ch$/,''));
 for(const x of [...f])for(const r of pre)ajoute(x.replace(r,''));for(const x of [...f])for(const r of suf)ajoute(x.replace(r,''));
 return f;}
const sons=(w,dar)=>{const o=new Set();for(const x of dar?formes(w):[w]){const k=son(x);if(k.length>=(dar?3:4))o.add(k)}return o;};
const vide=w=>VIDES.has(w)||(/^م.+ش$/.test(w)?VIDES.has(w.replace(/^ما?|ش$/g,'')):/^m.+(?:ch|sh)$/.test(w)&&VIDES.has(w.replace(/^ma?|(?:ch|sh)$/g,'')));
function ecart(a,b,max){if(Math.abs(a.length-b.length)>max)return max+1;let p=Array.from({length:b.length+1},(_,i)=>i),pp;
 for(let i=1;i<=a.length;i++){const l=[i];for(let j=1;j<=b.length;j++){l[j]=Math.min(p[j]+1,l[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])l[j]=Math.min(l[j],pp[j-2]+1);}pp=p;p=l;}return p[b.length];}
// Ressemblance entre un mot tapé et un mot de la fiche, de 0 à 1.
function proche(q,w){if(q===w)return 1;if(/^\d+$/.test(q))return 0;if(q.length>=3&&w.startsWith(q))return q.length>=4?.85:.45;
 let n=0;while(n<q.length&&q[n]===w[n])n++;if(n>=5&&n>=.6*Math.max(q.length,w.length))return .7;
 if(q.length>=5&&w.length>=5){const m=q.length>=8?2:1;const e=ecart(q,w,m);if(e<=m&&(q[0]===w[0]||e===1&&q[1]===w[1]))return e===1?.65:.5;}return 0;}
export function preparer(index){const df=new Map(),infos=new Map();
 const mot=w=>{if(!infos.has(w))infos.set(w,{w,f:AR.test(w)?formes(w):new Set([w]),k:son(w),k2:son2(w)});return infos.get(w)};
 const fiches=index.fiches.map(f=>{const u=s=>[...new Set(mots(s))].filter(w=>!VIDES.has(w)||w.length>3);const o={f,t:u(f.t.join(' ')),m:u(f.m),p:u(f.p),b:new Set(mots(f.b))};for(const w of new Set([...o.t,...o.m,...o.p,...o.b,...mots(f.e||'')]))df.set(w,(df.get(w)||0)+1);return o;});for(const o of fiches)o.e=new Set(mots(o.f.e||''));
 const cles=new Map();for(const o of fiches)for(const w of [...o.t,...o.m,...o.p])if(!cles.has(w))cles.set(w,{...mot(w),n:0});for(const o of fiches)for(const w of new Set([...o.t,...o.m,...o.p]))cles.get(w).n++;
 const connus=[...df.keys()];
 // Pour un mot tapé : tous les mots des fiches qui lui ressemblent, avec leur note.
 function voisins(q,dar,brut=q){if(ABSENTS.has(q)||ABSENTS.has(brut))return new Map();const r=new Map(),exact=cles.has(q);let fort=exact;
  for(const w of cles.keys()){const n=proche(q,w);if(n){r.set(w,n);if(n>=.85)fort=true}}
  if(!exact){const ar=AR.test(q),fq=formes(brut);fq.add(q);const sq=sons(brut,dar||ar),s2=new Set();if(dar||ar)for(const x of fq){const k=son2(x);if(k)s2.add(k)}for(const {w,f,k,k2} of cles.values()){let n=0;
    if(ar&&AR.test(w)){for(const x of fq)if(x.length>=3&&f.has(x)){n=x===w||x===q?.9:.78;if(n===.9)break}}
    else if(!ar&&!AR.test(w)&&q.length>=4)for(const x of fq)if(x===w&&x.length>=(dar?3:4))n=.75;
    if(n<.6&&!(fort&&!ar)&&(AR.test(w)||ar)&&(k.length>=3&&sq.has(k)||k2&&s2.has(k2)))n=.68;
    if(n>(r.get(w)||0))r.set(w,n);}}
  return r;}
 return {chercher(texte,max=6){
  const bruts=norm(texte).split(' ').filter(Boolean);let q=[...new Set(bruts.filter(w=>!vide(w)&&w.length>1))];
  const forts=q.filter(w=>!FAIBLES.has(w));if(forts.length)q=forts;q=q.slice(0,14);const brutDe=new Map();for(const w of q){const x=racine(w);if(!brutDe.has(x))brutDe.set(x,w)}q=[...brutDe.keys()];if(!q.length)return [];
  const N=fiches.length,dar=bruts.some(w=>DARIJA.test(w)),vs=q.map(w=>voisins(w,dar,brutDe.get(w))),poids=q.map((w,i)=>{const d=df.get(w),v=vs[i];if(d||v.size){let m=d||0;if(!m){const h=Math.max(...v.values());for(const [x,n] of v)if(n>=h-.01)m=Math.max(m,cles.get(x).n)}return Math.log(1+N/(m||1))*(d||Math.max(...v.values())>=.6?1:.6)}
   // Mot inconnu : il compte peu, car une phrase parlée en contient beaucoup.
   return w.length>=5&&connus.some(c=>c.startsWith(w))?2:1.3;});
  const absent=q.some(w=>ABSENTS.has(w)||ABSENTS.has(brutDe.get(w)));const total=poids.reduce((a,b)=>a+b,0),res=[];
  for(const o of fiches){let s=0,vu=0,net=0;
   q.forEach((w,i)=>{let b=0;const v=vs[i];for(const x of o.e){const n=proche(w,x);if(n>=.65)b=Math.max(b,12*n)}if(v.size){for(const x of o.p)b=Math.max(b,12*(v.get(x)||0));for(const x of o.t)b=Math.max(b,10*(v.get(x)||0));for(const x of o.m)b=Math.max(b,9*(v.get(x)||0));}
    if(b<3&&!ABSENTS.has(w))for(const x of o.b){const r=x===w?1:w.length>=5&&x.startsWith(w)?.8:0;if(r){b=Math.max(b,3*r);if(r===1)break;}}
    if(b){s+=b*poids[i];vu+=poids[i];if(b>4)net++;}});
   if(!vu||vu/total<.25||absent&&vu/total<.6)continue;s=s/total*(.5+.5*vu/total);
   // Une fiche trouvée seulement par son texte doit contenir presque toute la demande.
   if(!net&&vu/total<.75)continue;res.push({f:o.f,s});}
  res.sort((a,b)=>b.s-a.s);const haut=res[0]?.s||0;return haut<1.5?[]:res.filter(r=>r.s>=haut*.42).slice(0,max).map(r=>r.f);}};}
