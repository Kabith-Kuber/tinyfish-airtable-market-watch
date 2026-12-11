# Market Watch launch film

The editable Remotion project is in `src/`. Its source footage is `public/proof.mp4`, copied from the uninterrupted capture at `tinyfish-airtable-full-run.mp4`. The film uses the genuine footage at 1.36× speed and labels that acceleration on screen. The proof itself is unedited.

```powershell
cd video
npm ci
npm run studio
npm run still
npm run render
```

The `MarketWatch` composition is 1920 × 1080 at 30 fps for 2,250 frames (75 seconds). `tinyfish-airtable-partnership-demo.mp4` is the H.264 primary export. The video communicates with sound disabled. See `../docs/DEMO_STORYBOARD.md` and `../docs/QA_REPORT.md`.
