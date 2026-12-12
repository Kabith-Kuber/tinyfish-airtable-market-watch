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
beats=json.loads((root/'src/beats.json').read_text(encoding='utf-8-sig'))
out=root/'public/voiceover'
manifest=[]
for i,(_,words,_,_) in enumerate(beats):
 audio,rate=model.create(words,voice='af_bella',speed=1.13)
 if len(audio)/rate>3.64:
  import subprocess
  import tempfile
  with tempfile.TemporaryDirectory() as tmp:
   raw=Path(tmp)/'raw.wav'
   short=Path(tmp)/'short.wav'
   sf.write(raw,audio,rate)
   subprocess.run(['ffmpeg','-loglevel','error','-i',str(raw),'-af',f'atempo={len(audio)/rate/3.60}',str(short)],check=True)
   audio,rate=sf.read(short)
 file=out/f'{i+1:02d}.wav'
 sf.write(file,audio,rate)
 manifest.append(dict(start=i*3.75,text=words,file=f'voiceover/{file.name}',seconds=len(audio)/rate))
 print(i+1,flush=True)
(root/'src/narration.json').write_text(json.dumps(manifest,indent=2),encoding='utf-8')
