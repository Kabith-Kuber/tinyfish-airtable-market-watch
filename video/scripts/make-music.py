from pathlib import Path
import numpy as np, soundfile as sf
sr=24000; duration=75; bpm=144; beat=60/bpm
rng=np.random.default_rng(17); out=np.zeros(sr*duration,dtype=np.float32)
def add(t,sig):
 i=int(t*sr); n=min(len(sig),len(out)-i)
 if n>0:out[i:i+n]+=sig[:n]
for bar in range(int(duration/(beat*4))+1):
 root=[110,130.81,98,146.83][bar%4]
 for j in range(4):
  t=(bar*4+j)*beat
  tt=np.arange(int(.28*sr))/sr
  kick=np.sin(2*np.pi*(53+85*np.exp(-tt*22))*tt)*np.exp(-tt*19)
  add(t,.19*kick)
  if j in (1,3):
   noise=rng.standard_normal(int(.11*sr)); env=np.exp(-np.arange(len(noise))/sr*42)
   add(t,.045*noise*env)
  for k in (0,.5):
   h=rng.standard_normal(int(.035*sr)); env=np.exp(-np.arange(len(h))/sr*110)
   add(t+k*beat,.008*h*env)
  z=np.arange(int(.35*sr))/sr
  bass=(np.sin(2*np.pi*root*z)+.25*np.sin(2*np.pi*root*2*z))*np.exp(-z*7)
  add(t,.05*bass)
out=np.tanh(out*1.4);sf.write(Path(__file__).resolve().parents[1]/'public/music-original.wav',out,sr)
