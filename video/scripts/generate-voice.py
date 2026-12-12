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
segments=[(0,'Your competitors shipped. Did your team notice?'),(4,'Release notes are public. Turning them into a useful team record still takes work.'),(10,'Meet Market Watch, powered by TinyFish and Airtable.'),(15,'Choose Linear, Asana, or both. Then start a live research run.'),(22,'TinyFish visits the selected changelogs and brings back the release, date, summary, and original source.'),(33,'The app checks the fields, matches existing entries, and writes each update into Airtable.'),(44,'Then it reads the saved record back. Only a matching result earns the verification receipt.'),(55,'Now your team has a source-linked review queue, ready to inspect and share.'),(65,'The web keeps moving. Your team stays in the loop.')]
out=root/'public/voiceover';out.mkdir(parents=True,exist_ok=True);manifest=[]
for i,(start,words) in enumerate(segments):
 audio,rate=model.create(words,voice='am_michael',speed=1.12)
 file=out/f'{i+1:02d}.wav';sf.write(file,audio,rate)
 manifest.append(dict(start=start,text=words,file=f'voiceover/{file.name}',seconds=round(len(audio)/rate,2)))
 print(i+1,start,round(len(audio)/rate,2),flush=True)
(root/'src/narration.json').write_text(json.dumps(manifest,indent=2),encoding='utf-8')
