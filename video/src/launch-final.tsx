import React from 'react';
import {AbsoluteFill, Audio, Composition, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import narration from './narration.json';

const ink = '#123b47';
const aqua = '#5bb5c9';
const pale = '#f3f8f5';

const Closing: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 18, stiffness: 95}});
  const fade = interpolate(frame, [0, 18], [0, 1], {extrapolateRight: 'clamp'});
  const fishX = interpolate(frame, [10, 198], [-170, 1970], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const waveA = 840 + Math.sin(frame / 13) * 12;
  const waveB = 890 + Math.sin(frame / 17 + 1) * 14;
  const dots = Array.from({length: 14}, (_, i) => ({x: ((i * 193 + frame * 8) % 2100) - 80, y: 900 + (i % 3) * 48, r: 2 + (i % 3)}));

  return <AbsoluteFill style={{backgroundColor: ink, color: pale, fontFamily: 'Arial, Helvetica, sans-serif', opacity: fade, overflow: 'hidden'}}>
    <AbsoluteFill style={{padding: '70px 92px'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, fontSize: 29, fontWeight: 700, letterSpacing: -1}}>
        <span style={{width: 12, height: 12, borderRadius: 50, background: aqua, boxShadow: `0 0 22px ${aqua}`}} />
        Market Watch <span style={{color: '#ec6748', fontWeight: 400}}>×</span> Airtable
      </div>
      <div style={{position: 'absolute', left: 100, top: 295, transform: `translateY(${interpolate(enter, [0, 1], [36, 0])}px)`, opacity: enter}}>
        <div style={{fontSize: 20, fontWeight: 700, letterSpacing: 5, color: '#8fcbd5', marginBottom: 27}}>THE WEB KEEPS MOVING</div>
        <div style={{fontSize: 92, lineHeight: 1.04, letterSpacing: -5, fontWeight: 650}}>Your team stays<br/><span style={{color: '#74c5d3'}}>in the loop.</span></div>
        <div style={{marginTop: 40, fontSize: 28, color: '#c4dadd'}}>TinyFish researches the live web. Airtable keeps the work moving.</div>
      </div>
      <div style={{position: 'absolute', left: 100, top: 690, fontSize: 17, letterSpacing: 3, color: '#a2c4c8'}}>COMPETITOR SIGNAL <span style={{color: '#ed6748'}}>→</span> SOURCE-LINKED RECORD <span style={{color: '#ed6748'}}>→</span> TEAM ACTION</div>
      <div style={{position: 'absolute', bottom: 52, left: 100, right: 100, display: 'flex', justifyContent: 'space-between', fontSize: 14, letterSpacing: 2, color: '#9cb9bd'}}><span>INDEPENDENT INTEGRATION CONCEPT</span><span>TINYFISH × AIRTABLE</span></div>
    </AbsoluteFill>
    <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{position: 'absolute', inset: 0, pointerEvents: 'none'}} aria-hidden="true">
      <path d={`M0 ${waveA} C280 ${waveA-55} 490 ${waveA+42} 760 ${waveA} S1260 ${waveA-52} 1510 ${waveA+5} S1800 ${waveA-20} 1920 ${waveA}`} fill="none" stroke={aqua} strokeWidth="3" opacity=".75"/>
      <path d={`M0 ${waveB} C300 ${waveB-35} 510 ${waveB+50} 800 ${waveB} S1290 ${waveB-46} 1570 ${waveB+5} S1840 ${waveB-18} 1920 ${waveB}`} fill="none" stroke="#4a9cad" strokeWidth="2" opacity=".48"/>
      {dots.map((dot, i) => <circle key={i} cx={dot.x} cy={dot.y} r={dot.r} fill={i % 4 === 0 ? '#ee6a48' : '#83c7d3'} opacity=".72"/>)}
      <g transform={`translate(${fishX} ${waveA-92})`}>
        <path d="M0 30 C28 -2 82 -2 112 30 C82 62 28 62 0 30 L-30 5 L-30 55Z" fill="#f2f8f5"/>
        <circle cx="78" cy="22" r="4" fill={ink}/>
      </g>
    </svg>
  </AbsoluteFill>;
};

export const LaunchFinal: React.FC = () => <AbsoluteFill>
  <OffthreadVideo src={staticFile('launch-base.mp4')} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
  <Audio src={staticFile('music-original.wav')} volume={0.14}/>
  {narration.map((line, index) => <Sequence key={index} from={Math.round(line.start * 30)} name={`Narration ${index + 1}`}><Audio src={staticFile(line.file)} volume={1.2}/></Sequence>)}
  <Sequence from={68 * 30} durationInFrames={7 * 30} name="Animated waterline close"><Closing/></Sequence>
</AbsoluteFill>;

export const LaunchFinalComposition: React.FC = () => <Composition id="LaunchFinal" component={LaunchFinal} durationInFrames={75 * 30} fps={30} width={1920} height={1080}/>;
