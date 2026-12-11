import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const out = path.resolve('video');
fs.mkdirSync(out, {recursive: true});
const browser = await chromium.launch({headless: true});
const context = await browser.newContext({
  viewport: {width: 1440, height: 900},
  recordVideo: {dir: out, size: {width: 1440, height: 900}},
});
const page = await context.newPage();
const video = page.video();
try {
  await page.goto('https://airtable.com/appjPRqyCQLBs8v2G/shratIpA0Zi2CyKqs', {waitUntil: 'domcontentloaded'});
  await page.waitForTimeout(3500);
  const rejectCookies=page.getByRole('button',{name:'Reject All, Except Strictly Necessary'});
  if(await rejectCookies.isVisible().catch(()=>false))await rejectCookies.click();
  await page.waitForTimeout(800);
  await page.goto('http://localhost:4173', {waitUntil: 'networkidle'});
  await page.waitForTimeout(1800);
  await page.getByRole('button', {name: /Run a fresh check/i}).click();
  await page.waitForFunction(() => document.querySelector('#run-state')?.textContent?.trim() === 'RUNNING', null, {timeout: 10000});
  await page.waitForFunction(() => ['SUCCESS', 'ERROR'].includes(document.querySelector('#run-state')?.textContent?.trim()), null, {timeout: 240000});
  const status = await page.locator('#run-state').textContent();
  if (status.trim() !== 'SUCCESS') throw new Error(`Live run ended with ${status}`);
  await page.waitForTimeout(1500);
  await page.locator('#results').scrollIntoViewIfNeeded();
  await page.waitForTimeout(3500);
  await page.goto('https://airtable.com/appjPRqyCQLBs8v2G/shratIpA0Zi2CyKqs', {waitUntil: 'domcontentloaded'});
  await page.waitForTimeout(5000);
  const body = await page.locator('body').innerText();
  if (!body.includes('Business') || !body.includes('Enterprise')) throw new Error('Airtable public view did not show synced records');
  console.log('Live run and public Airtable view verified in one recording.');
} finally {
  await context.close();
  await browser.close();
  const raw = await video.path();
  const target = path.join(out, 'tinyfish-airtable-full-run.webm');
  fs.renameSync(raw, target);
  console.log(`Proof recording: ${target}`);
}
