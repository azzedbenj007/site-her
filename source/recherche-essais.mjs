// Essais de la recherche : node source/recherche-essais.mjs (ajouter « tout » pour voir chaque erreur).
// Une ligne de recherche-essais.txt = une demande réelle, puis les fiches acceptées (rien après = : aucune fiche attendue).
import {readFileSync} from 'node:fs';import {preparer} from '../assets/recherche-moteur.js';
const lire=f=>readFileSync(new URL(f,import.meta.url),'utf8'),m=preparer(JSON.parse(lire('../assets/recherche.json')));
const E=lire('recherche-essais.txt').trim().split('\n').map(l=>{const i=l.lastIndexOf('=');return [l.slice(0,i),l.slice(i+1)]});
let ok=0,un=0,fiches=0,urg=0,bar=0;
for(const [q,att] of E){const r=m.chercher(q).map(f=>f.id),a=att.split('|').filter(Boolean);
 const bon=a.length?r.slice(0,3).some(x=>a.includes(x)):!r.length;if(bon)ok++;else if(process.argv[2])console.log(`✗ ${q} → ${r.slice(0,3).join(', ')||'rien'}`);
 if(a.length){fiches++;if(a.includes(r[0]))un++;}if(a[0]?.startsWith('u-')){urg++;if(!r.length||r.slice(0,3).some(x=>x.startsWith('u-')))bar++;}}
console.log(`${ok}/${E.length} réussis ; bonne fiche en premier : ${un}/${fiches} ; urgences où le 141 s'affiche : ${bar}/${urg}`);process.exitCode=ok/E.length<.95||bar<urg?1:0;
