// CONTENU DU SITE. Chaque texte est [français, arabe]. Après modification : node source/build.mjs
export const site = {
  tel: '05 37 67 64 64', telLien: '+212537676464',
  carte: 'https://www.openstreetmap.org/?mlat=33.98645&mlon=-6.85420#map=17/33.98645/-6.85420',
  chikaya: 'https://www.chikayasante.ma',
  majFr: '24 décembre 2026', majAr: '24 دجنبر 2026',
};

// ok: true = service mentionné par une source publique ; false = à confirmer par la direction
export const services = [
  { id:'urgences', cat:'urg', ok:true, n:['Urgences pédiatriques','المستعجلات الطبية للأطفال'],
    r:['Accueil et prise en charge des enfants dont l’état ne peut pas attendre : gêne respiratoire, convulsions, forte fièvre du nourrisson, déshydratation, intoxication.','استقبال الأطفال الذين لا تحتمل حالتهم الانتظار والتكفل بهم: صعوبة التنفس، التشنجات، الحمى الشديدة لدى الرضيع، الجفاف، التسمم.'],
    a:['Directement, sans rendez-vous.','مباشرة، دون موعد.'], d:['Carnet de santé, médicaments en cours, pièce d’identité du parent. Ne retardez jamais la venue pour un papier manquant.','الدفتر الصحي، الأدوية الحالية، بطاقة هوية أحد الوالدين. لا تؤخروا المجيء أبداً بسبب وثيقة ناقصة.'] },
  { id:'urgences-chirurgicales', cat:'urg', ok:true, n:['Urgences chirurgicales pédiatriques','المستعجلات الجراحية للأطفال'],
    r:['Prise en charge des blessures, fractures, brûlures et douleurs du ventre qui peuvent nécessiter une opération.','التكفل بالجروح والكسور والحروق وآلام البطن التي قد تتطلب عملية جراحية.'],
    a:['Directement, sans rendez-vous.','مباشرة، دون موعد.'], d:['Gardez l’enfant à jeun jusqu’à l’avis du médecin si une opération est possible. Apportez les radios déjà faites.','أبقوا الطفل صائماً إلى حين رأي الطبيب إذا كانت العملية محتملة. أحضروا صور الأشعة المنجزة سابقاً.'] },
  { id:'reanimation', cat:'urg', ok:true, n:['Réanimation pédiatrique','إنعاش الأطفال'],
    r:['Surveillance continue et soins intensifs pour les enfants dont les fonctions vitales sont menacées.','مراقبة مستمرة وعناية مركزة للأطفال الذين تكون وظائفهم الحيوية مهددة.'],
    a:['Sur décision médicale uniquement.','بقرار طبي فقط.'], d:['Les visites sont encadrées : demandez les consignes à l’équipe du service.','الزيارات منظمة: اطلبوا التعليمات من فريق المصلحة.'] },
  { id:'neonatologie', cat:'med', ok:true, n:['Néonatologie et nutrition','طب حديثي الولادة والتغذية'],
    r:['Soins aux nouveau-nés malades ou prématurés. Le service a été érigé en centre national de référence en néonatologie et en nutrition.','رعاية حديثي الولادة المرضى أو الخدج. وقد أُحدث بالمصلحة مركز وطني مرجعي في طب حديثي الولادة والتغذية.'],
    a:['Orientation par la maternité, un médecin ou les urgences.','بتوجيه من مصلحة الولادة أو طبيب أو المستعجلات.'], d:['Carnet de santé, compte rendu d’accouchement, lettre du médecin.','الدفتر الصحي، تقرير الولادة، رسالة الطبيب.'] },
  { id:'pediatrie', cat:'med', ok:true, n:['Services de pédiatrie','مصالح طب الأطفال'],
    r:['Diagnostic, hospitalisation et suivi des maladies de l’enfant, courantes ou complexes. Les spécialités sont réparties entre plusieurs services.','تشخيص أمراض الأطفال الشائعة والمعقدة والاستشفاء والتتبع. تتوزع التخصصات بين عدة مصالح.'],
    a:['Consultation sur rendez-vous, avec une lettre d’orientation, ou depuis les urgences.','استشارة بموعد مع رسالة توجيه، أو عبر المستعجلات.'], d:['Carnet de santé, lettre du médecin, analyses et ordonnances récentes.','الدفتر الصحي، رسالة الطبيب، التحاليل والوصفات الأخيرة.'] },
  { id:'hemato-oncologie', cat:'med', ok:true, n:['Hématologie et oncologie pédiatrique','أمراض الدم والسرطان لدى الأطفال'],
    r:['Diagnostic, traitement et suivi des cancers de l’enfant et des maladies du sang, comme la thalassémie, la drépanocytose ou l’hémophilie. Le service dispose de son propre bâtiment.','تشخيص وعلاج وتتبع سرطانات الأطفال وأمراض الدم مثل الثلاسيميا وفقر الدم المنجلي والهيموفيليا. تتوفر المصلحة على بناية خاصة بها.'],
    a:['Sur orientation médicale.','بتوجيه طبي.'], d:['Dossier médical complet, lettre du médecin, résultats d’analyses et d’imagerie.','الملف الطبي الكامل، رسالة الطبيب، نتائج التحاليل والتصوير.'] },
  { id:'education-diabete', cat:'med', ok:true, n:['Éducation thérapeutique — diabète','التربية العلاجية — داء السكري'],
    r:['Apprentissage pour les enfants diabétiques et leurs parents : comprendre la maladie, le traitement et la vie quotidienne. Centre inauguré en décembre 2024.','تكوين الأطفال المصابين بالسكري وآبائهم: فهم المرض والعلاج والحياة اليومية. افتُتح المركز في دجنبر 2024.'],
    a:['Proposé par l’équipe qui suit l’enfant.','باقتراح من الفريق الذي يتابع الطفل.'], d:['Carnet de suivi du diabète et ordonnance en cours.','دفتر تتبع السكري والوصفة الحالية.'] },
  { id:'chirurgie-viscerale', cat:'chir', ok:true, n:['Chirurgie viscérale pédiatrique','جراحة الأحشاء للأطفال'],
    r:['Opérations du ventre et du thorax, et chirurgie des malformations du nouveau-né.','عمليات البطن والصدر وجراحة التشوهات لدى حديثي الولادة.'],
    a:['Consultation sur rendez-vous ou depuis les urgences.','استشارة بموعد أو عبر المستعجلات.'], d:['Lettre du médecin, échographies et radios.','رسالة الطبيب، صور الأشعة والفحص بالصدى.'] },
  { id:'orthopedie', cat:'chir', ok:true, n:['Orthopédie et traumatologie pédiatriques','جراحة العظام والمفاصل للأطفال'],
    r:['Fractures, malformations et maladies des os et des articulations.','الكسور والتشوهات وأمراض العظام والمفاصل.'],
    a:['Consultation sur rendez-vous ou depuis les urgences chirurgicales.','استشارة بموعد أو عبر المستعجلات الجراحية.'], d:['Radios sur film ou CD, lettre du médecin.','صور الأشعة على فيلم أو قرص، رسالة الطبيب.'] },
  { id:'orl', cat:'chir', ok:true, n:['ORL pédiatrique','أمراض الأنف والأذن والحنجرة للأطفال'],
    r:['Maladies et opérations des oreilles, du nez et de la gorge.','أمراض وعمليات الأذن والأنف والحنجرة.'],
    a:['Consultation sur rendez-vous.','استشارة بموعد.'], d:['Lettre du médecin, tests d’audition si déjà faits.','رسالة الطبيب، فحوص السمع إن وُجدت.'] },
  { id:'prelevements', cat:'exam', ok:true, n:['Prélèvements et analyses','أخذ العينات والتحاليل'],
    r:['Prises de sang et autres analyses demandées par le médecin. Nouvelle unité inaugurée en octobre 2022.','أخذ عينات الدم وباقي التحاليل التي يطلبها الطبيب. افتُتحت الوحدة الجديدة في أكتوبر 2022.'],
    a:['Avec une ordonnance.','بوصفة طبية.'], d:['Ordonnance, pièce d’identité. Demandez avant si l’enfant doit être à jeun.','الوصفة، بطاقة الهوية. اسألوا مسبقاً هل يجب أن يكون الطفل صائماً.'] },
  { id:'radiologie', cat:'exam', ok:false, n:['Radiologie','الأشعة'],
    r:['Radiographies, échographies et autres examens d’imagerie demandés par le médecin.','التصوير بالأشعة والصدى وباقي فحوص التصوير التي يطلبها الطبيب.'],
    a:['Avec une demande médicale.','بطلب طبي.'], d:['Demande du médecin et anciens clichés.','طلب الطبيب والصور السابقة.'] },
  { id:'reeducation', cat:'exam', ok:true, n:['Centre Zahra de rééducation','مركز زهرة للترويض'],
    r:['Rééducation et suivi des enfants après leur hospitalisation, sans rester à l’hôpital. Centre inauguré en mai 2024.','ترويض الأطفال وتتبعهم بعد الاستشفاء دون المبيت بالمستشفى. افتُتح المركز في ماي 2024.'],
    a:['Sur prescription du médecin qui suit l’enfant.','بوصفة من الطبيب الذي يتابع الطفل.'], d:['Ordonnance, compte rendu d’hospitalisation.','الوصفة، تقرير الاستشفاء.'] },
];
export const cats = {
  urg:['Urgences et réanimation','المستعجلات والإنعاش'], med:['Médecine de l’enfant','طب الأطفال'],
  chir:['Chirurgie','الجراحة'], exam:['Examens et rééducation','الفحوص والترويض'],
};

