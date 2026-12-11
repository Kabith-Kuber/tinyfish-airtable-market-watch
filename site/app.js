const $=s=>document.querySelector(s);
let evidence=null, mode='replay', billing='monthly',poller=null;
const recordLink=id=>`https://airtable.com/appjPRqyCQLBs8v2G/tblRhlMRO9ewPpKQj/viwvLPtsszXIxT5dM/${encodeURIComponent(id)}`;
function formatDate(iso){return iso?new Intl.DateTimeFormat('en-US',{dateStyle:'medium',timeStyle:'short',timeZone:'UTC'}).format(new Date(iso))+' UTC':'Unavailable'}
function setStage(stage,state){const el=document.querySelector(`[data-stage="${stage}"]`);el.classList.toggle('active',state==='active');el.classList.toggle('done',state==='done')}
function draw(data){
  if(!data?.updates)return;
  evidence=data;
  $('#proof-date').textContent=`CHECKED ${formatDate(data.completed_at)}`;
  $('#result-title').textContent=`${data.records?.filter(r=>r.verified).length||0} Airtable updates verified`;
  $('#checked-at').textContent=`TinyFish completed ${formatDate(data.completed_at)}`;
  $('#plans').replaceChildren();
  for(const plan of data.updates||[]){
    const tr=document.createElement('tr');
    const found=data.records?.find(r=>r.title===plan.title&&r.company===plan.company);
    for(const value of [plan.company,plan.title,plan.date]){const td=document.createElement('td');td.textContent=value;tr.append(td)}
    const summary=document.createElement('small');summary.textContent=plan.summary;summary.style.cssText='display:block;font:14px/1.5 sans-serif;color:#65716b;margin-top:8px';tr.children[1].append(summary);const source=document.createElement('td');const a=document.createElement('a');a.href=plan.source;a.target='_blank';a.rel='noopener';a.textContent='View source ↗';source.append(a);tr.append(source);
    const record=document.createElement('td');if(found?.verified){const link=document.createElement('a');link.href=recordLink(found.recordId);link.target='_blank';link.rel='noopener';link.textContent='Verified record ↗';record.append(link)}else record.textContent='Not verified';tr.append(record);$('#plans').append(tr);
  }
  setStage('source','done');setStage('tinyfish','done');setStage('airtable',data.records?.every(r=>r.verified)?'done':'idle');
  $('#agent-status').textContent='Run completed';$('#sync-status').textContent=`${data.records?.filter(r=>r.verified).length||0} updates verified`;
}
function setEvents(entries){const list=$('#events');list.replaceChildren();for(const entry of entries){const li=document.createElement('li');li.textContent=entry.message;list.append(li)}}
async function state(){
  const r=await fetch('/api/state',{cache:'no-store'});
  if(!r.ok)throw Error('Local runner unavailable');
  const data=await r.json();mode='local';
  $('#mode').textContent='LOCAL RUNNER CONNECTED';$('#mode').classList.remove('replay');
  $('#run-button').disabled=data.status==='running';$('#run-button').textContent=data.status==='running'?'TinyFish is working…':'Run a fresh check ↗';
  $('#run-state').textContent=data.status.toUpperCase();
  if(data.evidence)draw(data.evidence);
  setEvents(data.events.length?data.events:[{message:'Ready. Start a fresh run when you want current web data.'}]);
  if(data.status==='running'){setStage('tinyfish','active');setStage('airtable','idle');$('#agent-status').textContent='Live web request in progress';$('#sync-status').textContent='Waiting for validated result'}
  if(data.status==='error'){const li=document.createElement('li');li.textContent=data.error||'Run failed';$('#events').append(li)}
  return data.status;
}
async function load(){
  try{await state();poller=setInterval(()=>state().catch(()=>{}),2000)}
  catch{
    mode='replay';$('#mode').textContent='VERIFIED RUN REPLAY';$('#mode').classList.add('replay');$('#run-button').disabled=true;$('#run-button').textContent='Run locally to refresh';$('#run-state').textContent='SAVED RUN';
    try{const r=await fetch('/evidence.json');if(!r.ok)throw Error();const data=await r.json();draw(data);setEvents([{message:`TinyFish completed at ${formatDate(data.completed_at)}`},...data.records.map(x=>({message:`Airtable read-back verified: ${x.company} — ${x.title}`}))])}catch{$('#plans').innerHTML='<tr><td colspan="5">Saved run unavailable. See the repository evidence file.</td></tr>'}
  }
}
$('#run-button').addEventListener('click',async()=>{if(mode!=='local')return;$('#run-button').disabled=true;$('#run-button').textContent='Starting…';try{const r=await fetch('/api/run',{method:'POST'});if(!r.ok)throw Error(`Run request ${r.status}`);await state()}catch(e){$('#run-button').disabled=false;$('#run-button').textContent='Try again';setEvents([{message:e.message}])}});
document.querySelector('#search').addEventListener('input',e=>{const q=e.target.value.toLowerCase();document.querySelectorAll('#plans tr').forEach(row=>row.hidden=!row.textContent.toLowerCase().includes(q))});
load();
