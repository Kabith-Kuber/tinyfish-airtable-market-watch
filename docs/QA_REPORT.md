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

## Production deployment check

- Production deployment is live at `https://tinyfish-demo-gilt.vercel.app/`.
- `/`, `/home/`, `/demo.html`, both video assets, and `/api/state` returned HTTP 200. The hosted state reports `configured=true`; it returns status only, not credential values.
- One genuine hosted Linear run completed through Vercel. The browser API streamed Airtable read, TinyFish research, three extracted updates, three Airtable writes, and three read-back verifications. The final response marked all three records verified.
- The separate 88-second proof recording's SHA-256 remained `66F12EAFC638D982247EF3342AF690D89DB73CAA5249BF595F300F3D153AE194`; it was not edited or overwritten.
