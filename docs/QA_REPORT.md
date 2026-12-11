# Quality assurance

## Functional run

- TinyFish returned `COMPLETED` for the live Notion pricing task; see the timestamped `evidence/live-run.json`.
- Four plans were validated, upserted by `Name`, and read back from Airtable. The latest repeated run reused the existing four record IDs, confirming update behavior.
- The public Airtable shared view shows four plans. Three blank starter records were removed.
- The Vercel production URL returns HTTP 200 and contains the Airtable Market Watch content rather than the older n8n page.

## Recording and film

- Proof recording: continuous browser take, 1440 × 900, original timing, no cuts or acceleration. It starts at the public Airtable view, runs the local app, displays the result, and returns to Airtable.
- First film review: checked stills at the hook, integration title, live run, Airtable output, and close. Found one awkward title wrap and one caption that predated the actual success state.
- Refinement pass 1: reduced title size to keep “TinyFish finds it. Airtable holds it.” on one line.
- Refinement pass 2: moved success and Airtable captions later to match the real recording, based on source frames near 52, 56, and 60 seconds.
- Final export: 75 seconds, H.264 MP4, 1920 × 1080, 30 fps. Core story remains readable with sound off.

## Known limits

The public deployment is a saved-run replay and cannot initiate a credentialed run. The local runner can. The source table stores monthly, annual, URL, and checked time in `Notes`; a production schema should use dedicated typed fields. The proof shows Airtable's public shared view rather than a logged-in editing session. The film's footage is labeled 1.36× speed; the separate proof preserves real time.
