# Progress log

## 2026-12-11

- Reframed the product around competitor product-launch monitoring: Linear and Asana changelogs → TinyFish live research → source validation → Airtable write and read-back.
- Added a separate landing page with a clickable source-to-output flow diagram and an embedded workspace. Linear/Asana nodes can select a source in the workspace.
- Repaired the embedded workspace path and enabled hosted Vercel execution with server-side environment credentials. Hosted runs stream actual completed integration events as newline-delimited JSON.
- Redesigned the launch-film page to present the edited 75-second product story separately from the untouched 88-second uncut proof recording. Added a timed optional voiceover script.
- Added responsive and reduced-motion refinements. Updated the README, submission links, and recording locations.

The production run completed with three real Linear product updates and three Airtable read-back verifications. The hosted API streamed each actual integration milestone. See `site/evidence.json` for the committed example and `evidence/live-run.json` for the local runner's latest evidence.
