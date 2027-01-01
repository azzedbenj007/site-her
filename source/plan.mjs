// PLAN PATIENT, dessiné d'après l'annotation fournie par l'hôpital le 1er janvier 2027.
// Schéma indicatif tourné d'environ 37° : l'avenue Ibn Rochd est en haut. Ne montrer aucun local technique, accès de service ou réseau.
// x,y = pastille ; vers = lieu exact si la pastille est décalée ; d = repère ; ac:1 = à confirmer
export const lieux=[
 {n:'A',k:'ent',x:1254,y:222,nom:['Porte principale','الباب الرئيسي'],d:['Avenue Ibn Rochd.','شارع ابن رشد.']},
 {n:'B',k:'ent',x:2040,y:1232,nom:['2e porte','الباب الثاني'],d:['Avenue Hafiane Cherkaoui, près de l’hématologie.','شارع حفيان الشرقاوي، قرب مصلحة أمراض الدم.']},
 {n:'1',k:'urg',x:1375,y:712,nom:['Urgences','المستعجلات'],d:['En face de la porte principale, après les jardins.','مقابل الباب الرئيسي، بعد الحدائق.']},
 {n:'2',k:'acc',x:1142,y:302,nom:['Centre de triage','مركز الفرز'],d:['À droite en entrant par la porte principale.','على يمينكم عند الدخول من الباب الرئيسي.']},
 {n:'3',k:'acc',x:998,y:706,nom:['Admissions et facturation (BAF)','مكتب القبول والفوترة'],d:['Au bout de l’allée, sur votre droite.','في نهاية الممر، على يمينكم.']},
 {n:'4',k:'con',x:830,y:732,nom:['Consultations','الاستشارات'],d:['Après le BAF, côté Maternité Souissi.','بعد مكتب القبول، من جهة مستشفى الولادة السويسي.']},
 {n:'5',k:'exa',x:830,y:860,nom:['Radiologie','الأشعة'],d:['Derrière les consultations.','خلف الاستشارات.']},
 {n:'6',k:'exa',x:895,y:622,nom:['IRM','التصوير بالرنين المغناطيسي'],d:['Devant les consultations.','أمام الاستشارات.']},
 {n:'7',k:'exa',x:951,y:294,nom:['Centre de prélèvement','مركز أخذ العينات'],d:['Après le centre de triage.','بعد مركز الفرز.']},
 {n:'8',k:'onc',x:1740,y:1060,nom:['Hématologie et oncologie','أمراض الدم والسرطان'],d:['Bâtiment séparé, proche de la 2e porte.','بناية مستقلة قرب الباب الثاني.']},
 {n:'9',k:'aut',x:1139,y:706,nom:['Administration','الإدارة'],d:['Sur la façade, entre le BAF et les urgences.','على الواجهة، بين مكتب القبول والمستعجلات.']},
 {n:'10',k:'aid',x:1655,y:716,vers:[1516,764],nom:['Assistante sociale','المساعدة الاجتماعية'],d:['Après les urgences, au bout du bâtiment.','بعد المستعجلات، في نهاية البناية.']},
 {n:'11',k:'aid',x:905,y:452,nom:['Maison d’enfants','دار الأطفال'],d:['Entre le centre de prélèvement et l’IRM.','بين مركز أخذ العينات والتصوير بالرنين.']},
 {n:'12',k:'aut',x:1655,y:816,vers:[1517,855],nom:['Mosquée','المسجد'],d:['À côté de l’assistante sociale.','بجانب المساعدة الاجتماعية.']},
 {n:'13',k:'aut',x:1655,y:916,vers:[1568,890],nom:['Sanitaires','المراحيض'],d:['Derrière la mosquée.','خلف المسجد.']},
 {n:'P',k:'par',x:1540,y:430,nom:['Parking','موقف السيارات'],d:['À gauche en entrant.','على يساركم عند الدخول.']},
 {n:'T',k:'par',x:1470,y:58,nom:['Grands taxis','سيارات الأجرة الكبيرة'],d:['De l’autre côté de l’avenue Ibn Rochd.','في الجهة الأخرى من شارع ابن رشد.']},
];
export const plan=l=>{const q=(x,y,x2,y2,c)=>`<rect class="${c}" x="${x}" y="${y}" width="${x2-x}" height="${y2-y}" rx="4"/>`,r=(d,c)=>`<path class="${c}" d="${d}"/>`,
 m=o=>`<g class="pt ${o.k}">${o.vers?`<path class="lien" d="M${o.vers}L${o.x} ${o.y}"/><circle cx="${o.vers[0]}" cy="${o.vers[1]}" r="11"/>`:''}<circle cx="${o.x}" cy="${o.y}" r="43"/><text x="${o.x}" y="${o.y+17}">${o.n}</text></g>`,
 e=(cx,y,w,s,c)=>`<g class="eti ${c}"><rect x="${cx-w/2}" y="${y}" width="${w}" height="70" rx="12"/><text x="${cx}" y="${y+50}">${s}</text></g>`,
 nom=(x,y,s,rot)=>`<text class="nr" transform="translate(${x} ${y})${rot?` rotate(${rot})`:''}">${s}</text>`;
return `<svg class="plan" viewBox="640 0 1580 1330" role="img" aria-label="${l?'تصميم المستشفى: الباب الرئيسي في الأعلى، المستعجلات في الوسط، الاستشارات على اليسار، أمراض الدم والسرطان أسفل اليمين':'Plan de l’hôpital : porte principale en haut, urgences au centre, consultations à gauche, hématologie et oncologie en bas à droite'}">
${r('M600 148H1960Q2060 150 2130 215','rue')}${r('M2155 260V1360','rue')}<circle class="rue pl" cx="2130" cy="205" r="62"/>
${r('M1254 130V392','voie')}${r('M1254 392L1030 498Q990 520 985 575V636H1430','voie')}${r('M1254 392H1400Q1440 590 1520 618H1960Q1988 622 1988 660V1232','voie')}${r('M1460 600Q1484 690 1484 740','voie')}${r('M1250 392V636','voie')}${r('M1988 1232H2155M1988 1232Q1900 1275 1800 1275H1330Q1300 1270 1300 1130','voie')}
${q(1020,0,1420,96,'par0')}${r('M1030 612V540L1222 440V612Z','vert')}${r('M1278 612V440H1375L1430 612Z','vert')}${q(660,300,780,560,'vert')}
${q(1440,330,1640,560,'par0')}${q(1680,330,1960,560,'par0')}
${q(640,655,706,1070,'bat')}${q(800,250,905,365,'bat')}${q(1284,245,1350,410,'bat')}${q(1585,655,1955,850,'bat')}${q(1252,965,1418,1085,'bat')}${q(670,942,950,1072,'bat')}${q(1005,1035,1180,1310,'bat')}
${r('M972 656H1450V745H1552V905H1490V862H1132V1005H1002V862L972 800Z','bat her')}
${q(848,374,965,529,'bat baid')}${q(933,244,971,345,'bat bexa')}${q(1055,243,1230,362,'bat bacc')}${q(724,675,936,786,'bat bcon')}${q(846,578,944,668,'bat bexa')}${q(735,806,930,912,'bat bexa')}${q(974,656,1023,757,'bat bacc')}${q(1085,672,1194,742,'bat baut')}${q(1300,672,1450,744,'bat burg')}${q(1525,955,1958,1165,'bat bonc')}
${q(1498,750,1535,777,'bat baid')}${q(1493,805,1540,902,'bat baut')}${q(1543,868,1592,911,'bat baut')}
${r('M1264 280V606Q1264 628 1290 630L1340 652','pas purg')}${r('M1240 280V376L1206 402L1030 486Q968 520 970 622','pas pcon')}
${nom(l?900:836,163,l?'شارع ابن رشد':'Avenue Ibn Rochd')}${nom(2170,820,l?'شارع حفيان الشرقاوي':'Avenue Hafiane Cherkaoui',-90)}${nom(686,862,l?'مستشفى الولادة السويسي':'Maternité Souissi',-90)}
${lieux.map(m).join('')}
${e(1375,768,l?270:255,l?'المستعجلات':'Urgences','urg')}${e(1254,l?104:104,l?290:290,l?'الباب الرئيسي':'Entrée','ent')}
<g class="nord" transform="translate(735 1215) rotate(-37.5)"><path d="M0-70l28 92-28-20-28 20z"/><text y="-84">${l?'ش':'N'}</text></g></svg>`;};
