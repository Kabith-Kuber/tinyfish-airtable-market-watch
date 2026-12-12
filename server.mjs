import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';import {runIntegration,environment,sources} from './run.mjs';
const root=path.dirname(fileURLToPath(import.meta.url)),site=path.join(root,'site'),port=Number(process.env.PORT||4173);
let run={status:'idle',stage:'idle',events:[],updates:[],records:[],startedAt:null,finishedAt:null,error:null};
const latest=()=>{try{return JSON.parse(fs.readFileSync(path.join(root,'evidence/live-run.json'),'utf8'))}catch{return null}};
const json=(res,status,data)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(data))};
async function begin(selected){run={status:'running',stage:'connect',events:[],updates:[],records:[],startedAt:new Date().toISOString(),finishedAt:null,error:null};try{await runIntegration(selected,event=>{run.stage=event.stage;run.events.push({...event,at:new Date().toISOString()});if(event.update)run.updates.push(event.update);if(event.record)run.records.push(event.record)});run.status='success';run.stage='complete'}catch(e){run.status='error';run.error=e.message;run.events.push({stage:'error',message:e.message,at:new Date().toISOString()})}finally{run.finishedAt=new Date().toISOString()}}
http.createServer(async(req,res)=>{try{
 const url=new URL(req.url,`http://localhost:${port}`);
 if(url.pathname==='/api/state'&&req.method==='GET')return json(res,200,{...run,evidence:latest(),configuration:{sources,configured:!!(environment().TINYFISH_API_KEY&&environment().AIRTABLE_TOKEN&&environment().AIRTABLE_BASE_ID),table:environment().AIRTABLE_TABLE_NAME||'Pricing Intelligence'}});
 if(url.pathname==='/api/run'&&req.method==='POST'){
 if(req.headers.origin&&!['http://localhost:'+port,'http://127.0.0.1:'+port].includes(req.headers.origin))return json(res,403,{error:'Local requests only'});
 if(run.status==='running')return json(res,409,{error:'A run is already active'});
 let body='';for await(const chunk of req){body+=chunk;if(body.length>2048)return json(res,413,{error:'Request too large'})}let selected;try{selected=JSON.parse(body||'{}').sources||['Linear']}catch{return json(res,400,{error:'Invalid JSON'})}
 if(!Array.isArray(selected)||!selected.length||selected.some(x=>!sources.some(s=>s.company===x)))return json(res,400,{error:'Choose Linear and/or Asana'});void begin([...new Set(selected)]);return json(res,202,{status:'running'});
 }
 if(url.pathname==='/api/evidence')return json(res,200,latest());
 if(req.method!=='GET')return json(res,405,{error:'Method not allowed'});
 const relative=url.pathname==='/'?'index.html':(['/home','/home/'].includes(url.pathname)?'home/index.html':decodeURIComponent(url.pathname.slice(1)));const file=path.resolve(site,relative);if(!file.startsWith(site+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile())return json(res,404,{error:'Not found'});
 const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.mp4':'video/mp4'};res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'});fs.createReadStream(file).pipe(res);
 }catch{json(res,500,{error:'The local server could not complete this request'})}}).listen(port,'127.0.0.1',()=>console.log(`Market Watch http://localhost:${port}`));
