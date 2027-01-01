# Fabrique les modèles PDF bilingues (documents/) et source/modeles.json. Usage : python3 source/modeles.py (nécessite playwright et Chrome)
# Blocs : h = titre, f = champs (largeur 1 à 6), c = cases à cocher, z = lignes libres, t = tableau, s = signatures, n = note importante
import pathlib,json
R=pathlib.Path(__file__).resolve().parent.parent
NOM=('Nom et prénom','الاسم العائلي والشخصي');DN=('Date de naissance','تاريخ الازدياد');TEL=('Téléphone','الهاتف');CIN=('N° de pièce d’identité','رقم بطاقة الهوية');LIEN=('Lien avec l’enfant','العلاقة بالطفل');SERV=('Service','المصلحة');DATE=('Date','التاريخ')
ENF=('h','L’enfant','الطفل')
def f(*a): return ('f',[(x[0],x[1],w) for x,w in a])
FAIT=('s',[('Fait à, le','حرر بـ، بتاريخ'),('Signature','التوقيع')])
COP=[('Copie de ma pièce d’identité','نسخة من بطاقة هويتي'),('Document prouvant le lien avec l’enfant','وثيقة تثبت العلاقة بالطفل')]
# clé : (titre fr, titre ar, consigne fr, consigne ar, blocs, relecteurs, 1 si nouveau)
D={
'fiche-enfant':('Fiche de l’enfant pour les urgences','بطاقة معلومات الطفل للمستعجلات','Remplissez-la à l’avance. Gardez-la avec le carnet de santé.','املؤوها مسبقاً واحتفظوا بها مع الدفتر الصحي.',[
 ENF,f((NOM,4),(DN,2)),f((('Poids (kg)','الوزن (كلغ)'),2),(('Pesé le','تاريخ الوزن'),2),(('Langue parlée','اللغة'),2)),
 ('h','Personnes à prévenir','الأشخاص الواجب إخبارهم'),f((('Parent 1, téléphone','أحد الوالدين، الهاتف'),3),(('Parent 2, téléphone','الوالد الآخر، الهاتف'),3)),
 ('h','Allergies','الحساسية'),('c',[('Aucune connue','لا توجد'),('Médicament','دواء'),('Aliment','طعام'),('Autre','أخرى')],4),f((('À quoi, et quelle réaction ?','من ماذا، وما رد الفعل؟'),6)),
 ('h','Santé','الصحة'),f((('Maladies connues','الأمراض المعروفة'),3),(('Opérations et hospitalisations','العمليات والاستشفاءات'),3)),f((('Médecin traitant, téléphone','الطبيب المعالج، الهاتف'),3),(('Service qui suit l’enfant','المصلحة المتابعة للطفل'),3)),('c',[('Vaccins à jour','التلقيحات محينة'),('Carnet de santé joint','الدفتر الصحي مرفق')],2),
 ('h','Médicaments en cours','الأدوية الحالية'),('t',[('Nom','الاسم',3),('Dose','الجرعة',1.5),('Heures','الأوقات',1.5),('Dernière prise','آخر جرعة',1.5)],3),
 ('h','Aujourd’hui','اليوم'),f((('Que se passe-t-il ?','ماذا يحدث؟'),4),(('Depuis quand ?','منذ متى؟'),2)),f((('Température, heure','الحرارة والساعة'),3),(('Dernier repas ou biberon, heure','آخر وجبة أو رضعة والساعة'),3))],'Urgences pédiatriques',0),
'questions-consultation':('Préparer la consultation','التحضير للاستشارة','Écrivez avant de venir. Montrez la feuille au médecin.','اكتبوا قبل المجيء وأظهروا الورقة للطبيب.',[
 f((('Nom de l’enfant','اسم الطفل'),3),(('Service et médecin','المصلحة والطبيب'),2),(DATE,1)),
 ('h','Avant la consultation','قبل الاستشارة'),('z','Ce qui m’inquiète','ما يقلقني',2),f((('Depuis quand ?','منذ متى؟'),2),(('À quel moment ?','في أي وقت؟'),2),(('Ce qui soulage','ما يخفف'),2)),
 ('c',[('Mange moins','يأكل أقل'),('Dort mal','ينام بصعوبة'),('A mal','يشعر بألم'),('Manque l’école','يتغيب عن المدرسة')],4),
 ('z','Mes trois questions','أسئلتي الثلاثة',3),
 ('h','Pendant la consultation','أثناء الاستشارة'),('z','Ce que le médecin a dit','ما قاله الطبيب',3),
 ('h','Avant de partir, je sais','قبل المغادرة، أعرف'),('c',[('quel médicament donner, quand et combien de temps','أي دواء أعطي ومتى ولأي مدة'),('quel examen faire et où','أي فحص يجب إجراؤه وأين'),('quels signes doivent me faire revenir','العلامات التي تستوجب العودة'),('la date du prochain rendez-vous','تاريخ الموعد القادم')],2),f((('Prochain rendez-vous','الموعد القادم'),3),(('Téléphone du service','هاتف المصلحة'),3))],'Pédiatres',1),
'suivi-symptomes':('Carnet de surveillance à la maison','دفتر المراقبة في البيت','Notez ce que vous observez. Apportez la feuille au médecin.','سجلوا ما تلاحظونه وأحضروا الورقة إلى الطبيب.',[
 f((('Nom de l’enfant','اسم الطفل'),3),(('Ce que le médecin demande de surveiller','ما طلب الطبيب مراقبته'),3)),
 ('t',[('Date, heure','التاريخ والساعة',1.4),('Température','الحرارة',1.1),('Boit, mange','يشرب ويأكل',1.3),('Urines, selles','البول والبراز',1.3),('Vomit','يتقيأ',1),('Médicament donné','الدواء المعطى',1.7),('Autre remarque','ملاحظات',1.8)],13),
 ('n','Il respire mal, convulse, est difficile à réveiller ou ne boit plus : appelez le 141.','إذا كان يتنفس بصعوبة أو يتشنج أو يصعب إيقاظه أو لا يشرب: اتصلوا بالرقم 141.')],'Pédiatres, urgences',1),
'tableau-medicaments':('Tableau des médicaments','جدول الأدوية','Faites remplir les doses par le médecin, l’infirmier ou le pharmacien, d’après l’ordonnance.','اطلبوا من الطبيب أو الممرض أو الصيدلي كتابة الجرعات حسب الوصفة.',[
 f((('Nom de l’enfant','اسم الطفل'),3),(('Poids (kg)','الوزن (كلغ)'),1),(('Allergies','الحساسية'),2)),
 ('t',[('Médicament','الدواء',2.4),('Dose','الجرعة',1.3),('Matin','صباحاً',.9),('Midi','ظهراً',.9),('Soir','مساءً',.9),('Nuit','ليلاً',.9),('Avant ou après le repas','قبل أو بعد الأكل',1.5),('Jusqu’au','إلى غاية',1.1)],8),
 ('z','Consignes particulières','تعليمات خاصة',2),
 ('n','Ne changez pas la dose et n’arrêtez pas le traitement seuls. Dose oubliée ou doublée : demandez au médecin ou au pharmacien. Centre antipoison : 0801 000 180.','لا تغيروا الجرعة ولا توقفوا العلاج من تلقاء أنفسكم. عند نسيان جرعة أو مضاعفتها: اسألوا الطبيب أو الصيدلي. مركز محاربة التسمم: \u20660801 000 180\u2069.'),
 f((('Rempli par','عُبئ من طرف'),4),(DATE,2))],'Pharmacie, pédiatres',1),
'fiche-maladie':('Fiche d’urgence d’un enfant malade chronique','بطاقة استعجال لطفل مصاب بمرض مزمن','À remplir par le médecin. Une copie pour l’école, une pour la famille.','يملؤها الطبيب. نسخة للمدرسة ونسخة للأسرة.',[
 ENF,f((NOM,4),(DN,2)),f((('Maladie','المرض'),3),(('Médecin et service, téléphone','الطبيب والمصلحة، الهاتف'),3)),f((('Allergies','الحساسية'),3),(('Traitement de tous les jours','العلاج اليومي'),3)),
 ('h','Reconnaître la crise','التعرف على الأزمة'),('z','Signes habituels chez cet enfant','العلامات المعتادة عند هذا الطفل',2),
 ('h','Que faire, dans l’ordre','ما يجب فعله بالترتيب'),('t',[('Étape','المرحلة',.6),('Geste ou médicament prescrit','الإجراء أو الدواء الموصوف',3.5),('Dose et voie','الجرعة وطريقة الإعطاء',1.8)],3,1),
 ('z','À ne pas faire','ما يجب تجنبه',1),('z','Appeler le 141 si','اتصلوا بالرقم 141 إذا',1),
 ('h','Personnes à prévenir','الأشخاص الواجب إخبارهم'),f((('Parent 1, téléphone','أحد الوالدين، الهاتف'),3),(('Parent 2, téléphone','الوالد الآخر، الهاتف'),3)),
 ('s',[('Médecin : nom, cachet, date','الطبيب: الاسم والختم والتاريخ'),('Parent : signature','أحد الوالدين: التوقيع')])],'Neurologie, endocrinologie, pneumologie, cardiologie, hématologie',1),
'liste-hospitalisation':('Liste pour préparer l’hospitalisation','لائحة التحضير للاستشفاء','Cochez au fur et à mesure.','ضعوا علامة أمام كل عنصر جاهز.',[
 f((('Date et heure d’arrivée','تاريخ وساعة الوصول'),2),(SERV,2),(TEL,2)),f((('À jeun à partir de (écrit par l’équipe)','الصيام ابتداءً من (يكتبه الفريق)'),6)),
 ('h','Papiers','الوثائق'),('c',[('Ordonnance d’admission ou convocation','وصفة القبول أو الاستدعاء'),('Pièce d’identité du parent','بطاقة هوية أحد الوالدين'),('Document d’état civil de l’enfant','وثيقة الحالة المدنية للطفل'),('Carte ou attestation d’assurance','بطاقة أو شهادة التأمين'),('Carnet de santé','الدفتر الصحي'),('Analyses, radios, ordonnances','التحاليل والأشعة والوصفات')],2),
 ('h','Affaires de l’enfant','أغراض الطفل'),('c',[('Pyjama, sous-vêtements, chaussons','بيجاما وملابس داخلية وخف'),('Brosse à dents, savon, serviette','فرشاة أسنان وصابون ومنشفة'),('Couches et biberon pour un bébé','حفاضات ورضّاعة للرضيع'),('Jouet préféré, propre','لعبته المفضلة، نظيفة'),('Médicaments en cours','الأدوية الحالية'),('Affaires du parent qui reste','أغراض الوالد المرافق')],2),
 ('h','Je préviens l’équipe','أخبر الفريق'),('c',[('Fièvre, toux ou diarrhée récente','حمى أو سعال أو إسهال حديث'),('Contact avec une maladie contagieuse','مخالطة مرض معدٍ'),('Allergie','حساسية'),('Problème lors d’une anesthésie','مشكل أثناء تخدير سابق')],2),
 ('h','Je demande','أسأل عن'),('c',[('Qui peut rester la nuit','من يمكنه البقاء ليلاً'),('Les heures de visite','أوقات الزيارة'),('La durée prévue du séjour','المدة المتوقعة للإقامة'),('Les frais et la prise en charge','المصاريف والتكفل')],2)],'Admissions, chirurgie, anesthésie',0),
'autorisation-accompagner':('Autorisation d’accompagner l’enfant','ترخيص بمرافقة الطفل','Pour un proche qui vient à la consultation sans les parents.','لقريب يحضر إلى الاستشارة دون الوالدين.',[
 ('h','Je soussigné(e), père, mère ou représentant légal','أنا الموقع أسفله، الأب أو الأم أو الممثل القانوني'),f((NOM,4),(TEL,2)),f((CIN,3),(LIEN,3)),
 ('h','Autorise','أرخص للسيد(ة)'),f((NOM,4),(TEL,2)),f((CIN,3),(LIEN,3)),
 ('h','À accompagner mon enfant','بمرافقة طفلي'),f((NOM,4),(DN,2)),f((SERV,3),(('Le, ou du … au …','بتاريخ، أو من … إلى …'),3)),
 ('h','Pour','من أجل'),('c',[('une consultation','استشارة'),('une analyse ou une radio','تحليل أو أشعة'),('retirer un résultat','سحب نتيجة'),('une séance de soins','حصة علاج')],2),
 ('n','Cette feuille ne permet pas de consentir à une opération. Les parents restent joignables au téléphone.','لا تسمح هذه الورقة بالموافقة على عملية جراحية. يبقى الوالدان رهن الاتصال هاتفياً.'),
 ('h','Je joins','أرفق'),('c',[('Copie de ma pièce d’identité','نسخة من بطاقة هويتي'),('Copie de la pièce d’identité de l’accompagnant','نسخة من بطاقة هوية المرافق')],2),FAIT],'Direction, admissions',1),
'autorisation-sortie':('Autorisation de venir chercher l’enfant','ترخيص لشخص آخر بأخذ الطفل','À remettre au service avant la sortie.','يُسلم للمصلحة قبل الخروج.',[
 ('h','Je soussigné(e), père, mère ou représentant légal','أنا الموقع أسفله، الأب أو الأم أو الممثل القانوني'),f((NOM,4),(TEL,2)),f((CIN,3),(LIEN,3)),
 ('h','Autorise','أرخص للسيد(ة)'),f((NOM,4),(TEL,2)),f((CIN,3),(LIEN,3)),
 ('h','À venir chercher mon enfant à sa sortie','بأخذ طفلي عند خروجه'),f((NOM,4),(DN,2)),f((SERV,3),(('Date de sortie prévue','تاريخ الخروج المتوقع'),3)),
 ('h','Je joins','أرفق'),('c',[('Copie de ma pièce d’identité','نسخة من بطاقة هويتي'),('Copie de la pièce d’identité de cette personne','نسخة من بطاقة هوية هذا الشخص'),COP[1]],2),FAIT,
 ('h','Réservé au service','خاص بالمصلحة'),('c',[('Identité vérifiée','تم التحقق من الهوية'),('Parent joint au téléphone','تم الاتصال بأحد الوالدين')],2),f((('Nom de l’agent, date et heure','اسم الموظف والتاريخ والساعة'),6))],'Direction, admissions',0),
'retour-maison':('Fiche de retour à la maison','بطاقة العودة إلى البيت','Remplissez-la avec l’équipe avant de quitter l’hôpital.','املؤوها مع الفريق قبل مغادرة المستشفى.',[
 f((('Nom de l’enfant','اسم الطفل'),3),(SERV,2),(('Sortie le','تاريخ الخروج'),1)),('z','Pourquoi mon enfant a été soigné','سبب علاج طفلي',1),
 ('h','À la maison','في البيت'),f((('Repas et boissons','الأكل والشرب'),3),(('Bain et pansement','الاستحمام والضمادة'),3)),f((('Activité et sport','النشاط والرياضة'),3),(('Retour à l’école le','العودة إلى المدرسة بتاريخ'),3)),
 ('h','Signes qui doivent me faire revenir','علامات تستوجب العودة'),('z','Écrits par l’équipe pour cet enfant','يكتبها الفريق لهذا الطفل',3),
 ('n','Il respire mal, convulse ou est difficile à réveiller : appelez le 141.','إذا كان يتنفس بصعوبة أو يتشنج أو يصعب إيقاظه: اتصلوا بالرقم 141.'),
 ('h','J’ai reçu','تسلمت'),('c',[('L’ordonnance expliquée','الوصفة مع الشرح'),('Le compte rendu','التقرير الطبي'),('Le rendez-vous de contrôle','موعد المراقبة'),('Le certificat pour l’école','شهادة للمدرسة')],2),
 f((('Rendez-vous de contrôle','موعد المراقبة'),3),(('Question : numéro et heures','للأسئلة: الرقم والأوقات'),3)),('s',[('Nom du soignant','اسم مقدم العلاج'),('Nom du parent','اسم الوالد')])],'Pédiatres, chirurgie, soins infirmiers',1),
'demande-dossier':('Demande de dossier médical ou de certificat','طلب الملف الطبي أو شهادة','À l’attention de la direction de l’Hôpital d’Enfants de Rabat.','إلى إدارة مستشفى الأطفال بالرباط.',[
 ('h','Demandeur : père, mère ou représentant légal','صاحب الطلب: الأب أو الأم أو الممثل القانوني'),f((NOM,4),(TEL,2)),f((CIN,3),(LIEN,3)),
 ENF,f((NOM,4),(DN,2)),f((SERV,2),(('Dates du séjour ou de la consultation','تواريخ الإقامة أو الاستشارة'),2),(('N° de dossier, si connu','رقم الملف إن كان معروفاً'),2)),
 ('h','Je demande','أطلب'),('c',[('un résumé du dossier médical','ملخصاً للملف الطبي'),('une copie du dossier médical','نسخة من الملف الطبي'),('un compte rendu d’hospitalisation ou d’opération','تقرير الاستشفاء أو العملية'),('les images de radiologie','صور الأشعة'),('un certificat médical','شهادة طبية'),('une attestation de présence (école, employeur)','شهادة حضور (المدرسة، المشغل)')],2),
 ('z','Usage prévu et précisions','الغرض والتوضيحات',2),('h','Je joins','أرفق'),('c',COP,2),FAIT,
 ('h','Réservé à l’hôpital','خاص بالمستشفى'),f((('Reçu le, par','استُلم بتاريخ، من طرف'),3),(('À retirer le, où','يُسحب بتاريخ، أين'),3))],'Archives médicales, direction',0),
'suivi-frais':('Suivi des papiers et des frais','تتبع الوثائق والمصاريف','Gardez cette feuille avec les reçus.','احتفظوا بهذه الورقة مع الوصولات.',[
 f((('Nom de l’enfant','اسم الطفل'),3),(('Caisse ou assurance','الصندوق أو التأمين'),3)),
 ('t',[('Date','التاريخ',1),('Soin ou médicament','العلاج أو الدواء',2.4),('Montant (DH)','المبلغ (درهم)',1.1),('Reçu gardé','الوصل محفوظ',1),('Envoyé le','أُرسل بتاريخ',1.1),('Remboursé (DH)','المسترجع (درهم)',1.2)],11),
 ('h','Avant d’envoyer un dossier','قبل إرسال الملف'),('c',[('Ordonnance','الوصفة'),('Feuille de soins signée et cachetée','ورقة العلاج موقعة ومختومة'),('Reçus ou factures','الوصولات أو الفواتير'),('Copie gardée à la maison','نسخة محفوظة في البيت')],2)],'Admissions, facturation',1),
'preparer-reclamation':('Préparer une réclamation ou une suggestion','تحضير شكاية أو اقتراح','Cette feuille vous aide à écrire sur Chikaya Santé ou à parler au service.','تساعدكم هذه الورقة على الكتابة في «شكاية الصحة» أو التحدث مع المصلحة.',[
 ('c',[('Réclamation','شكاية'),('Suggestion','اقتراح'),('Remerciement','شكر')],3),f((('Date et heure des faits','تاريخ وساعة الوقائع'),3),(('Service ou lieu','المصلحة أو المكان'),3)),
 ('h','Sujet','الموضوع'),('c',[('Attente','الانتظار'),('Accueil','الاستقبال'),('Soins','العلاج'),('Information','المعلومات'),('Propreté, locaux','النظافة والمرافق'),('Frais, papiers','المصاريف والوثائق')],3),
 ('z','Ce qui s’est passé, dans l’ordre','ما حدث بالترتيب',5),('z','Ce que j’ai déjà fait, à qui j’ai parlé','ما قمت به ومع من تحدثت',2),('z','Ce que je demande','ما أطلبه',2),
 f((('N° de suivi Chikaya Santé','رقم تتبع شكاية الصحة'),3),(('Réponse reçue le','تاريخ الجواب'),3)),
 ('n','N’écrivez pas le nom d’autres patients. Un enfant en danger ne doit pas attendre : appelez le 141.','لا تكتبوا أسماء مرضى آخرين. الطفل في خطر لا ينتظر: اتصلوا بالرقم 141.')],'Direction',1),
}
def b(a,c,t='span'): return f'<{t} class="d"><bdi lang="fr">{a}</bdi><bdi lang="ar" dir="rtl">{c}</bdi></{t}>'
def rendu(o):
    k=o[0]
    if k=='h':return b(o[1],o[2],'h2')
    if k=='n':return b(o[1],o[2],'p').replace('class="d"','class="d n"')
    if k=='f':return '<div class="f">'+''.join(f'<div style="grid-column:span {w}">{b(x,y)}<i></i></div>' for x,y,w in o[1])+'</div>'
    if k=='c':return f'<ul style="grid-template-columns:repeat({o[2]},1fr)">'+''.join(f'<li><b></b>{b(x,y)}</li>' for x,y in o[1])+'</ul>'
    if k=='z':return f'<div class="z">{b(o[1],o[2])}'+'<i></i>'*o[3]+'</div>'
    if k=='s':return '<div class="f s">'+''.join(f'<div style="grid-column:span 3">{b(x,y)}<i></i></div>' for x,y in o[1])+'</div>'
    if k=='t':
        tot=sum(c[2] for c in o[1])
        return '<table><thead><tr>'+''.join(f'<th style="width:{c[2]/tot*100:.1f}%">{c[0]}<bdi lang="ar" dir="rtl">{c[1]}</bdi></th>' for c in o[1])+'</tr></thead><tbody>'+''.join('<tr>'+''.join(f'<td>{r+1 if len(o)>3 and i==0 else ""}</td>' for i,_ in enumerate(o[1]))+'</tr>' for r in range(o[2]))+'</tbody></table>'
