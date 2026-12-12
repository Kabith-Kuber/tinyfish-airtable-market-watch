# Market Watch

TinyFish researches a public product changelog. Market Watch saves the releases in Airtable with summaries and source links, then reads the saved fields back to verify the result. This is an independent TinyFish × Airtable integration concept by Kabith Kuber.

## Open it

- [Interactive workspace](https://tinyfish-demo-gilt.vercel.app/home/)
- [Launch video](https://drive.google.com/drive/my-drive) — public Drive link will replace this when upload completes
- [Uncut live run](https://drive.google.com/file/d/1_V5kIAbJqrRqLaYTnMzdz4cjjswm8FlN/view?usp=drive_link)
- [Narration and shot list](site/demo-script.md)

## Why Airtable

A product team needs a shared place to review competitor releases before a briefing. TinyFish gathers updates from the live web. Airtable holds the source-linked queue the team can inspect and use.

## Run locally

Use Node.js 20+, a TinyFish API key with credits, and an Airtable personal access token with read and write access to the base. The table needs a single-line `Name` field and long-text `Notes` field.

```powershell
Copy-Item .env.example .env
# Add TINYFISH_API_KEY, AIRTABLE_TOKEN, AIRTABLE_BASE_ID, AIRTABLE_TABLE_NAME
node server.mjs
```

Open http://localhost:4173, choose Linear or Asana, and click **Run live research**.

## Architecture

```text
Public changelog
      ↓
TinyFish live-web research
      ↓
Market Watch validation and matching
      ↓
Airtable write → read-back verification
      ↓
Review queue with source links
```

The API runs server-side and keeps credentials out of the browser. A run starts when the user clicks the button. The activity view reports completed steps. Matching uses company and normalized title, so a renamed release can create a new row.
