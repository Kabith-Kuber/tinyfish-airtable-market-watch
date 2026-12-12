import { runIntegration, sources } from '../run.mjs';

const json = (res, status, value) => {
  res.statusCode = status;
  res.setHeader('content-type', 'application/json');
  res.setHeader('cache-control', 'no-store');
  res.end(JSON.stringify(value));
};

export default async function handler(req, res) {
  if (req.method !== 'POST') return json(res, 405, { error: 'Method not allowed' });
  let body = '';
  try {
    for await (const chunk of req) {
      body += chunk;
      if (body.length > 2048) throw new Error('Request too large');
    }
    body = JSON.parse(body || '{}');
  } catch {
    return json(res, 400, { error: 'Invalid request body.' });
  }
  const selected = body.sources || [];
  if (!Array.isArray(selected) || !selected.length || selected.some((name) => !sources.some((source) => source.company === name))) {
    return json(res, 400, { error: 'Choose Linear and/or Asana.' });
  }

  res.statusCode = 200;
  res.setHeader('content-type', 'application/x-ndjson; charset=utf-8');
  res.setHeader('cache-control', 'no-store, no-transform');
  res.setHeader('x-content-type-options', 'nosniff');
  const events = [];
  const send = (value) => res.write(`${JSON.stringify(value)}\n`);
  try {
    const evidence = await runIntegration(selected, (event) => {
      const item = { ...event, at: new Date().toISOString() };
      events.push(item);
      send({ type: 'event', event: item });
    });
    send({ type: 'result', result: { mode: 'hosted', status: 'success', events, evidence, records: evidence.records, updates: evidence.updates, finishedAt: evidence.completed_at } });
  } catch (error) {
    send({ type: 'result', result: { mode: 'hosted', status: 'error', error: error.message, events } });
  } finally {
    res.end();
  }
}
