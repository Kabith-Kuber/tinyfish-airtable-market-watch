# Current release

The 78-second CurrentRun film uses the same production recording as the uninterrupted proof. Run the following commands from video after npm ci.

    Copy-Item ../site/recording/tinyfish-airtable-uncut-run.mp4 public/current-run.mp4
    npx remotion render src/index.tsx CurrentRun output/current.mp4 --codec=h264

The narration and scene starts are in src/narration.json. Real execution timestamps are in src/current-run.json. The voice is Kokoro af_bella. Earlier compositions below document previous releases.

# Current launch film

The previous public film was the 60-second `FastLaunch` composition in `src/fast-launch.tsx`. It uses original animated typography and workflow graphics, genuine captured execution highlights, and the lighter Kokoro `af_heart` voice. The current workspace has a newer aquatic progress design; the execution footage preserves the actual earlier run.

```powershell
npx remotion render src/index.tsx FastLaunch output/tinyfish-airtable-fast-launch.mp4 --codec=h264 --concurrency=4
```

The separate 88-second proof recording is unchanged. Older exports below are retained as previous versions.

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

The rendered launch film is H.264, 1920 × 1080, 30 fps, and 75 seconds. Its source story footage is genuine; explanatory motion and titles are designed in code. The final result remains understandable with sound disabled. The current export includes nine locally generated narration segments and an original electronic music bed. Captions and product shots also work with sound muted.

The earlier `MarketWatch` composition and `src/legacy-pricing-film.tsx` are retained as development history. `LaunchFinal` is the current launch export composition.

## Narration and audio

The narration is generated locally with Kokoro-82M (Apache 2.0) using the `am_michael` American English voice. Segment text and timing are in `src/narration.json`; WAV files are in `public/voiceover/`. The model weights are downloaded separately into gitignored `models/`, because they exceed a practical repository size. `scripts/generate-voice.py` regenerates the segments. `scripts/make-music.py` creates the original instrumental bed. No ElevenLabs credential is required. The voice is synthetic and does not imitate the Zapier reference.

Render the editable composition with `npm run render:launch`. The public 1080p version was loudness-normalized after the Remotion render and copied to `../site/demo/tinyfish-airtable-demo.mp4`. The continuous proof recording remains untouched.

Additional exports in output/: 4K/60 upscale, 15-second teaser, silent version, and letterboxed vertical version. See ASSETS_AND_LICENSES.md for provenance and limits.

To regenerate the narration, install Python packages with `pip install kokoro-onnx==0.4.7 soundfile`. Download `kokoro-v1.0.onnx` and `voices-v1.0.bin` from the model-files-v1.1 release linked in ASSETS_AND_LICENSES.md into `video/models/`, then run `python scripts/generate-voice.py` from this directory. The generator handles the speed dtype mismatch in that package version.