F=(R/'assets/fonts').as_uri()
CSS=''.join(f"@font-face{{font-family:R;src:url({F}/readex-pro-{a}-wght-normal.woff2);font-weight:160 700;unicode-range:{u}}}" for a,u in(('arabic','U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFC'),('latin','U+0000-00FF,U+0152-0153,U+2000-206F')))+'''
@page{size:A4;margin:12mm 14mm 11mm}*{box-sizing:border-box}html,body{height:272mm}body{--k:1;font:300 10pt/1.3 R;color:#113d52;margin:0;display:flex;flex-direction:column}
header{border-top:5px solid #187a5c;padding-top:7px;margin-bottom:5px}h1{margin:0;font-size:15pt;font-weight:600;line-height:1.25}header p{margin:3px 0 0}
.d{display:flex;justify-content:space-between;gap:10px}.d bdi[dir]{text-align:right}h2{font-size:10.5pt;font-weight:600;margin:9px 0 5px;background:#eaf5f0;border-radius:4px;padding:3px 8px}
.f{display:grid;grid-template-columns:repeat(6,1fr);gap:5px 9px;margin:4px 0}.f .d{font-size:8.5pt}.f i{display:block;border:1px solid #7d9aa5;border-radius:4px;height:calc(8mm*var(--k));margin-top:auto}.f>div{display:flex;flex-direction:column}.s i{height:calc(15mm*var(--k))}
.z{margin:5px 0}.z .d{font-size:9pt;font-weight:400}.z i{display:block;border-bottom:1px solid #7d9aa5;height:calc(7.6mm*var(--k))}
ul{list-style:none;display:grid;gap:3px 18px;margin:4px 0;padding:0}li{display:flex;gap:8px;align-items:center;min-height:calc(6mm*var(--k))}li .d{flex:1}li b{width:4mm;height:4mm;border:1.4px solid #113d52;border-radius:2px;flex:none}
table{width:100%;border-collapse:collapse;margin:5px 0;table-layout:fixed}th{font-size:8.5pt;font-weight:500;background:#eaf5f0;padding:3px;vertical-align:top}th bdi{display:block}th,td{border:1px solid #7d9aa5;text-align:center}td{height:calc(8.4mm*var(--k))}
.n{border-inline-start:4px solid #c41e30;background:#fdf0f1;margin:7px 0;padding:6px 10px;font-weight:400;gap:18px}.n bdi{flex:1}footer{margin-top:auto;border-top:1px solid #cde0d9;padding-top:5px;font-size:8pt}footer .d{gap:20px}footer bdi{flex:1}'''
if __name__=='__main__':
    from playwright.sync_api import sync_playwright
    (R/'source/modeles.json').write_text(json.dumps({k:[v[0],v[1]] for k,v in D.items()},ensure_ascii=False,indent=1),encoding='utf8')
    for o in (R/'documents').glob('*.pdf'):
        if o.stem!='plan-patient':o.unlink()
    with sync_playwright() as p:
        g=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for k,v in D.items():
            fo=b('Modèle d’aide, non officiel, en attente de validation. L’hôpital peut demander son propre formulaire. Ne l’envoyez pas par internet. Urgence : 141.','نموذج للمساعدة، غير رسمي وفي انتظار المصادقة. قد يطلب المستشفى مطبوعه الخاص. لا ترسلوه عبر الإنترنت. المستعجلات: 141.','div')
            t=R/f'documents/_{k}.html';t.write_text(f'<!doctype html><html lang="fr"><meta charset="utf-8"><title>{v[0]} / {v[1]}</title><style>{CSS}</style><header>{b(v[0],v[1],"h1")}{b(v[2],v[3],"p")}</header>{"".join(map(rendu,v[4]))}<footer>{fo}</footer></html>',encoding='utf8')
            q=g.new_page();q.goto(t.as_uri());q.set_viewport_size({'width':688,'height':1000});q.emulate_media(media='print');q.evaluate('document.fonts.ready');z=q.evaluate('''()=>{const b=document.body,f=document.querySelector('footer'),H=b.clientHeight;let k=.9;const bas=()=>{f.style.marginTop='8px';const r=f.getBoundingClientRect().bottom;f.style.marginTop='';return r};while(k<1.5){b.style.setProperty('--k',k+.02);if(bas()>H-4)break;k+=.02}b.style.setProperty('--k',k);return [k,bas(),H]}''');print(k,z);q.pdf(path=str(R/f'documents/{k}.pdf'),prefer_css_page_size=True,print_background=True,tagged=True);q.close();t.unlink()
        g.close()
