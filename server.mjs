import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root=path.dirname(fileURLToPath(import.meta.url));
const site=path.join(root,'site');
const evidence=path.join(root,'evidence','live-run.json');
const port=Number(process.env.PORT||4173);
let run={status:'idle',events:[],startedAt:null,finishedAt:null,error:null};
let child=null;
function json(res,status,data){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(data))}
function event(message){run.events.push({at:new Date().toISOString(),message});}
function latest(){try{return JSON.parse(fs.readFileSync(evidence,'utf8'))}catch{return null}}
function startRun(){
  if(child)return false;
  run={status:'running',events:[],startedAt:new Date().toISOString(),finishedAt:null,error:null};
  event('Fresh TinyFish request started');
  child=spawn(process.execPath,[path.join(root,'run.mjs')],{cwd:root,env:process.env,windowsHide:true});
  let output='';
  child.stdout.on('data',chunk=>{output+=chunk.toString();for(const line of chunk.toString().split(/\r?\n/).filter(Boolean))event(line)});
  child.stderr.on('data',chunk=>{output+=chunk.toString()});
  child.on('close',code=>{run.finishedAt=new Date().toISOString();run.status=code===0?'success':'error';if(code!==0)run.error=output.slice(-500)||`Process exited ${code}`;event(code===0?'Airtable read-back verification complete':'Run failed');child=null});
  return true;
}
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.mp4':'video/mp4','.png':'image/png'};
http.createServer((req,res)=>{
  const url=new URL(req.url,`http://localhost:${port}`);
  if(url.pathname==='/api/state'&&req.method==='GET')return json(res,200,{...run,evidence:latest()});
  if(url.pathname==='/api/run'&&req.method==='POST')return json(res,startRun()?202:409,{status:run.status});
  if(url.pathname==='/api/evidence'&&req.method==='GET')return json(res,200,latest());
  if(req.method!=='GET')return json(res,405,{error:'Method not allowed'});
  const relative=url.pathname==='/'?'index.html':decodeURIComponent(url.pathname.slice(1));
  const file=path.resolve(site,relative);
  if(!file.startsWith(site+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile())return json(res,404,{error:'Not found'});
  res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'});
  fs.createReadStream(file).pipe(res);
}).listen(port,'127.0.0.1',()=>console.log(`TinyFish × Airtable at http://localhost:${port}`));
