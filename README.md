# TinyFish × Airtable: Market Watch

This integration asks TinyFish to inspect a live pricing page, validates the structured response, writes each plan to Airtable, and reads every record back to verify synchronization. It is an independent partnership concept, not an official TinyFish or Airtable partnership.

## Why Airtable

Teams already use Airtable to organize market research. TinyFish supplies current information from websites that require navigation; Airtable gives people a shared, filterable place to review the result. The example checks [Notion pricing](https://www.notion.com/pricing) and records the displayed plans and billing options.

## Run

Use Node.js 20 or later. Create a local `.env` next to `run.mjs`:

```text
AIRTABLE_TOKEN=your_scoped_token
AIRTABLE_BASE_ID=your_app_id
AIRTABLE_TABLE_NAME=Pricing Intelligence
TINYFISH_API_KEY=your_tinyfish_key
```

The Airtable table currently has a `Name` single-line field and a `Notes` long-text field. Give the token `data.records:read` and `data.records:write` access to this base. `TINYFISH_API_KEY` can also be set as a process environment variable. Run:

```powershell
node run.mjs
```

The script calls TinyFish's synchronous web-agent endpoint, validates the source and required prices, writes each plan, then performs a read-back check for every Airtable record. A successful run saves `evidence/live-run.json` with real timestamps, returned prices, and Airtable record IDs. The script does not include credentials in that evidence file.

## Verified run

On December 11, 2026, a fresh TinyFish run returned four plans from Notion's live pricing page. All four records were written to the [demo Airtable base](https://airtable.com/appjPRqyCQLBs8v2G) and verified through Airtable's API. See [`evidence/live-run.json`](evidence/live-run.json). Pricing can change; review the source before acting on it.

The public demo site and video are being rebuilt around this Airtable workflow. The earlier n8n site is a separate concept and is not part of this submission.
