import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
export function environment(){const local=fs.existsSync(path.join(root,'.env'))?Object.fromEntries(fs.readFileSync(path.join(root,'.env'),'utf8').split(/\r?\n/).filter(x=>x.includes('=')&&!x.trim().startsWith('#')).map(x=>{const i=x.indexOf('=');return [x.slice(0,i).trim(),x.slice(i+1).trim().replace(/^['"]|['"]$/g,'')]})):{};return {...process.env,...local}}
export const sources=[{company:'Linear',url:'https://linear.app/changelog'},{company:'Asana',url:'https://help.asana.com/s/article/release-notes?language=en_US'}];
export const normalize=s=>String(s).normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
export function validUpdate(item,source){let u;try{u=new URL(item.source_url)}catch{return false}return !!String(item.title||'').trim()&&!!String(item.summary||'').trim()&&u.protocol==='https:'&&!u.username&&!u.password&&(u.hostname===new URL(source.url).hostname)}
export async function runIntegration(selected=['Linear'],emit=()=>{}){
 const env=environment();if(!env.TINYFISH_API_KEY||!env.AIRTABLE_TOKEN||!env.AIRTABLE_BASE_ID)throw Error('Configure TinyFish and Airtable credentials in the local .env file.');
 const started_at=new Date().toISOString();const active=sources.filter(s=>selected.includes(s.company));if(!active.length)throw Error('Choose at least one supported source.');
 const endpoint=`https://api.airtable.com/v0/${env.AIRTABLE_BASE_ID}/${encodeURIComponent(env.AIRTABLE_TABLE_NAME||'Pricing Intelligence')}`;
 const ah={Authorization:`Bearer ${env.AIRTABLE_TOKEN}`};
 async function request(url,options={},timeout=45000){const res=await fetch(url,{...options,signal:AbortSignal.timeout(timeout)});if(!res.ok)throw Error(`${url.includes('airtable.com')?'Airtable':'TinyFish'} request failed (HTTP ${res.status}). Check credentials, access and credits, then retry.`);return res.json()}
 emit({stage:'connect',message:'Reading Airtable records to match existing updates'});
 const existing=[];let offset;do{const data=await request(endpoint+(offset?'?offset='+encodeURIComponent(offset):''),{headers:ah});existing.push(...data.records);offset=data.offset}while(offset);
 emit({stage:'connected',message:'Airtable read access verified. Destination ready.'});
 const updates=[],records=[];
 for(const source of active){
 emit({stage:'research',company:source.company,url:source.url,message:`TinyFish is reading ${source.company}’s live changelog`});
 const payload=await request('https://agent.tinyfish.ai/v1/automation/run',{method:'POST',headers:{'X-API-Key':env.TINYFISH_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({url:source.url,goal:`Read the live ${source.company} changelog. Return up to 3 most recent product feature launches visible. Use exact title, date, summary and linked source URL. Never invent facts. Return ONLY JSON {"updates":[{"title":"...","date":"...","summary":"...","source_url":"..."}]}. Use URLs on ${new URL(source.url).hostname} only. If no updates are visible return an empty array.`})},240000);
 if(payload.status!=='COMPLETED')throw Error(`TinyFish did not complete ${source.company}. No success is assumed.`);
 const data=typeof payload.resultJson==='string'?JSON.parse(payload.resultJson):(payload.resultJson??payload.result);
 if(!Array.isArray(data?.updates))throw Error('TinyFish returned an unexpected result format.');
 for(const item of data.updates.slice(0,3)){if(!validUpdate(item,source))throw Error('A returned update is incomplete or has a source outside the selected website.');const update={company:source.company,title:item.title.trim(),date:String(item.date||'Date not shown'),summary:item.summary.trim(),source:item.source_url};updates.push(update);emit({stage:'extracted',update,message:`Extracted: ${update.title}`});}
 }
 if(!updates.length)throw Error('No updates found. Airtable has not been changed.');
 for(const update of updates){const name=`${update.company}: ${update.title}`;const checked=new Date().toISOString();const notes=`Product update monitor\nCompany: ${update.company}\nDate: ${update.date}\nSummary: ${update.summary}\nSource: ${update.source}\nChecked: ${checked}`;
 const old=existing.find(x=>normalize(x.fields.Name)===normalize(name));emit({stage:'sync',message:`${old?'Updating':'Creating'} Airtable record: ${update.title}`,title:update.title});
 const saved=await request(old?`${endpoint}/${old.id}`:endpoint,{method:old?'PATCH':'POST',headers:{...ah,'Content-Type':'application/json'},body:JSON.stringify({fields:{Name:name,Notes:notes}})});
 const readback=await request(`${endpoint}/${saved.id}`,{headers:ah});if(readback.fields.Name!==name||readback.fields.Notes!==notes)throw Error(`Airtable read-back mismatch for ${update.title}`);
 const record={...update,recordId:saved.id,verified:true,action:old?'updated':'created',checked_at:checked,fields:readback.fields};records.push(record);existing.push(readback);emit({stage:'verified',record,message:`Read-back verified: ${update.title}`});
 }
 const evidence={started_at,completed_at:new Date().toISOString(),task:'Competitor product update monitoring',sources:active,tinyfish_status:'COMPLETED',updates,records,base_id:env.AIRTABLE_BASE_ID,table_name:env.AIRTABLE_TABLE_NAME||'Pricing Intelligence'};
 if(!process.env.VERCEL){fs.mkdirSync(path.join(root,'evidence'),{recursive:true});fs.writeFileSync(path.join(root,'evidence/live-run.json'),JSON.stringify(evidence,null,2));}return evidence;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){runIntegration(process.argv.slice(2).length?process.argv.slice(2):['Linear'],e=>console.log(e.message)).then(x=>console.log(`Verified ${x.records.length} records`)).catch(e=>{console.error(e.message);process.exitCode=1})}
