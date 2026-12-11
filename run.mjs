import fs from 'node:fs';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/(?=[A-Z]:)/, ''));
function loadEnv(file) {
  const raw = fs.readFileSync(file, 'utf8');
  return Object.fromEntries(raw.split(/\r?\n/).filter(x => x.includes('=')).map(x => {
    const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1).trim()];
  }));
}
const airtable = loadEnv(path.join(here, '.env'));
const fallbackTinyfishEnv = path.resolve(here, '..', 'langgraph-tinyfish', '.env');
const tinyfishKey = process.env.TINYFISH_API_KEY || airtable.TINYFISH_API_KEY || (fs.existsSync(fallbackTinyfishEnv) ? loadEnv(fallbackTinyfishEnv).TINYFISH_API_KEY : '');
const token = airtable.AIRTABLE_TOKEN;
const baseId = airtable.AIRTABLE_BASE_ID;
const tableName = airtable.AIRTABLE_TABLE_NAME || 'Pricing Intelligence';
if (!token || !baseId || !tinyfishKey) throw new Error('Missing local credentials or base ID');
const url = 'https://www.notion.com/pricing';
const goal = 'Visit the live Notion pricing page. Navigate billing options if needed. Return ONLY a JSON object with company and plans array. Each plan must have name, monthly_price, annual_price, and source_url. Use displayed values and units; say Custom if no public price. Do not invent a price.';
const startedAt = new Date().toISOString();
console.log(`Started live TinyFish web run at ${startedAt}`);
const response = await fetch('https://agent.tinyfish.ai/v1/automation/run', {
  method: 'POST', headers: { 'X-API-Key': tinyfishKey, 'Content-Type': 'application/json' },
  body: JSON.stringify({ url, goal }),
});
if (!response.ok) throw new Error(`TinyFish HTTP ${response.status}`);
const payload = await response.json();
if (payload.status !== 'COMPLETED') throw new Error(`TinyFish status ${payload.status}`);
const result = typeof payload.resultJson === 'string' ? JSON.parse(payload.resultJson) : (payload.resultJson ?? payload.result);
if (!Array.isArray(result?.plans) || result.plans.length === 0) throw new Error('No plans returned');
const completedAt = new Date().toISOString();
const plans = result.plans.map(p => {
  const source = String(p.source_url || '');
  if (!source.startsWith('https://www.notion.com/') && !source.startsWith('https://notion.com/')) throw new Error('Unexpected source URL');
  if (!p.name || !p.monthly_price || !p.annual_price) throw new Error('Incomplete plan');
  return { name: String(p.name), monthly: String(p.monthly_price), annual: String(p.annual_price), source };
});
const endpoint = `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(tableName)}`;
const recordIds = [];
for (const p of plans) {
  const notes = `Live Notion pricing check\nMonthly: ${p.monthly}\nAnnual: ${p.annual}\nSource: ${p.source}\nChecked: ${completedAt}`;
  const formula = `{Name}=${JSON.stringify(p.name)}`;
  const find = await fetch(`${endpoint}?maxRecords=1&filterByFormula=${encodeURIComponent(formula)}`, { headers: { Authorization: `Bearer ${token}` } });
  if (!find.ok) throw new Error(`Airtable lookup HTTP ${find.status}`);
  const matches = (await find.json()).records || [];
  const existingId = matches[0]?.id;
  const write = await fetch(existingId ? `${endpoint}/${existingId}` : endpoint, { method: existingId ? 'PATCH' : 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ fields: { Name: p.name, Notes: notes } }) });
  if (!write.ok) throw new Error(`Airtable write HTTP ${write.status}: ${await write.text()}`);
  const saved = await write.json();
  const read = await fetch(`${endpoint}/${saved.id}`, { headers: { Authorization: `Bearer ${token}` } });
  if (!read.ok) throw new Error(`Airtable verification HTTP ${read.status}`);
  const verified = await read.json();
  if (verified.fields?.Name !== p.name || verified.fields?.Notes !== notes) throw new Error('Airtable read-back mismatch');
  recordIds.push({ plan: p.name, recordId: saved.id, verified: true });
  console.log(`Verified Airtable record for ${p.name}`);
}
const evidence = { started_at: startedAt, completed_at: completedAt, source_url: url, tinyfish_status: payload.status, tinyfish_run_id: payload.runId ?? null, base_id: baseId, table_name: tableName, plans, records: recordIds };
fs.mkdirSync(path.join(here, 'evidence'), { recursive: true });
fs.writeFileSync(path.join(here, 'evidence', 'live-run.json'), JSON.stringify(evidence, null, 2) + '\n');
console.log(`Verified ${recordIds.length} records. Evidence saved.`);
