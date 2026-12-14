// node doplnky/uzavirky/test/test_parser.mjs – přečte vzor.xml parserem z functions/api/ndic.js a vypíše výsledek
import { readFileSync } from 'node:fs';
import { situace } from '../../../functions/api/ndic.js';
const s = situace(readFileSync(new URL('./vzor.xml', import.meta.url), 'utf8'));
console.log(JSON.stringify(s, null, 1));
const ok = s.length === 4 && s[0].druh === 'uplna' && s[1].druh === 'castecna' && s[2].druh === 'nehoda' && s[0].cary[0].length === 4 && s[2].cary[0].length === 2 && s[0].nazev === 'Moskevská';
console.log(ok ? 'TEST OK' : 'TEST CHYBA'); process.exit(ok ? 0 : 1);
