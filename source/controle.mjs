// Contrôle des textes avant publication : node source/controle.mjs
import {appendFileSync} from 'node:fs';
import {signes,gestes,demarches,controler} from './textes.mjs';import {modeles,liens} from './demarches.mjs';
const e=controler({modeles,liens}),E=process.env;
for(const m of e)console.log('::error::'+m.replace(/[\r\n%]/g,' '));
const r=e.length?`## Texte refusé\n\nLe site en ligne n’a pas changé. À corriger dans Pages CMS :\n\n${e.map(m=>'- '+m).join('\n')}\n`:`## Textes acceptés\n\n${signes.flatMap(g=>g[1]).length} signes, ${gestes.length} gestes, ${demarches.length} démarches.\n`;
if(E.GITHUB_STEP_SUMMARY)appendFileSync(E.GITHUB_STEP_SUMMARY,r);if(E.GITHUB_OUTPUT)appendFileSync(E.GITHUB_OUTPUT,`ok=${!e.length}\n`);
console.log(r);
// Le passage automatique de chaque heure n'échoue pas : un seul message d'erreur suffit, au moment de la modification.
process.exitCode=e.length&&E.GITHUB_EVENT_NAME!=='schedule'?1:0;
