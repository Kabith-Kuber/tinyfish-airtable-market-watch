import fs from 'node:fs';
const entries=Object.fromEntries(fs.readFileSync(new URL('./.env',import.meta.url),'utf8').split(/\r?\n/).filter(x=>x.includes('=')).map(x=>{const i=x.indexOf('=');return [x.slice(0,i),x.slice(i+1).trim()]}));
const endpoint=`https://api.airtable.com/v0/${entries.AIRTABLE_BASE_ID}/${encodeURIComponent(entries.AIRTABLE_TABLE_NAME)}`;
const headers={Authorization:`Bearer ${entries.AIRTABLE_TOKEN}`};
const response=await fetch(endpoint,{headers});
if(!response.ok)throw new Error(`Airtable list HTTP ${response.status}`);
const records=(await response.json()).records;
const blank=records.filter(x=>!x.fields?.Name&&!x.fields?.Notes);
for(const record of blank){
  const result=await fetch(`${endpoint}/${record.id}`,{method:'DELETE',headers});
  if(!result.ok)throw new Error(`Airtable delete HTTP ${result.status}`);
}
console.log(`Removed ${blank.length} empty Airtable starter rows.`);
