// Index de la recherche du site : assets/recherche.json. Lancé à la fin de build.mjs, à partir des mêmes textes que les pages.
// La recherche se fait dans le téléphone du visiteur (assets/recherche.js) : aucune question n'est envoyée.
import {writeFileSync,readFileSync} from 'node:fs';
import {demarches,modeles} from './demarches.mjs';import {gestes} from './gestes.mjs';import {signes} from './textes.mjs';import {lieux} from './plan.mjs';
const R=new URL('../',import.meta.url),D=JSON.parse(readFileSync(new URL('donnees.json',import.meta.url),'utf8'));
export const cle=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,50).replace(/-$/,'');
const T={d:['Démarche','إجراء'],s:['Service','مصلحة'],q:['Question','سؤال'],u:['Urgence','حالة مستعجلة'],v:['Venir','الوصول'],p:['Document à imprimer','وثيقة للطباعة'],c:['Contact et droits','اتصال وحقوق']};
// Mots que les familles emploient, en français, en arabe et en darija (lettres arabes ou latines) → fiches concernées.
// Pour ajouter un mot : l'écrire dans la bonne ligne, puis lancer node source/recherche-essais.mjs
const MOTS=[
['rdv rendez-vous prendre appointment موعد الموعد راندفو mawid maw3id mou3id randevou rendezvous','q-comment-prendre-un-rendez-vous d-consultation'],
['annuler changer reporter deplacer retard absent تأجيل إلغاء نبدل تبديل','d-changer-rdv q-je-ne-peux-pas-venir-au-rendez-vous-que-faire'],
['lettre medecin generaliste recommandation رسالة الطبيب','q-faut-il-une-lettre-d-un-medecin'],
['papiers documents dossier apporter amener carnet identite cin cnie carte livret وثائق أوراق وراق الوراق لاكارط wraq lwraq wra9 lwra9 kaghet','q-quels-papiers-apporter d-preparer'],
['oublie manque sans papiers perdu نسيت الوراق','q-et-si-je-n-ai-pas-tous-les-papiers-en-urgence'],
['visite visites visiter visiteur heure horaire voir الزيارة زيارة وقت ziara zyara','q-quelles-sont-les-heures-de-visite'],
['manger nourriture repas plat gateau ماكلة الماكلة أكل makla','q-puis-je-apporter-a-manger'],
['resultat resultats recuperer retirer analyse analyses sang radio scanner irm echographie bilan labo laboratoire تحاليل تحليل تحليلات نتيجة نتائج راديو أشعة سكانير tahlil ta7lil natija','d-examens q-comment-recuperer-des-resultats s-prelevements s-radiologie'],
['payer paiement prix cout cher gratuit frais facture facturation tarif argent combien فلوس الفلوس ثمن شحال الخلاص أداء مصاريف flouss flous chhal taman khlass','d-couverture q-mon-assurance-prend-elle-en-charge-les-soins d-aide-sociale'],
['assurance mutuelle amo cnss cnops prise en charge remboursement couverture carte تأمين تعاضدية الضمان الاجتماعي التكفل لاسيرونس assurans','d-couverture q-mon-assurance-prend-elle-en-charge-les-soins'],
['ramed tadamon pauvre aide social sociale assistante assistance demuni rsu rnp راميد تضامن مساعدة اجتماعية المساعدة الاجتماعية فقير ماعنديش ma3endich','d-aide-sociale'],
['hospitalisation hospitaliser admission admettre entrer lit sejour استشفاء دخول إدخال قبول يدخل dkhoul','d-admission d-sejour'],
['dormir rester accompagner maman mere papa nuit parent chambre نبات نبقى مرافقة مرافق مع ولدي nbat nb9a','d-accompagnant q-un-parent-peut-il-rester-avec-l-enfant'],
['valise sac vetement pyjama trousseau حقيبة ملابس حوايج','d-admission p-liste-hospitalisation'],
['operation operer chirurgie chirurgien bloc anesthesie jeun circoncision عملية جراحة بنج صيام ختان 3amalia 3amaliya','d-operation s-chirurgie-viscerale'],
['sortie sortir quitter rentrer خروج الخروج نخرج khrouj','d-sortie d-maison'],
['permission week-end weekend aid fete','d-permission'],
['contre avis refuser signer decharge مسؤوليتي','d-contre-avis'],
['certificat attestation compte-rendu copie dossier medical archive شهادة شهادات الملف الطبي نسخة certifica chahada','d-dossier q-comment-demander-le-dossier-medical'],
['ecole travail employeur absence arret scolaire justificatif المدرسة العمل الخدمة غياب','d-ecole'],
['naissance etat civil declarer acte bebe nouveau-ne nom الولادة الحالة المدنية تسجيل مولود','d-naissance'],
['reclamation plainte plaindre probleme mecontent chikaya شكاية الشكاية مشكل شكوى chikaya mochkil','d-reclamation c-reclamation q-comment-deposer-une-reclamation'],
['transfert transferer ambulance autre hopital نقل إسعاف لامبيلونس','d-transfert'],
['vaccin vaccination rougeole rappel carnet retard تلقيح لقاح جلبة التلقيح jelba tel9i7','d-vaccins'],
['don sang donneur transfusion globules التبرع بالدم التبرع','d-don-sang'],
['ald chronique longue duree maladie مرض مزمن طويل الأمد','d-ald d-chronique p-fiche-maladie'],
['etranger passeport refugie migrant subsaharien أجنبي أجانب','d-etranger'],
['loin province voyage ville dormir hotel logement hebergement train gare route بعيد السفر من مدينة أخرى القطار','d-loin v-ville'],
['accident route voiture scolaire sport police constat حادثة حادث السير كسيدة ksida','d-accident'],
['bijou portable vole perdu objet ضاع سرقة مفقود','d-objets'],
['hopital de jour ambulatoire مستشفى النهار','d-hopital-jour'],
['tante oncle grand-mere grand-pere voisin tuteur kafala autorisation كفالة الجدة الجد الخال العم','d-autre-adulte p-autorisation-accompagner p-autorisation-sortie'],
['medicament medicaments ordonnance dose traitement sirop comprime دواء الدواء دوا الدوا وصفة dwa','p-tableau-medicaments d-maison u-intoxication'],
['adresse hopital مستشفى سبيطار السبيطار sbitar itineraire gps localisation maps waze route trajet ou se trouve taxi bus tramway venir العنوان الطريق فين كاين طاكسي trig tri9 fin kayn','v-itineraire'],
['plan carte entree porte batiment orientation تصميم خريطة الباب','v-plan'],
['parking stationner garer voiture باركينغ موقف','v-plan'],
['toilettes wc sanitaires mosquee priere مرحاض طواليط المسجد الصلاة','v-plan'],
['fauteuil brancard roulant handicape rampe كرسي متحرك','v-acces'],
['telephone numero standard appeler contacter joindre هاتف رقم تيليفون نمرة nemra telefon ra9m','c-contact'],
['droit droits devoirs information consentement حقوق حقي واجبات','c-droits'],
['horaire horaires ouverture ouvert ferme heure أوقات العمل الساعة مفتوح','c-contact'],
['pediatre pediatrie medecin طبيب الأطفال طبيب docteur tbib','s-pediatrie d-consultation'],
['cancer leucemie tumeur chimio chimiotherapie hematologie oncologie thalassemie سرطان الدم لوسيميا الكيماوي','s-hemato-oncologie'],
['diabete diabetique insuline sucre glycemie سكري السكر سكار soukkar','s-education-diabete u-hypoglycemie'],
['os platre fracture orthopediste pied-bot scoliose عظام الجبس جبص','s-orthopedie u-fracture'],
['oreille gorge nez angine amygdale vegetations surdite orl أذن حنجرة أنف ودن لوزتين حلق','s-orl'],
['reeducation kine kinesitherapie marche ترويض الترويض','s-reeducation'],
['premature neonat nouveau-ne bebe couveuse نيونات الخدج مولود جديد','s-neonatologie u-signes-5'],
['reanimation coma soins intensifs الإنعاش إنعاش','s-reanimation'],
['urgence urgent grave vite samu danger مستعجل مستعجلات المستعجلات ليرجونس خطير urjence lirgence mosta3jalat','u-page d-urgence s-urgences'],
['blesse blessure plaie coupure point suture appendicite جرح تجرح','s-urgences-chirurgicales u-saignement'],
['fievre temperature chaud brulant 38 39 40 doliprane paracetamol حمى الحمى سخانة السخانة حرارة skhana sxana lhemma s5ana','u-fievre u-signes-3'],
['vomit vomir vomissement diarrhee deshydratation ventre gastro إسهال تقيؤ كيتقيا كرشو الكرش يرد kaytqiya ka9ya karch kerch','u-diarrhee u-signes-4'],
['tousse toux respire respirer essouffle bronchiolite كحة السعال التنفس كيتنفس ضيق الضيقة ka7ba kou7a tanafos','u-signes-1 u-asthme'],
['asthme ventoline crise sifflement ربو الربو ضيقة diqa','u-asthme'],
['convulsion convulse crise epilepsie tremble spasme تشنج تشنجات صرع كيترعد tachanoj','u-convulsions u-signes-2'],
['etouffe etouffement avale de travers coince اختنق كيختنق مختنق خنق شرق khne9 mkhno9','u-etouffement-bebe u-etouffement-enfant'],
['inconscient evanoui malaise reveille pas endormi فاقد الوعي سخف غايب skhef','u-inconscient u-signes-2 u-arret'],
['arret cardiaque coeur massage ne respire plus mort لا يتنفس ماكيتنفسش القلب','u-arret'],
['saigne saignement sang hemorragie دم الدم نزيف كينزف كيسيل dem nazif','u-saignement'],
['saigne nez sang epistaxis رعاف نيفو nif','u-nez'],
['brule brulure eau bouillante feu huile the حرق تحرق محروق الما سخون 7er9 t7re9 lmohrouq','u-brulure'],
['electrocution electrique prise courant صعقة الكهرباء الضو tricinti','u-electricite'],
['tombe chute tete cogne crane bosse طاح سقط راسو ضربة ta7 tah rasso','u-tete u-fracture'],
['casse bras jambe entorse كسر تهرس يدو رجلو therres','u-fracture'],
['oeil yeux javel projection عين عينيه العين 3in','u-oeil'],
['poison intoxication javel avale produit menager empoisonnement تسمم سم شرب دواء شرب جافيل تسمم semm','u-intoxication'],
['pile bouton aimant avale بطارية حجرة بلع','u-pile'],
['scorpion piqure pique عقرب العقرب لدغة عضاتو 3a9rab aqrab 3agreb','u-scorpion'],
['serpent vipere morsure أفعى حنش لفعة الحنش 7nech hnech lef3a','u-serpent'],
['chien chat rat singe morsure griffure rage mordu كلب الكلب قط مشة داء الكلب عضو kelb mech','u-animal'],
['gaz chauffe-eau monoxyde fumee butane brasero incendie غاز الغاز بوطا دخان شوفو bota','u-gaz'],
['chaleur soleil insolation canicule ضربة شمس الشمس','u-chaleur'],
['noye noyade piscine eau mer غرق البحر المسبح ghre9','u-noyade'],
['allergie allergique gonfle bouton plaque abeille حساسية منفوخ نحلة حبوب 7asasiya','u-allergie'],
['bouton boutons tache peau rougeur eruption jaune jaunisse حبوب بقع الجلد بوصفير صفر','u-signes-3 u-signes-5'],
];
const F=[],add=(id,type,t,u,x,corps='')=>F.push({id,k:type,t,u,x:x.filter(a=>a&&a[0]&&a[1]),b:corps,m:'',p:''});
const mots=(...l)=>l.flat(9).filter(s=>typeof s==='string').join(' ');
for(const d of demarches)add('d-'+d.id,'d',d.n,'demarches.html#'+d.id,d.e.slice(0,3),mots(d.e,d.p,d.s,d.m.map(k=>modeles[k])));
for(const s of D.services)add('s-'+s.id,'s',s.n,'services.html#'+s.id,[s.r,s.a],mots(s.r,s.a,s.d));
for(const q of D.questions)add('q-'+cle(q.q[0]),'q',q.q,'faq.html#'+cle(q.q[0]),[q.r],mots(q.r));
// Urgence : jamais d'extrait, seulement le 141 et le lien vers la page entière.
for(const g of gestes)add('u-'+g.id,'u',g.n,'urgences.html#'+g.id,[],mots(g.i,g.e));
signes.forEach(([n,l],i)=>add('u-signes-'+(i+1),'u',[`Signes d’alerte : ${n[0]}`,`علامات الخطر: ${n[1]}`],'urgences.html#signes-'+(i+1),[],mots(l.map(s=>s.slice(0,2)))));
add('u-page','u',['Urgences : numéros et signes d’alerte','المستعجلات: الأرقام وعلامات الخطر'],'urgences.html',[]);
add('v-itineraire','v',['Adresse et itinéraire','العنوان والطريق'],'venir.html',[D.infos.adresse]);
add('v-ville','v',['Venir d’une autre ville','القدوم من مدينة أخرى'],'venir.html',[['Ce qu’il faut vérifier et prendre avant le départ.','ما يجب التأكد منه وأخذه قبل السفر.']]);
add('v-plan','v',['Plan de l’hôpital','تصميم المستشفى'],'venir.html#plan',[['Entrées, urgences, consultations, prélèvements, parking, sanitaires.','المداخل، المستعجلات، الاستشارات، أخذ العينات، موقف السيارات، المراحيض.']],mots(lieux.map(l=>[l.nom,l.d])));
add('v-acces','v',['Fauteuil ou brancard : accès facilité','كرسي متحرك أو نقالة: تسهيل الولوج'],'venir.html',[['Appelez avant de venir pour connaître la meilleure entrée.','اتصلوا قبل المجيء لمعرفة أفضل مدخل.']]);
add('c-contact','c',['Téléphone, adresse et horaires','الهاتف والعنوان والأوقات'],'contact.html',[D.infos.telephone&&[0,1].map(i=>['Standard : ','الاستقبال: '][i]+`\u2066${D.infos.telephone[i]}\u2069`),D.infos.adresse]);
add('c-reclamation','c',['Déposer une réclamation','تقديم شكاية'],'contact.html#reclamation',[['Par Chikaya Santé, à l’accueil ou à la direction de l’hôpital.','عبر شكاية الصحة أو لدى الاستقبال أو إدارة المستشفى.']]);
add('c-droits','c',['Droits et devoirs','الحقوق والواجبات'],'droits.html',[['Ce que vous pouvez attendre de l’hôpital, et ce que l’hôpital attend de vous.','ما يمكنكم انتظاره من المستشفى وما ينتظره المستشفى منكم.']]);
for(const [k,n] of Object.entries(modeles))add('p-'+k,'p',n,`documents/${k}.pdf`,[['PDF en français et en arabe.','ملف PDF بالعربية والفرنسية.']]);
const par=Object.fromEntries(F.map(f=>[f.id,f]));
// La première fiche de chaque ligne est la réponse principale : elle passe devant les autres.
for(const [m,ids] of MOTS)for(const [k,i] of ids.split(' ').entries()){if(par[i])par[i][k?'m':'p']+=' '+m;else console.log(`::warning::recherche : fiche « ${i} » absente, ses mots-clés sont ignorés`);}
writeFileSync(new URL('assets/recherche.json',R),JSON.stringify({types:T,fiches:F}));
console.log(`recherche : ${F.length} fiches`);
