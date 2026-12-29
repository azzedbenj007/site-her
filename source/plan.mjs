// PLAN VISITEURS, dessiné d'après l'annotation fournie par l'hôpital (décembre 2026). Schéma indicatif, nord en haut.
// Ne montrer ici aucun local technique, accès de service ou réseau.
export const lieux=[
 {n:'1',k:'ent',x:640,y:72,nom:['Entrée','المدخل'],d:['Côté avenue Ibn Rochd, près de la station de grands taxis.','من جهة شارع ابن رشد، قرب محطة سيارات الأجرة الكبيرة.'],ac:1},
 {n:'2',k:'urg',x:503,y:300,nom:['Urgences','المستعجلات'],d:['Façade côté parking. Entrez directement.','الواجهة المقابلة لموقف السيارات. ادخلوا مباشرة.']},
 {n:'3',k:'con',x:352,y:176,nom:['Consultations','الاستشارات'],d:['Même façade, plus loin, côté Maternité Souissi.','على نفس الواجهة، أبعد قليلاً، من جهة مستشفى الولادة السويسي.']},
 {n:'4',k:'onc',x:571,y:616,nom:['Hématologie et oncologie','أمراض الدم والسرطان'],d:['Bâtiment séparé, au sud-est.','بناية مستقلة، جنوب شرق المستشفى.']},
 {n:'P',k:'par',x:690,y:268,nom:['Parking','موقف السيارات'],d:['Face aux urgences.','مقابل المستعجلات.']},
 {n:'T',k:'tax',x:806,y:44,nom:['Grands taxis','سيارات الأجرة الكبيرة'],d:['Station Souissi, en face de l’entrée.','محطة السويسي، مقابل المدخل.']},
];
export const plan=l=>{const g=(p,c)=>`<polygon class="${c}" points="${p}"/>`,r=(d,c)=>`<path class="${c}" d="${d}"/>`,
 m=o=>`<g class="pt ${o.k}"><circle cx="${o.x}" cy="${o.y}" r="25"/><text x="${o.x}" y="${o.y+11}">${o.n}</text></g>`,
 e=(x,y,w,s,c)=>`<g class="eti ${c}"><rect x="${x}" y="${y}" width="${w}" height="46" rx="8"/><text x="${x+w/2}" y="${y+33}">${s}</text></g>`;
return `<svg class="plan" viewBox="282 0 740 762" role="img" aria-label="${l?'تصميم مبسط: المدخل في الشمال الشرقي، ثم المستعجلات والاستشارات على الواجهة المقابلة لموقف السيارات':'Plan simplifié : entrée au nord-est, puis urgences et consultations sur la façade côté parking'}">
${r('M600 -20Q720 90 850 190T1040 350','rue')}${r('M900 -20L1050 100','rue')}${r('M1010 400Q900 540 700 800','rue')}
${r('M597 108L545 178L500 232M545 178L640 232M362 158L486 238L545 298L640 366L800 478','voie')}
${g('398,138 455,82 548,128 482,218','vert')}
${g('628,228 684,176 786,262 706,352 606,288','park')}
${g('535,10 672,114 645,150 500,46','bat')}${g('610,126 640,147 615,186 578,162','bat')}${g('638,378 793,500 760,549 708,514 685,550 570,455','bat')}
${g('340,152 405,202 462,264 572,341 588,408 548,460 370,330 296,232','bat her')}${g('466,266 572,341 534,392 428,315','bat urgb')}
${g('512,496 698,640 627,736 445,588','bat oncb')}
${r('M628 86L597 108L545 178L494 240L508 274','pas purg')}${r('M480 232L382 166','pas pcon')}
<text class="nr" transform="translate(925 132)">${l?'شارع ابن رشد ↗':'Av. Ibn Rochd ↗'}</text><text class="nr" transform="translate(872 612) rotate(-54)">${l?'شارع حفيان الشرقاوي':'Av. Hafiane Cherkaoui'}</text>
${lieux.map(m).join('')}
${e(l?330:300,330,l?172:158,l?'المستعجلات':'Urgences','urg')}${e(290,96,l?152:208,l?'الاستشارات':'Consultations','con')}
<g class="nord"><path d="M978 690l16 44-16-10-16 10z"/><text x="978" y="682">${l?'ش':'N'}</text></g></svg>`;};