export const signes = [
  [['Respiration','التنفس'], [
    ['Il respire très vite, difficilement ou avec un bruit inhabituel','يتنفس بسرعة كبيرة أو بصعوبة أو بصوت غير معتاد'],
    ['Ses lèvres ou son visage deviennent bleus ou gris','تزرقّ شفتاه أو وجهه أو يصبح لونه رمادياً'],
    ['Il s’étouffe ou a avalé un objet','يختنق أو ابتلع جسماً غريباً']]],
  [['Conscience','الوعي'], [
    ['Il fait ou vient de faire des convulsions','يعاني أو عانى للتو من تشنجات'],
    ['Il est inconscient, très endormi ou difficile à réveiller','فاقد الوعي أو شديد النعاس أو يصعب إيقاظه'],
    ['Il a reçu un coup à la tête, puis vomit, somnole ou a perdu connaissance','تلقى ضربة على الرأس ثم تقيأ أو نعس أو فقد الوعي']]],
  [['Fièvre et boisson','الحمى والشرب'], [
    ['Il a moins de 3 mois et 38 °C ou plus','عمره أقل من 3 أشهر وحرارته 38 درجة أو أكثر'],
    ['Il ne peut plus boire ou téter, ou vomit tout','لا يستطيع الشرب أو الرضاعة، أو يتقيأ كل شيء'],
    ['Il a la bouche sèche, les yeux creux ou n’urine presque plus','فمه جاف أو عيناه غائرتان أو يكاد لا يتبول'],
    ['Il a de la fièvre avec des taches rouges ou violettes qui ne s’effacent pas quand on appuie','لديه حمى مع بقع حمراء أو بنفسجية لا تختفي عند الضغط عليها']]],
  [['Accidents','الحوادث'], [
    ['Il a pu avaler un médicament, un produit ménager ou une plante','ربما ابتلع دواءً أو مادة منزلية أو نبتة'],
    ['Il a été piqué par un scorpion ou mordu par un serpent','لدغته عقرب أو عضته أفعى'],
    ['Il saigne beaucoup, a une brûlure étendue ou un membre déformé','ينزف بشدة أو لديه حرق واسع أو طرف مشوه']]],
];

