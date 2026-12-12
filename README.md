# Market Watch

TinyFish researches a public product changelog. Market Watch saves the releases in Airtable with summaries and source links, then reads the saved fields back to verify the result. This is an independent TinyFish × Airtable integration concept by Kabith Kuber.

## Open it

- [Interactive workspace](https://tinyfish-demo-gilt.vercel.app/home/)
- [Launch video](https://drive.google.com/file/d/1GygiRYWxY6aJXM0ojdBT4KQf2dkl-Ebl/view?usp=drive_link)
- [Uncut live run](https://drive.google.com/file/d/1_V5kIAbJqrRqLaYTnMzdz4cjjswm8FlN/view?usp=drive_link)
- [Narration and shot list](site/demo-script.md)

## Why Airtable

I picked Airtable because the research has a clear destination in a team's everyday workflow. A product marketer preparing a competitive briefing needs to find recent launches, understand what changed, and keep the original announcement close enough to check. Collecting those details into a shared base gives the team a common starting point for deciding which releases matter.

TinyFish handles the live-web research. Market Watch turns its results into Airtable records containing the release title, summary, and source link. It matches existing entries before writing, then reads the saved fields back to check that the record contains what the research returned. The filmed example takes three Linear releases through that process.

The partnership opportunity is to connect public-web discovery with a workspace customers already use. For TinyFish, this demonstrates a concrete use case for product marketing and competitive research. For Airtable users, it offers a way to bring outside information into their base with less manual copying. The customer outcome is a reviewable queue of releases that can support a team briefing, with evidence attached to each entry.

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


