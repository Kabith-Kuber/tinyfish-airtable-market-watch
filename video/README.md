# Video source and rendering

The public launch film is `../site/demo/tinyfish-airtable-demo.mp4`. The continuous proof recording is `../site/recording/tinyfish-airtable-uncut-run.mp4`; keep this proof separate and do not overwrite it during launch-film edits.

## Editable Remotion close

The 75-second launch story is the real Airtable film in `public/launch-base.mp4`. The `LaunchFinal` Remotion composition (`src/launch-final.tsx`) preserves that story and adds an editable seven-second close with a moving waterline and fish. The proof recording itself is not in this composition, and remains a separate download on the demo page.

```powershell
cd video
npm ci
npx remotion studio src/index.tsx
npx remotion render src/index.tsx LaunchFinal output/market-watch-launch-final.mp4 --codec=h264 --concurrency=4
npx remotion still src/index.tsx LaunchFinal stills/launch-final-close.png --frame=2170
Copy-Item output/market-watch-launch-final.mp4 ../site/demo/tinyfish-airtable-demo.mp4
```

The rendered launch film is H.264, 1920 × 1080, 30 fps, and 75 seconds. Its source story footage is genuine; explanatory motion and titles are designed in code. The final result remains understandable with sound disabled. The supplied script is optional narration to record in your own voice.

The earlier `MarketWatch` composition and `src/legacy-pricing-film.tsx` are retained as development history. `LaunchFinal` is the current launch export composition.
