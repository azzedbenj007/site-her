// TEXTES FIXES, volontairement hors du Google Sheet : numéros d'urgence et signes d'alerte
// ne changent qu'après validation médicale. Chaque texte est [français, arabe].
export const site = {
gps: ['33.98645', '-6.85420'], // secours si la feuille ne donne pas de point valide
  chikaya: 'https://www.chikayasante.ma',
};
export const cats = {
  urg:['Urgences et réanimation','المستعجلات والإنعاش'], med:['Médecine de l’enfant','طب الأطفال'],
  chir:['Chirurgie','الجراحة'], exam:['Examens et rééducation','الفحوص والترويض'],
};
export const sujets = {
  rdv:['Rendez-vous','المواعيد'], pap:['Papiers et frais','الوثائق والمصاريف'], hosp:['Hospitalisation','الاستشفاء'],
  res:['Résultats et dossier','النتائج والملف'], rec:['Réclamation','الشكايات'],
};
// SIGNES D'ALERTE : [français, arabe, conduite proposée (141 | urg), source, spécialité à consulter, 1 = ajouté le 31/12/2026]. À FAIRE VALIDER.
// Sources : OMS (PCIME, enfant malade), NHS, ERC 2025, CAPM (antipoison du Maroc). « ? » = source à préciser par le relecteur.
export const signes = [
  [['Respiration','التنفس'], [
    ['Il respire très vite, difficilement ou avec un bruit inhabituel','يتنفس بسرعة كبيرة أو بصعوبة أو بصوت غير معتاد','141','OMS','Urgences, pneumologie'],
    ['Ses lèvres ou son visage deviennent bleus ou gris','تزرقّ شفتاه أو وجهه أو يصبح لونه رمادياً','141','NHS','Urgences, cardiologie'],
    ['Il s’étouffe ou a avalé un objet','يختنق أو ابتلع جسماً غريباً','141','ERC 2025','Urgences, ORL'],
    ['Sa peau se creuse entre les côtes ou au cou, ses narines battent ou il gémit en respirant','ينكمش الجلد بين أضلاعه أو في عنقه، أو تتسع فتحتا أنفه، أو يئن أثناء التنفس','141','OMS','Urgences, pneumologie',1],
    ['Il s’arrête de respirer par moments','يتوقف تنفسه من حين لآخر','141','OMS, NHS','Urgences, néonatologie',1],
    ['Il fait un bruit aigu en inspirant, même au repos','يصدر صوتاً حاداً عند الشهيق حتى وهو مرتاح','141','OMS','Urgences, ORL',1],
    ['Il est trop essoufflé pour parler, boire ou téter','ضيق تنفسه يمنعه من الكلام أو الشرب أو الرضاعة','141','OMS','Urgences, pneumologie',1],
    ['Son visage, ses lèvres ou sa langue gonflent, ou il respire mal avec des plaques sur la peau','يتورم وجهه أو شفتاه أو لسانه، أو يتنفس بصعوبة مع ظهور بقع على الجلد','141','ERC 2025','Urgences, allergologie',1]]],
  [['Conscience et cerveau','الوعي والدماغ'], [
    ['Il fait ou vient de faire des convulsions','يعاني أو عانى للتو من تشنجات','141','OMS, NHS','Urgences, neurologie'],
    ['Il est inconscient, très endormi ou difficile à réveiller','فاقد الوعي أو شديد النعاس أو يصعب إيقاظه','141','OMS','Urgences, réanimation'],
    ['Il a reçu un coup à la tête, puis vomit, somnole ou a perdu connaissance','تلقى ضربة على الرأس ثم تقيأ أو نعس أو فقد الوعي','141','NHS','Urgences chirurgicales'],
    ['Il est tout mou, confus ou ne réagit pas comme d’habitude','جسمه رخو أو هو مشوش أو لا يتفاعل كعادته','141','NHS','Urgences, neurologie',1],
    ['Il pleure sans arrêt ou avec un cri inhabituel, et rien ne le calme','يبكي دون توقف أو بصراخ غير معتاد ولا شيء يهدئه','urg','NHS','Urgences',1],
    ['Il a la nuque raide, un mal de tête très fort ou ne supporte pas la lumière','رقبته متصلبة أو لديه صداع شديد أو لا يتحمل الضوء','141','NHS','Urgences, neurologie',1],
    ['Chez un bébé, la partie molle du dessus de la tête (fontanelle) est bombée','لدى الرضيع، المنطقة اللينة أعلى الرأس (اليافوخ) منتفخة','141','OMS','Urgences, neurologie',1],
    ['Tout à coup, un côté du visage ou du corps devient faible, ou il parle ou marche mal','فجأة يضعف جانب من وجهه أو جسمه، أو يتكلم أو يمشي بصعوبة','141','ERC 2025, NHS','Urgences, neurologie',1]]],
  [['Fièvre et peau','الحمى والجلد'], [
    ['Il a moins de 3 mois et 38 °C ou plus','عمره أقل من 3 أشهر وحرارته 38 درجة أو أكثر','urg','OMS, NHS','Urgences, néonatologie'],
    ['Il a de la fièvre avec des taches rouges ou violettes qui ne s’effacent pas quand on appuie','لديه حمى مع بقع حمراء أو بنفسجية لا تختفي عند الضغط عليها','141','NHS','Urgences, infectiologie'],
    ['Il a de 3 à 6 mois et 39 °C ou plus','عمره بين 3 و6 أشهر وحرارته 39 درجة أو أكثر','urg','NHS','Urgences',1],
    ['Il est très pâle, sa peau est marbrée ou anormalement froide','شاحب جداً، أو جلده مرقط أو بارد بشكل غير عادي','141','NHS','Urgences, réanimation',1],
    ['Il a 38 °C ou plus et suit une chimiothérapie, ou a une maladie du sang ou des défenses','حرارته 38 درجة أو أكثر وهو يخضع للعلاج الكيميائي أو مصاب بمرض في الدم أو المناعة','urg','?','Hématologie et oncologie',1]]],
  [['Boisson, ventre et urines','الشرب والبطن والبول'], [
    ['Il ne peut plus boire ou téter, ou vomit tout','لا يستطيع الشرب أو الرضاعة، أو يتقيأ كل شيء','urg','OMS','Urgences, gastro-entérologie'],
    ['Il a la bouche sèche, les yeux creux ou n’urine presque plus','فمه جاف أو عيناه غائرتان أو يكاد لا يتبول','urg','OMS','Urgences, gastro-entérologie'],
    ['Il vomit vert, du sang ou un liquide qui ressemble à du marc de café','يتقيأ سائلاً أخضر أو دماً أو سائلاً يشبه بقايا القهوة','141','NHS','Chirurgie viscérale',1],
    ['Il a du sang dans les selles, ou des selles noires et collantes','يوجد دم في برازه، أو برازه أسود ولزج','urg','NHS, OMS','Gastro-entérologie, chirurgie viscérale',1],
    ['Il a très mal au ventre tout à coup, ou son ventre est dur et gonflé','لديه ألم بطن شديد ومفاجئ، أو بطنه صلب ومنتفخ','urg','NHS','Chirurgie viscérale',1],
    ['Un testicule devient tout à coup douloureux ou gonflé','ألم أو تورم مفاجئ في إحدى الخصيتين','urg','?','Chirurgie viscérale',1],
    ['Il boit et urine beaucoup, maigrit, puis vomit, respire vite ou a une haleine de fruit','يشرب ويتبول كثيراً وينقص وزنه، ثم يتقيأ أو يتنفس بسرعة أو تصبح لنفسه رائحة الفواكه','141','NHS','Endocrinologie, diabète',1]]],
  [['Bébé de moins de 2 mois','رضيع أقل من شهرين'], [
    ['Il tète mal ou ne se réveille pas pour téter','يرضع بصعوبة أو لا يستيقظ للرضاعة','urg','OMS','Néonatologie',1],
    ['Sa température est de 35,5 °C ou moins','حرارته 35,5 درجة أو أقل','urg','OMS','Néonatologie',1],
    ['Il ne bouge presque plus, ou seulement quand on le stimule','يكاد لا يتحرك، أو لا يتحرك إلا عند تنبيهه','141','OMS','Néonatologie',1],
    ['Il devient jaune le premier jour, ou jaune jusqu’aux mains et aux pieds','يصفرّ لونه في اليوم الأول، أو يمتد الاصفرار إلى اليدين والقدمين','urg','OMS','Néonatologie',1],
    ['Son nombril coule, ou la peau autour devient rouge','يخرج قيح من سرته أو يحمرّ الجلد حولها','urg','OMS','Néonatologie',1],
    ['Ses paupières sont gonflées avec beaucoup de pus','جفونه متورمة مع قيح كثير','urg','OMS','Néonatologie, ophtalmologie',1]]],
  [['Accidents','الحوادث'], [
    ['Il a pu avaler un médicament, un produit ménager ou une plante','ربما ابتلع دواءً أو مادة منزلية أو نبتة','urg','CAPM, NHS','Urgences, toxicologie'],
    ['Il a été piqué par un scorpion ou mordu par un serpent','لدغته عقرب أو عضته أفعى','urg','CAPM','Urgences, toxicologie'],
    ['Il saigne beaucoup, a une brûlure étendue ou un membre déformé','ينزف بشدة أو لديه حرق واسع أو طرف مشوه','141','ERC 2025, NHS','Urgences chirurgicales, orthopédie'],
    ['Il a pu avaler une pile bouton ou des aimants, même s’il va bien','ربما ابتلع بطارية زرية أو مغناطيسات، حتى لو بدا بخير','urg','Centres antipoison (États-Unis)','Urgences, chirurgie, ORL',1],
    ['Il est tombé de plus d’un mètre, ou du sang ou un liquide clair coule de son nez ou de son oreille après un choc','سقط من علو يفوق متراً، أو سال دم أو سائل شفاف من أنفه أو أذنه بعد صدمة','141','NHS','Urgences chirurgicales',1],
    ['Il a failli se noyer, même s’il semble aller mieux','كاد أن يغرق، حتى لو بدا أفضل','141','ERC 2025','Urgences, réanimation',1],
    ['Il a reçu une décharge électrique','تعرض لصعقة كهربائية','141','NHS','Urgences',1],
    ['Il a reçu un produit dans l’œil, ou son œil est blessé','دخلت مادة في عينه أو أصيبت عينه','urg','NHS','Ophtalmologie',1],
    ['Il a été mordu ou griffé par un chien, un chat ou un autre animal','عضه أو خدشه كلب أو قط أو حيوان آخر','urg','OMS (rage)','Urgences, infectiologie',1],
    ['Il a respiré de la fumée ou le gaz d’un chauffe-eau ou d’un brasero','استنشق دخاناً أو غاز سخان الماء أو المجمر','141','?','Urgences, toxicologie',1]]],
];