export const faq = [
  ['rdv',['Rendez-vous','المواعيد'],[
    [['Comment prendre un rendez-vous ?','كيف آخذ موعداً؟'],['Présentez-vous au bureau des rendez-vous avec la lettre du médecin, ou appelez le standard. Les horaires du bureau seront publiés ici après confirmation.','توجهوا إلى مكتب المواعيد مع رسالة الطبيب، أو اتصلوا بالاستقبال. ستُنشر أوقات عمل المكتب هنا بعد تأكيدها.']],
    [['Faut-il une lettre d’un médecin ?','هل يجب إحضار رسالة طبيب؟'],['Pour une consultation spécialisée, oui, apportez-la. Pour une urgence, non : venez directement.','بالنسبة للاستشارة المتخصصة نعم، أحضروها. أما في الحالات المستعجلة فلا: تعالوا مباشرة.']],
    [['Je ne peux pas venir au rendez-vous. Que faire ?','لا أستطيع الحضور في الموعد، ماذا أفعل؟'],['Appelez dès que possible pour le reporter. La place pourra servir à un autre enfant.','اتصلوا في أقرب وقت لتأجيله، فقد يستفيد طفل آخر من المكان.']]]],
  ['pap',['Papiers et frais','الوثائق والمصاريف'],[
    [['Quels papiers apporter ?','ما الوثائق المطلوبة؟'],['La pièce d’identité du parent, un document d’état civil de l’enfant, son carnet de santé, la carte ou l’attestation d’assurance maladie et la lettre du médecin.','بطاقة هوية أحد الوالدين، وثيقة الحالة المدنية للطفل، دفتره الصحي، بطاقة أو شهادة التأمين الصحي، ورسالة الطبيب.']],
    [['Mon assurance prend-elle en charge les soins ?','هل يغطي تأميني العلاجات؟'],['Cela dépend de votre régime et du soin. Posez la question au bureau des admissions avant les soins programmés.','يتوقف ذلك على نظام تأمينكم ونوع العلاج. اسألوا مكتب القبول قبل العلاجات المبرمجة.']],
    [['Et si je n’ai pas tous les papiers en urgence ?','وإذا لم تكن لدي كل الوثائق في حالة مستعجلة؟'],['Venez quand même. Les soins urgents passent avant les papiers.','تعالوا رغم ذلك. العلاج المستعجل يسبق الوثائق.']]]],
  ['hosp',['Hospitalisation','الاستشفاء'],[
    [['Un parent peut-il rester avec l’enfant ?','هل يمكن لأحد الوالدين البقاء مع الطفل؟'],['Les règles changent selon le service et l’âge de l’enfant. Demandez au service dès l’admission.','تختلف القواعد حسب المصلحة وعمر الطفل. اسألوا المصلحة عند القبول.']],
    [['Quelles sont les heures de visite ?','ما هي أوقات الزيارة؟'],['Elles seront publiées ici après confirmation par la direction. En attendant, appelez le standard.','ستُنشر هنا بعد تأكيدها من الإدارة. في انتظار ذلك، اتصلوا بالاستقبال.']],
    [['Puis-je apporter à manger ?','هل يمكنني إحضار الطعام؟'],['Demandez d’abord à l’équipe : certains enfants doivent rester à jeun ou suivre un régime.','اسألوا الفريق أولاً: بعض الأطفال يجب أن يبقوا صائمين أو يتبعوا حمية.']]]],
  ['res',['Résultats et dossier','النتائج والملف'],[
    [['Comment récupérer des résultats ?','كيف أحصل على النتائج؟'],['Auprès de l’unité qui a fait l’examen, avec le reçu et votre pièce d’identité. Ce site n’affiche aucun résultat.','من الوحدة التي أجرت الفحص، مع الوصل وبطاقة الهوية. هذا الموقع لا يعرض أي نتائج.']],
    [['Comment demander le dossier médical ?','كيف أطلب الملف الطبي؟'],['Le parent ou le tuteur fait la demande auprès du service ou de l’administration, avec sa pièce d’identité.','يقدم الوالد أو الوصي الطلب لدى المصلحة أو الإدارة مع بطاقة هويته.']]]],
  ['rec',['Réclamation','الشكايات'],[
    [['Comment déposer une réclamation ?','كيف أقدم شكاية؟'],['Parlez-en d’abord au responsable du service si c’est possible. Vous pouvez aussi utiliser la plateforme nationale Chikaya Santé, dont le lien se trouve sur la page Contact.','تحدثوا أولاً مع مسؤول المصلحة إن أمكن. يمكنكم أيضاً استعمال المنصة الوطنية «شكاية الصحة»، ورابطها في صفحة الاتصال.']]]],
];

