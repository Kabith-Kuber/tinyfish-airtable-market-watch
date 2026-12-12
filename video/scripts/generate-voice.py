from pathlib import Path
import json
import soundfile as sf
import numpy as np
from kokoro_onnx import Kokoro
root=Path(__file__).resolve().parents[1]
model=Kokoro(str(root/'models/kokoro-v1.0.onnx'),str(root/'models/voices-v1.0.bin'))
# kokoro-onnx 0.4.7 sends integer speed to this model, which expects float.
original_run=model.sess.run
def corrected_run(outputs, inputs, *args, **kwargs):
 if 'speed' in inputs: inputs['speed']=np.asarray(inputs['speed'],dtype=np.float32)
 return original_run(outputs, inputs, *args, **kwargs)
model.sess.run=corrected_run
segments=[(0, 'What changed in your market this week? Start with the pages your team already checks.'), (1, 'Open Market Watch. Pick Linear, Asana, or both. Here we are following the Linear changelog.'), (2, 'One click starts the research. First we check Airtable for releases the team already knows about.'), (3, 'Now Tiny Fish visits the live page. Watch the activity feed as the request moves from research to extraction.'), (4, 'Each update comes back with a title, a summary, and a link. Open that link when a launch deserves a closer look.'), (5, "Next we match the release against existing records. That lets a second run update the team's notes."), (6, 'Here is the verification step. We read the saved fields back from Airtable and compare them with the original result.'), (7, 'Look at the actual record. The team can see what shipped, where it came from, and when it was checked.'), (8, 'That gives your next competitive briefing a starting point everyone can inspect. Tiny Fish finds the update. Airtable keeps the evidence.')]
out=root/'public/voiceover';out.mkdir(parents=True,exist_ok=True);manifest=[]
start=0.15
for i,(_,words) in enumerate(segments):
 audio,rate=model.create(words,voice='af_heart',speed=1.02)
 file=out/f'{i+1:02d}.wav';sf.write(file,audio,rate)
 manifest.append(dict(start=start,text=words,file=f'voiceover/{file.name}',seconds=round(len(audio)/rate,2)))
 start+=len(audio)/rate+.25
 print(i+1,start,round(len(audio)/rate,2),flush=True)
(root/'src/narration.json').write_text(json.dumps(manifest,indent=2),encoding='utf-8')
