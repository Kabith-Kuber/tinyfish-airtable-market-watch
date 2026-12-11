# Proof recording

`video/tinyfish-airtable-full-run.mp4` is the uninterrupted technical proof. The capture script is `video/capture-proof.mjs`. It starts on Airtable's public view, visits the local app, initiates a fresh TinyFish run, waits through the genuine execution, shows verified results, and returns to Airtable. The WebM source was transcoded without edits or acceleration. The launch film is separately edited and labeled where footage is accelerated.

To recapture: run `node server.mjs`, then `node video/capture-proof.mjs` from the repository root. Convert the resulting WebM with `ffmpeg -i video/tinyfish-airtable-full-run.webm -c:v libx264 -crf 18 -pix_fmt yuv420p -an video/tinyfish-airtable-full-run.mp4`. Do not display or commit `.env`.