export const actus = [
  ['2026-04-13',['Réclamations : une plateforme nationale rénovée','الشكايات: منصة وطنية محدثة'],['Le ministère de la Santé a lancé la nouvelle version de Chikaya Santé pour recevoir et suivre les réclamations sur les soins.','أطلقت وزارة الصحة النسخة الجديدة من منصة «شكاية الصحة» لتلقي وتتبع الشكايات المتعلقة بالعلاجات.'],'Médias24','https://medias24.com/2026/04/13/chikaya-la-version-actualisee-de-la-plateforme-numerique-lancee-par-le-ministere-de-la-sante-1659019/'],
  ['2024-12-10',['Un centre pour apprendre à vivre avec le diabète','مركز لتعلم التعايش مع السكري'],['Un centre d’éducation thérapeutique destiné aux enfants diabétiques a ouvert à l’Hôpital des Enfants.','افتُتح بمستشفى الأطفال مركز للتربية العلاجية موجه للأطفال المصابين بالسكري.'],'Médias24','https://medias24.com/sujet/enfants-et-adolescents/'],
  ['2024-05-20',['Ouverture du centre Zahra de rééducation','افتتاح مركز زهرة للترويض'],['Le centre accompagne les enfants après l’hospitalisation, en consultation de jour.','يواكب المركز الأطفال بعد الاستشفاء عبر استشارات نهارية.'],'Médias24','https://medias24.com/2024/05/20/inauguration-du-centre-zahra-de-reeducation-des-enfants-au-chu-ibn-sina-de-rabat/'],
  ['2022-10-07',['Une nouvelle unité de prélèvements et d’analyses','وحدة جديدة لأخذ العينات والتحاليل'],['L’unité doit améliorer l’accueil des familles venues pour des analyses.','تهدف الوحدة إلى تحسين استقبال الأسر القادمة لإجراء التحاليل.'],'Le360','https://fr.le360.ma/societe/lhopital-des-enfants-ibn-sina-de-rabat-se-dote-dune-nouvelle-unite-de-prelevements-et-danalyses-268228/'],
];
