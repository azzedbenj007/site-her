// Modèles à imprimer et liens officiels. Les textes des démarches sont dans contenu/demarches/.
export {toutes,demarches,groupes} from './textes.mjs';
// Titres des modèles : source/modeles.json, écrit par source/modeles.py
import fs from 'node:fs';
export const modeles=JSON.parse(fs.readFileSync(new URL('./modeles.json',import.meta.url),'utf8'));
export const liens = {
 'cnss-soins':['CNSS : formulaires, dont la feuille de soins','الضمان الاجتماعي: المطبوعات وورقة العلاج','https://www.cnss.ma/fr/content/t%C3%A9l%C3%A9chargement'],
 'cnss-pec':['CNSS : comment obtenir une prise en charge','الضمان الاجتماعي: كيفية الحصول على التكفل','https://www.cnss.ma/fr/content/modalit%C3%A9s-pour-b%C3%A9n%C3%A9ficier-dune-prise-en-charge'],
 cnops:['CNOPS : hospitalisation et chirurgie','كنوبس: الاستشفاء والجراحة','https://www.cnops.org.ma/fr/hospitalisation-et-chirurgie'],
 anam:['Agence nationale de l’assurance maladie','الوكالة الوطنية للتأمين الصحي','https://anam.ma/'],
 'cnss-ald':['CNSS : déclarer une maladie de longue durée','الضمان الاجتماعي: التصريح بمرض طويل الأمد','https://www.cnss.ma/fr/assure/salarie/amo/affections-ald-alc'],
 'cnops-ald':['CNOPS : dossier des maladies de longue durée','كنوبس: ملف الأمراض الطويلة الأمد','https://www.cnops.org.ma/fr/node/282'],
 rsu:['Registre social unifié, pour l’AMO Tadamon','السجل الاجتماعي الموحد، من أجل أمو تضامن','https://www.rsu.ma'],
 chikaya:['Chikaya Santé','شكاية الصحة','https://www.chikayasante.ma'],
 reglement:['Règlement intérieur des hôpitaux, arrêté n° 456-11 (copie PDF)','النظام الداخلي للمستشفيات، القرار رقم 456-11 (نسخة PDF)','https://pharmacie.ma/uploads/pdfs/reglement_int_des_hop.pdf'],
};
