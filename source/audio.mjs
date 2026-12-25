import {existsSync} from 'node:fs';
// MESSAGES AUDIO EN AMAZIGHE. Un bouton apparaît seulement si son fichier existe : assets/audio/<parler>-<message>.mp3 (ou .m4a)
// Exemple : assets/audio/tachelhit-urgence.mp3. Sans aucun fichier, la page annonce que les messages sont en préparation.
export const parlers=[['tachelhit','تشلحيت','Tachelhit'],['tamazight','تمازيغت','Tamazight'],['tarifit','تاريفيت','Tarifit']];
export const messages=[
 ['urgence','حالة مستعجلة','C’est urgent','tel'],
 ['loin','أنا بعيد والحالة خطيرة','Je suis loin et c’est grave','urg'],
 ['signes','علامات الخطر','Signes d’alerte','alerte'],
 ['route','الطريق إلى المستشفى','Venir à l’hôpital','pin'],
 ['papiers','الوثائق','Les papiers','doc'],
 ['arrivee','عند الوصول','À l’arrivée','lit'],
];
const dossier=new URL('../assets/audio/',import.meta.url);
const son=(p,m)=>['mp3','m4a'].map(e=>`${p}-${m}.${e}`).find(f=>existsSync(new URL(f,dossier)));
export const sons=()=>parlers.map(p=>({p,m:messages.map(m=>[...m,son(p[0],m[0])]).filter(m=>m[4])})).filter(g=>g.m.length);
