import fs from 'node:fs';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/(?=[A-Z]:)/, ''));
function loadEnv(file) {
  return Object.fromEntries(fs.readFileSync(file,'utf8').split(/\r?\n/).filter(x=>x.includes('=')).map(x=>{
    const i=x.indexOf('=');return [x.slice(0,i).trim(),x.slice(i+1).trim().replace(/^['"]|['"]$/g,'')];
  }));
}
const env=loadEnv(path.join(here,'.env'));
const tf=env.TINYFISH_API_KEY||(process.env.TINYFISH_API_KEY||'').trim();
if(!tf||!env.AIRTABLE_TOKEN||!env.AIRTABLE_BASE_ID)throw Error('Missing local credentials or Airtable base ID');
const sources=[
  {company:'Linear',url:'https://linear.app/changelog'},
  {company:'Asana',url:'https://help.asana.com/s/article/release-notes?language=en_US'},
];
const startedAt=new Date().toISOString();
const updates=[];
for(const source of sources){
  console.log(`Checking live ${source.company} product updates`);
  const goal=`Inspect the live public product update/changelog page for ${source.company}. Return up to 3 of the most recent actual product launches or feature updates visible on the page. Exclude bug fixes if possible. Return ONLY JSON: {"updates":[{"title":"...","date":"...","summary":"...","source_url":"..."}]}. Use the exact linked article/update URL when visible; otherwise use the supplied page URL. Do not invent items, dates, or details. If no recent product update is visible, return an empty updates array.`;
  const response=await fetch('https://agent.tinyfish.ai/v1/automation/run',{method:'POST',headers:{'X-API-Key':tf,'Content-Type':'application/json'},body:JSON.stringify({url:source.url,goal})});
  if(!response.ok)throw Error(`TinyFish HTTP ${response.status} on ${source.company}`);
  const payload=await response.json();
  if(payload.status!=='COMPLETED')throw Error(`TinyFish ${source.company} status ${payload.status}`);
  const data=typeof payload.resultJson==='string'?JSON.parse(payload.resultJson):(payload.resultJson??payload.result);
  if(!Array.isArray(data?.updates))throw Error(`Invalid update list from ${source.company}`);
  for(const item of data.updates){
    const title=String(item.title||'').trim(),url=String(item.source_url||'').trim();
    if(!title||!url.startsWith('https://'))continue;
    updates.push({company:source.company,title,date:String(item.date||'Date not shown'),summary:String(item.summary||'No summary returned'),source:url});
  }
}
if(!updates.length)throw Error('No verifiable product updates found; no Airtable records were written');
const completedAt=new Date().toISOString();
const endpoint=`https://api.airtable.com/v0/${env.AIRTABLE_BASE_ID}/${encodeURIComponent(env.AIRTABLE_TABLE_NAME||'Pricing Intelligence')}`;
const headers={Authorization:`Bearer ${env.AIRTABLE_TOKEN}`};
const records=[];
for(const update of updates){
  const name=`${update.company}: ${update.title}`;
  const notes=`Product update monitor\nCompany: ${update.company}\nDate: ${update.date}\nSummary: ${update.summary}\nSource: ${update.source}\nChecked: ${completedAt}`;
  const formula=`{Name}=${JSON.stringify(name)}`;
  const found=await fetch(`${endpoint}?maxRecords=1&filterByFormula=${encodeURIComponent(formula)}`,{headers});
  if(!found.ok)throw Error(`Airtable lookup HTTP ${found.status}`);
  const existing=(await found.json()).records?.[0];
  const savedResponse=await fetch(existing?`${endpoint}/${existing.id}`:endpoint,{method:existing?'PATCH':'POST',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify({fields:{Name:name,Notes:notes}})});
  if(!savedResponse.ok)throw Error(`Airtable write HTTP ${savedResponse.status}: ${await savedResponse.text()}`);
  const saved=await savedResponse.json();
  const verifyResponse=await fetch(`${endpoint}/${saved.id}`,{headers});
  if(!verifyResponse.ok)throw Error(`Airtable read-back HTTP ${verifyResponse.status}`);
  const verified=await verifyResponse.json();
  if(verified.fields?.Name!==name||verified.fields?.Notes!==notes)throw Error(`Read-back mismatch for ${name}`);
  records.push({company:update.company,title:update.title,date:update.date,recordId:saved.id,verified:true});
  console.log(`Verified Airtable update: ${name}`);
}
const evidence={started_at:startedAt,completed_at:completedAt,task:'Competitor product update monitoring',sources,tinyfish_status:'COMPLETED',updates,records,base_id:env.AIRTABLE_BASE_ID,table_name:env.AIRTABLE_TABLE_NAME||'Pricing Intelligence'};
fs.writeFileSync(path.join(here,'evidence','live-run.json'),JSON.stringify(evidence,null,2)+'\n');
console.log(`Verified ${records.length} product update records. Evidence saved.`);
