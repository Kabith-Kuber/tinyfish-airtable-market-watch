import { environment, sources } from '../run.mjs';

const json = (res, status, value) => {
  res.statusCode = status;
  res.setHeader('content-type', 'application/json');
  res.setHeader('cache-control', 'no-store');
  res.end(JSON.stringify(value));
};

export default function handler(req, res) {
  if (req.method !== 'GET') return json(res, 405, { error: 'Method not allowed' });
  const env = environment();
  return json(res, 200, {
    mode: 'hosted', status: 'idle', events: [],
    configuration: {
      configured: !!(env.TINYFISH_API_KEY && env.AIRTABLE_TOKEN && env.AIRTABLE_BASE_ID),
      table: env.AIRTABLE_TABLE_NAME || 'Pricing Intelligence', sources,
    },
  });
}
