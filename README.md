# Market Watch · TinyFish × Airtable

What did a competitor ship before your next team call? Market Watch sends TinyFish to a public changelog and brings the releases back to an Airtable review queue. Each entry includes a summary and the original source. This independent integration was built by Kabith Kuber.

**[Open the workspace](https://tinyfish-demo-gilt.vercel.app/home/)** · **[Watch the 78-second demo](https://tinyfish-demo-gilt.vercel.app/demo/tinyfish-airtable-demo.mp4)** · **[Watch the whole run, uncut](https://tinyfish-demo-gilt.vercel.app/recording/tinyfish-airtable-uncut-run.mp4)**

## Why I picked Airtable

A changelog answers “what shipped?” The next question for a product marketer is “which of these belongs in our briefing?” Airtable gives the team a shared place to make that call. TinyFish handles the part that happens outside the base, reading the live page and collecting the source for each release. Market Watch connects the two and checks that the saved fields match what came back.

## Try the recorded workflow

Select **Linear** in the workspace and click **Run live research**. Follow the activity feed, select a result, then open its original source or its Airtable record. The filmed run surfaced **Linear Documents**, **Bring your own key**, and **Mobile Diffs**. A fresh run reflects what is on the changelog when you start it.

## Run locally

Requires Node.js 20+, a TinyFish API key with credits, and an Airtable personal access token with record read/write access to the selected base. The destination table must include `Name` (single-line text) and `Notes` (long text).

```powershell
Copy-Item .env.example .env
# Set TINYFISH_API_KEY, AIRTABLE_TOKEN, AIRTABLE_BASE_ID, AIRTABLE_TABLE_NAME in .env.
node server.mjs
```

Open http://localhost:4173. Select Linear and/or Asana, then choose **Run live research**. Credentials stay on the server. Live execution can take a few minutes. The direct CLI is also available with `node run.mjs Linear` or `node run.mjs Asana`.

## What the integration does

1. Reads Airtable records to check access and match existing updates.
2. Asks TinyFish to research the selected public changelog live.
3. Validates each returned title, summary, and source hostname.
4. Creates or updates Airtable rows, matching normalized company/title strings.
5. Reads each changed row back and compares the saved `Name` and `Notes` fields.
6. Marks a result verified only after the saved fields match.

The workspace presents actual run events, a status pipeline, elapsed time, search, sorting, record inspection, source links, copy, CSV export, and a presentation mode. The integration view documents field mapping. The public Airtable view is linked from the workspace.

## API and deployment

The local runner exposes `GET /api/state`, `POST /api/run`, and `GET /api/evidence`. The Vercel deployment uses serverless functions in `api/`; `/api/run` streams newline-delimited JSON events from the real integration and returns the verified result at the end. Set `TINYFISH_API_KEY`, `AIRTABLE_TOKEN`, `AIRTABLE_BASE_ID`, and `AIRTABLE_TABLE_NAME` in Vercel's server-side production environment. Never put these values in browser code or commit them.

The static front end is in `site/`. The root page is the landing page; `/home/` is the embedded app workspace. `site/demo.html` keeps the edited film and uncut proof clearly separate. `vercel.json` sets the static output directory and the maximum function duration; actual duration limits still depend on the Vercel plan.

## Video and development

- [Launch script and shot list](site/demo-script.md)
- [Editable Remotion composition and render instructions](video/README.md)
- [Audio and asset credits](video/ASSETS_AND_LICENSES.md)

Run the integration checks with `node tests/integration.mjs`. For browser checks, install Playwright and Chromium, start the local server, and run `node tests/browser.mjs`.

A run starts when someone requests it. The activity feed shows completed steps. Retrying matches existing releases by company and normalized title. Renamed releases may create another row. The default Airtable table name is `Pricing Intelligence` for compatibility.
