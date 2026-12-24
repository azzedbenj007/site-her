// TEXTES FIXES, volontairement hors du Google Sheet : numéros d'urgence et signes d'alerte
// ne changent qu'après validation médicale. Chaque texte est [français, arabe].
export const site = {
  carte: 'https://www.openstreetmap.org/?mlat=33.98645&mlon=-6.85420#map=17/33.98645/-6.85420',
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
