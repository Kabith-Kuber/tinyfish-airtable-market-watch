import {chromium} from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
const out=path.resolve('deliverables');fs.mkdirSync(out,{recursive:true});
const browser=await chromium.launch({headless:true});
const context=await browser.newContext({viewport:{width:1440,height:900},recordVideo:{dir:out,size:{width:1440,height:900}}});
const page=await context.newPage();const video=page.video();const start=Date.now();const marks={};
const mark=k=>{marks[k]=(Date.now()-start)/1000;console.log(k,marks[k]);};
try{
await page.goto('http://localhost:4173',{waitUntil:'networkidle'});mark('loaded');
await page.waitForTimeout(2500);
await page.locator('#workflow').scrollIntoViewIfNeeded();await page.waitForTimeout(1800);mark('workflow');
await page.getByRole('button',{name:/Run a fresh check/i}).click();mark('clicked');
await page.waitForFunction(()=>document.querySelector('#run-state')?.textContent==='RUNNING',null,{timeout:15000});
await page.locator('.event-panel').scrollIntoViewIfNeeded();mark('running');
await page.waitForFunction(()=>['SUCCESS','ERROR'].includes(document.querySelector('#run-state')?.textContent),null,{timeout:300000});
if((await page.locator('#run-state').textContent())!=='SUCCESS')throw Error('Run failed');mark('success');
await page.waitForTimeout(4000);await page.locator('#results').scrollIntoViewIfNeeded();mark('results');await page.waitForTimeout(7000);
await page.locator('#search').fill('Linear');mark('filtered');await page.waitForTimeout(5000);await page.locator('#search').fill('');
const evidence=await (await page.request.get('http://localhost:4173/api/evidence')).json();
fs.writeFileSync(path.join(out,'recorded-run.json'),JSON.stringify(evidence,null,2));
await page.goto('https://airtable.com/appjPRqyCQLBs8v2G/shratIpA0Zi2CyKqs',{waitUntil:'domcontentloaded'});
const reject=page.getByRole('button',{name:'Reject All, Except Strictly Necessary'});await reject.click({timeout:5000}).catch(()=>{});
await page.getByText(evidence.updates[0].title,{exact:false}).first().waitFor({timeout:30000});mark('airtable');
await page.waitForTimeout(6000);
await page.getByText(evidence.updates[0].title,{exact:false}).first().dblclick();mark('detail');await page.waitForTimeout(10000);
await page.screenshot({path:path.join(out,'airtable-detail.png')});
}finally{mark('end');await context.close();await browser.close();fs.renameSync(await video.path(),path.join(out,'tinyfish-airtable-uncut-run.webm'));fs.writeFileSync(path.join(out,'capture-timings.json'),JSON.stringify(marks,null,2));}
