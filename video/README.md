# Video production

The editable composition is src/film.tsx. The old pricing film source is preserved as src/legacy-pricing-film.tsx and is not the current composition. Official Remotion skills were used. Frame-based animations render deterministically.

From the repository root:

```powershell
node server.mjs
# In another terminal, capture a new real run (requires credentials):
node video/capture-final.mjs
ffmpeg -i deliverables/final/uncut.webm -c:v libx264 -crf 18 -preset fast -pix_fmt yuv420p -fps_mode vfr -an deliverables/final/tinyfish-airtable-uncut-run.mp4
Copy-Item deliverables/final/timings.json video/src/capture-timings.json
Copy-Item deliverables/final/tinyfish-airtable-uncut-run.mp4 video/public/launch-proof.mp4
cd video
npm ci
npx remotion studio src/index.tsx
npx remotion render src/index.tsx MarketWatch ../deliverables/final/tinyfish-airtable-demo.mp4 --codec=h264 --concurrency=4
npx remotion still src/index.tsx MarketWatch ../deliverables/final/thumbnail.png --frame=60
npx remotion render src/index.tsx MarketWatch ../deliverables/final/previews --frames=60,150,360,600,810,1050,1290,1620,1920,2160 --image-format=png
```

Before recapturing, move existing deliverables/final files to a dated archive; capture must not overwrite the submitted proof. Capture requires Playwright installed in the parent project or resolution path. Inspect actual clip boundaries after a new run; timings.json contains wall-clock marks and encoded video timing may differ slightly. Update any count-specific copy if the real run returns a different result count.

The opening/closing and workflow diagram are explanatory graphics. All product interfaces are genuine footage. The marketing film contains labelled acceleration and a same-run result review. The proof file is continuous at original speed. No audio is included; use the timed script in deliverables/final/demo-script.md to record narration. The generated SRT follows the on-screen story and is not a transcript of recorded speech.

No new video has been publicly uploaded. Large media files are excluded from Git; share the local deliverables separately when submitting.
