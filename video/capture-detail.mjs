import {chromium} from 'playwright';
import fs from 'node:fs';
const browser=await chromium.launch({headless:true});const context=await browser.newContext({viewport:{width:1440,height:900},recordVideo:{dir:'deliverables',size:{width:1440,height:900}}});const page=await context.newPage();const video=page.video();
await page.goto('https://airtable.com/appjPRqyCQLBs8v2G/shratIpA0Zi2CyKqs/tblRhlMRO9ewPpKQj/viwvLPtsszXIxT5dM/rec8bQ6LhRNlyXLQB',{waitUntil:'domcontentloaded'});
await page.getByRole('button',{name:'Reject All, Except Strictly Necessary'}).click({timeout:5000}).catch(()=>{});
await page.waitForTimeout(6000);console.log((await page.locator('body').innerText()).slice(0,5000));await page.screenshot({path:'deliverables/detail-inspection.png'});await page.waitForTimeout(22000);await context.close();await browser.close();fs.renameSync(await video.path(),'deliverables/airtable-record-detail.webm');
