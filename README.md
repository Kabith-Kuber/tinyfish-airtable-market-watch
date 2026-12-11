# Market Watch — TinyFish × Airtable

An independent integration concept by Kabith Kuber. TinyFish visits a live pricing page; Market Watch validates the returned plans, updates Airtable, and reads each record back before reporting success. This is a proposed use case, not an announced partnership or official Airtable product.

**Demo:** [tinyfish-demo-gilt.vercel.app](https://tinyfish-demo-gilt.vercel.app) · **Airtable output:** [public view](https://airtable.com/appjPRqyCQLBs8v2G/shratIpA0Zi2CyKqs) · **Source inspected:** [Notion pricing](https://www.notion.com/pricing)

## Why Airtable

Market researchers already collect competitive information in Airtable. Keeping a pricing table current requires revisiting live websites and copying each change into a shared base. TinyFish does the web navigation and extraction; Airtable supplies the collaborative destination. The demonstration uses Notion's pricing page because it has multiple plans and billing options that can be inspected on the live web.

## What happens in a run

1. `run.mjs` sends a live-web task to TinyFish's synchronous automation API.
2. It accepts only a completed response with nonempty plans, both billing values, and a Notion source URL.
3. It looks up each plan by name in Airtable and creates or updates the record.
4. It reads each saved record back and checks the exact written values.
5. It saves `evidence/live-run.json` with source, times, extracted values, Airtable IDs, and verification status. No credential is written to evidence.

The local control room presents genuine server events and lets you repeat the run. The hosted site is a clearly labeled replay of saved evidence; it cannot run an API call because its static deployment contains no secrets.

## Setup

Requires Node.js 20+ and a TinyFish API key. Create a personal access token in Airtable with `data.records:read` and `data.records:write` for the selected base. Create a table with single-line `Name` and long-text `Notes` fields. Copy `.env.example` to `.env` and enter your own values. `.env` is ignored by Git.

```powershell
Copy-Item .env.example .env
node server.mjs
```

Open `http://localhost:4173`, then select **Run a fresh check**. You can also run `node run.mjs` directly. The server listens only on `127.0.0.1`. It is for a local demonstration, not a public production API.

## Evidence and limits

The [saved run](evidence/live-run.json) reflects actual observed prices at its timestamp; pricing may change. An [uncut proof recording](video/tinyfish-airtable-full-run.mp4) shows a fresh run and the public Airtable view. The 75-second [launch film](video/tinyfish-airtable-partnership-demo.mp4) is a separate edited marketing asset; it must never replace the proof. The proof includes the genuine wait time.

Current limitations: the workflow is scoped to one source and one table; it stores billing details in `Notes` because the demo base has only two writable fields. The local server keeps one run state in memory and does not provide multi-user authentication. TinyFish and Airtable errors cause an explicit failed state, including a partial Airtable write; retrying safely updates plans by name.

## Project map

- `run.mjs` — live execution, validation, Airtable upsert and read-back
- `server.mjs` — local interface server and run event stream
- `site/` — static demo and local control room frontend
- `evidence/` — machine-readable real run result
- `video/` — proof capture script, Remotion source and exported assets
- `docs/` — architecture, recording, storyboard, partnership strategy and QA

## Security

Keep `.env` local. The static demo deploys only `site/`. Public Airtable sharing is limited to the demonstration view. Revoke demo tokens and unshare the view when the interview process concludes.

## Attribution

TinyFish and Airtable names identify the products in the proposed integration. Notion pricing is the inspected public source. This repository is an independent interview project.
