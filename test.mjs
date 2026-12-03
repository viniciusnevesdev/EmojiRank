import assert from 'node:assert/strict';
import {search,parse,distance,normalize} from './docs/engine.mjs';
import {catalog} from './docs/catalog.mjs';
const checks=[['sirene','🚨'],['sirne','🚨'],['giroflex','🚨'],['quadrado vermelho','🟥'],['quadradas vermelhas','🟥'],['violetta','🟪'],['roxas','🟪'],['coracao','❤️'],['discplina militar','🫡'],['calibracao','🎚️'],['educaçao','🧑‍🏫']];
for(const [q,expected] of checks){const r=search(q);assert(r.slice(0,5).some(x=>x.emoji===expected),q+' : '+r.slice(0,5).map(x=>x.emoji));console.log(q,r.slice(0,5).map(x=>x.emoji).join(' '))}
assert.equal(search('quadrado vermelho')[0].emoji,'🟥');assert.equal(search('sirne')[0].emoji,'🚨');assert.equal(search('zqxwvv').length,0);assert.equal(normalize('Atenção'),'atencao');assert.equal(distance('sirene','sirnee'),1);assert.equal(parse('Mais').n,10);assert.equal(parse('5').type,'more');assert.equal(parse('alerta 20').n,20);assert.equal(parse('ISO 9001').q,'ISO 9001');assert.equal(new Set(catalog.map(x=>x.id)).size,catalog.length);let r=search('educação');assert.equal(new Set(r.slice(0,10).concat(r.slice(10,20)).map(x=>x.id)).size,Math.min(r.length,20));console.log('PASS:',catalog.length,'emojis; 21 assertions');

import {catalogMeta} from './docs/catalog-meta.mjs';
import {catalog as curated} from './docs/curated.mjs';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
assert.equal(catalog.length,catalogMeta.count);
assert.equal(catalog.filter(x=>x.language==='pt').length,catalog.length);
assert.equal(createHash('sha256').update(readFileSync(new URL('./docs/official.mjs',import.meta.url))).digest('hex'),catalogMeta.catalogSha256);
assert.equal(curated.filter(c=>catalog.some(x=>x.id===c.id)).length,curated.length);
assert.equal(search('urgente')[0].emoji,'🚨');
assert.equal(search('quadradas vermelhas')[0].emoji,'🟥');
assert.ok(search('lobo').some(x=>x.emoji==='🐺'));
assert.ok(search('amor').every(x=>!x.skinTones?.length));
console.log('PASS: 8 verificações adicionais; catálogo completo e curadoria preservada.');
