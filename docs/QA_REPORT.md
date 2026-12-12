# QA report

## Product behavior checked

- Linear and Asana are offered as explicit live source selections.
- The workspace reads existing Airtable rows, researches public changelog pages with TinyFish, validates source links, writes updates, then reads back and verifies the saved fields.
- Local tests pass for title normalization, hostile/invalid source URL rejection, and invalid source requests.
- Browser checks pass for navigation, search and empty results, source/record inspection, CSV export, clipboard copy, presentation mode, reduced-motion behavior, and the 390px mobile layout.
- The Vercel project production environment now contains the server-side integration variables. The root `api/` handlers stream real completed milestones and a final verified result.

## Media review

- The launch film is 75 seconds, 1920 × 1080, 30 fps, H.264. It shows the actual Linear research result and Airtable record. The final seven seconds now have a restrained animated waterline and fish motif; a rendered still was inspected for legibility and alignment.
- The separate proof recording at `site/recording/tinyfish-airtable-uncut-run.mp4` remains unchanged: 88.44 seconds, 1920 × 1080, 25 fps, continuous and unaccelerated.
- The product video page labels the launch film and uninterrupted proof as different deliverables and links the voiceover script separately.

## Known constraints

- TinyFish uses a synchronous live request. The page streams real step events, but does not expose a browser POV stream.
- Vercel functions are configured for up to 300 seconds; whether a run completes within that window depends on the provider response and plan/runtime availability.
- Airtable remains named `Pricing Intelligence` from the earlier setup, even though the data now represents product launches. The README makes this visible; renaming the remote table would require changing Airtable schema and deployment configuration.
- The shared Airtable grid may also include older rows. The edited film focuses on current, source-linked product records; the app does not hide or delete existing data.

## Final deployment check

Pending: build and deploy the new landing page/API, confirm root and media routes return HTTP 200, confirm `/api/state` reports server configuration without exposing secrets, and execute one real hosted Linear run to verify streamed events and Airtable read-back.
