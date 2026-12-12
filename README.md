# Market Watch — TinyFish × Airtable

An independent integration concept by Kabith Kuber. Market Watch monitors public product changelogs and turns verified launch details into source-linked Airtable records. This is a proposed integration, not an announced partnership.

## Why Airtable

Product marketing teams need to move public product signals into a shared place where they can review, assign, and act on them. TinyFish does the live-web research; Airtable is the team's working queue. The integration connects those jobs and verifies that each Airtable record contains what the research returned.

## Try the deployed demo

- [Market Watch home page and interactive workspace](https://tinyfish-demo-gilt.vercel.app/)
- [Launch film and continuous execution proof](https://tinyfish-demo-gilt.vercel.app/demo.html)
- [60-second launch film](https://tinyfish-demo-gilt.vercel.app/demo/tinyfish-airtable-demo.mp4)
- [140-second uninterrupted proof](https://tinyfish-demo-gilt.vercel.app/recording/tinyfish-airtable-uncut-run.mp4)
- [Narration transcript](site/demo-script.md)

The launch film is a narrated, edited story cut with an original music bed. The continuous proof is a separate, uncut screen recording of the execution. The home page embeds the interactive workspace; choose Linear and/or Asana, then start a live run. A hosted run streams real completed server events and returns the actual Airtable records when finished. The live API requires the deployment's server-side credentials.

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

## Required recording files

- Continuous proof: [`site/recording/tinyfish-airtable-uncut-run.mp4`](site/recording/tinyfish-airtable-uncut-run.mp4)
- Edited launch film: [`site/demo/tinyfish-airtable-demo.mp4`](site/demo/tinyfish-airtable-demo.mp4)
- Thumbnail: [`site/demo/thumbnail.png`](site/demo/thumbnail.png)
- Voiceover script: [`site/demo-script.md`](site/demo-script.md)

The continuous recording is preserved as a separate file. Do not replace it with the edited film. The launch film is 60 seconds, 1920 × 1080, 30 fps, H.264 with AAC narration and music. The proof recording is 140 seconds, 1920 × 1080, 25 fps, at original speed.

## Validate

```powershell
node --check run.mjs
node --check server.mjs
node --check site/app.js
node --check api/run.mjs
node --check api/state.mjs
node tests/integration.mjs
node tests/browser.mjs
```

The current launch film includes locally generated narration and an original music bed. Its additional 4K/60 export is an upscale of the native 1080p/30 film; the vertical export is letterboxed for interface legibility. The editable source, export commands, audio provenance, and limitations are in [`video/README.md`](video/README.md) and [`video/ASSETS_AND_LICENSES.md`](video/ASSETS_AND_LICENSES.md).

The browser checks require Playwright (`npm install --no-save playwright`, then `npx playwright install chromium`). The application uses Node built-ins and static HTML/CSS/JS. Video source and Remotion commands are documented in [`video/README.md`](video/README.md).

## Scope and limits

The TinyFish request is synchronous: the browser receives actual events as each integration step completes, but does not show a live browser stream. Airtable writes are not transactional. If a run fails after a write, the verified partial result remains; retrying updates matching rows. Matching reduces duplicates when capitalization changes, but renamed launches can become separate rows. Source-domain validation checks the link's host, not every factual claim in a summary. The configured destination table retains the legacy Airtable table name `Pricing Intelligence`; its records now store product releases in `Name` and `Notes`.

## Design

Warm white, deep blue-green, light water tones, and restrained orange make the research path visible without turning the page into a generic AI dashboard. The SVG flow diagram shows source pages → TinyFish → collect, verify, and review. Its Linear and Asana nodes are keyboard-accessible controls that select the source in the workspace. Motion is CSS/SVG based and respects reduced-motion preferences. The integrations are independent concepts and are not endorsed by either company.
