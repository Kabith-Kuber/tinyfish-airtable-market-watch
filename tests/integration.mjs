import assert from 'node:assert/strict';const origin=process.env.TEST_ORIGIN||'http://localhost:4173';import {normalize,validUpdate,sources} from '../run.mjs';
assert.equal(normalize('Linear: Bring Your Own Key'),normalize(' Linear: bring your own key '));
assert(validUpdate({title:'Test',summary:'A source-linked update',source_url:'https://linear.app/changelog/test'},sources[0]));
for(const source_url of ['https://evil.example/test','javascript:alert(1)','https://user:password@linear.app/test'])assert(!validUpdate({title:'Test',summary:'text',source_url},sources[0]));
const r=await fetch(`${origin}/api/run`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({sources:['Unsupported']})});assert([400,409].includes(r.status));
console.log('PASS: normalized matching, source validation, credentialed URL rejection, invalid/concurrent request guard');
