# Market Watch — TinyFish × Airtable

An independent proposed integration by Kabith Kuber. Product marketing teams can select competitor changelogs, ask TinyFish to research the live web, and review source-linked updates written to Airtable. This is not an announced partnership.

## Why Airtable

Airtable gives business teams a shared place to review and act on competitive intelligence. TinyFish supplies the external web research. The integration closes the gap between public release notes and the team's working records: titles, dates, summaries and original sources, with a verified write receipt.

## Run locally

Requires Node.js 20+, a TinyFish API key with credits, and an Airtable personal access token with `data.records:read` and `data.records:write` for your selected base. Create a table with `Name` (single-line text) and `Notes` (long text).

```powershell
Copy-Item .env.example .env
# Set TINYFISH_API_KEY, AIRTABLE_TOKEN, AIRTABLE_BASE_ID, AIRTABLE_TABLE_NAME locally.
node server.mjs
```

Open http://localhost:4173, select Linear and/or Asana, then **Run live research**. Credentials never go to the frontend. Linear alone is the focused demo case; live execution can take several minutes. A CLI run is also available: `node run.mjs Linear`.

## What the integration actually does

1. Reads existing Airtable records to verify read access and match existing updates.
2. Sends the chosen live changelog URL and extraction task to TinyFish.
3. Validates required fields and the source hostname.
4. Displays returned updates while synchronization is in progress.
5. Creates or updates Airtable records, matching normalized company/title strings.
6. Reads every written record back and compares Name and Notes exactly.
7. Saves evidence/live-run.json with source links, timestamps, actual record IDs and verified saved fields.

The workspace includes source selection, real execution events, elapsed time, search, sorting, record inspection, clipboard copy, CSV export, and a presentation mode. The Activity tab shows actual server events. The Integration tab explains field mapping.

## Required recordings

- [Uninterrupted proof of execution](deliverables/final/tinyfish-airtable-uncut-run.mp4): the entire genuine run, with no cuts or speed changes.
- [75-second launch demo](deliverables/final/tinyfish-airtable-demo.mp4): a separately edited film using the same real run, with accelerated sections labelled.
- [Voiceover script](deliverables/final/demo-script.md).

These large files are local deliverables, intentionally excluded from Git. For a recruiter submission, attach both MP4 files or upload them to a file-sharing service and replace these relative links with accessible URLs. No new public upload has been made. The source repository is https://github.com/Kabith-Kuber/tinyfish-airtable-market-watch ; local changes must be published before that repository reflects this redesign.

## Validation

```powershell
node --check run.mjs
node --check server.mjs
node --check site/app.js
node tests/integration.mjs
node tests/browser.mjs
```

The browser checks require Playwright (`npm install --no-save playwright`, then `npx playwright install chromium`). The application itself uses Node built-ins and static HTML/CSS/JS; there is no frontend build step. Video commands and capture details are in video/README.md.

## Scope and limits

The local server binds to 127.0.0.1 and supports one active run. The hosted site is a saved-evidence preview, not a hosted execution backend. TinyFish's synchronous endpoint does not expose a browser stream here: the interface shows real request and result events, not fabricated navigation. Writes are not transactional; partial verified results remain visible on failure and retry updates matching records. Normalized titles reduce capitalization duplicates, but renamed launches can still produce separate records. Existing older records are retained. Source-domain checks and read-back verification are not independent fact-checking of every extracted statement.

The configured demo table retains the legacy name `Pricing Intelligence`; the actual demo now monitors product releases. Its Notes field stores date, summary, source and checked time. No fake data is used.

## Design and attribution

Manrope provides headings and application text; IBM Plex Mono identifies technical evidence. Warm paper, charcoal and restrained orange distinguish actions from data. Native CSS/SVG motion avoids adding a UI framework just for animation. The first-session fishbowl is an original illustration, not an official logo, and respects reduced motion. TinyFish's official favicon is used in navigation. Airtable is identified by name and actual captured interface; no invented logo is used. This project is not endorsed or sponsored by either company.
