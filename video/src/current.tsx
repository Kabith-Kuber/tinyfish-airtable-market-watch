import React from 'react';
import {AbsoluteFill,Audio,Composition,Img,OffthreadVideo,Sequence,staticFile,useCurrentFrame} from 'remotion';
import voice from './narration.json';
import beats from './beats.json';

const accents=['#ffaf75','#77d6ee','#f7dc70','#aee4c2'];
const words=[
 ['The web','changed.','Catch it?'],['Another','changelog.','Refresh?'],['Which','release','matters?'],['Enter','TinyFish','Live web agent'],
 ['Pick','Linear','Start the run'],['Check','the queue','Airtable'],['Into the','live web','TinyFish'],['Follow','each step','Live activity'],
 ['Linear','Documents','Original source'],['Bring your','own key','Linear'],['Mobile','Diffs','Linear'],['One source','3 releases','Source linked'],
 ['Read it','back','Fields match'],['Open the','record','Airtable'],['Bring the','receipt.','TinyFish × Airtable'],['Run','Market Watch','Catch the next release']
];
const starts=[96,3,101,15,4,7,16,23,96,98,103,101,108,127,129,3];
const targets=[[.61,.68],[.12,.40],[.63,.72],[.48,.39],[.10,.46],[.31,.39],[.46,.39],[.48,.46],[.67,.71],[.28,.77],[.24,.89],[.28,.72],[.64,.89],[.50,.35],[.49,.37],[.10,.52]];
const clamp=(v:number,min:number,max:number)=>Math.max(min,Math.min(max,v));
function Ink({i,cut,t}:{i:number;cut:number;t:number}){
 const f=useCurrentFrame();
 const accent=accents[(i+cut)%4];
 const label=words[i][cut===0?0:cut<3?1:2];
 const n=label.length;
 const size=Math.min(290,2750/(n*.85));
 return <AbsoluteFill style={{background:'#102b38',color:'#fff5dc',justifyContent:'center',alignItems:'center',overflow:'hidden'}}>
 <svg width="1920" height="1080" style={{position:'absolute',inset:0}} aria-hidden="true">
 {Array.from({length:28},(_,k)=>{const y=k*39-40;const wave=Math.sin((f+k)*.055)*95;return <path key={k} d={`M -180 ${y+wave} C 290 ${y-340+wave} 730 ${y+460-wave} 1120 ${y+20} S 1670 ${y-240+wave} 2110 ${y+125}`} fill="none" stroke={accent} opacity={.20+k*.007} strokeWidth={k%7===0?9:3}/>})}
 </svg>
 <div style={{position:'relative',fontWeight:950,fontSize:size,letterSpacing:-size*.065,whiteSpace:'pre',textShadow:'0 5px 0 #102b38',transform:'rotate('+((cut%2?1:-1)*1.6)+'deg)'}}>
 {Array.from(label).map((c,k)=>{const p=clamp((t+4-k*9/n)/11,0,1);return <span key={k} style={{display:'inline-block',opacity:p,transform:'translateY('+((1-p)**2*85)+'px)'}}>{c}</span>})}</div>
 {i===14&&<Img src={staticFile('fish.svg')} style={{position:'absolute',width:120,left:250+f*8,top:690-40*Math.sin(f/15)}}/>}
 {i===15&&cut===4&&<div style={{fontSize:55,position:'absolute',top:758,background:'#102b38',padding:'8px 28px'}}>tinyfish-demo-gilt.vercel.app</div>}
 </AbsoluteFill>
}
function Edit({i}:{i:number}){
 const f=useCurrentFrame();
 const cut=Math.min(4,Math.floor(f/22.5)), t=f-Math.ceil(cut*22.5);
 const type=(i<4||i>13)?[0,2,4].includes(cut):cut===2;
 const [x,y]=targets[i];
 const z=[1.7,2.5,2,2.9,2.12][cut]+t*.004;
 const pos=(p:number,dim:number)=>clamp(dim*(.50-z*p),dim*(1-z),0);
 const caption=voice[i].text;
 return <AbsoluteFill style={{background:'#102b38',fontFamily:'Arial',overflow:'hidden'}}>
 {type?<Ink i={i} cut={cut} t={t}/>:<AbsoluteFill>
 <OffthreadVideo muted src={staticFile('current-run.mp4')} startFrom={starts[i]*30} style={{width:1920,height:1080,transformOrigin:'0 0',transform:`translate(${pos(x,1920)}px,${pos(y,1080)}px) scale(${z})`}}/>
 <div style={{position:'absolute',top:42,right:48,background:'#102b38',color:'#fff6dd',padding:'10px 20px',borderLeft:'8px solid '+accents[i%4],fontSize:26,fontWeight:700}}>MARKET WATCH　/　{String(beats[i][0]).replace(/\.$/,'')}</div>
 </AbsoluteFill>}
 <div style={{position:'absolute',bottom:42,alignSelf:'center',background:'#102633',color:'white',borderLeft:'8px solid '+accents[i%4],padding:'12px 26px',fontWeight:650,fontSize:40}}>{caption}</div>
 </AbsoluteFill>
}
function Film(){return <AbsoluteFill>{voice.map((line,i)=>{const from=Math.round(i*112.5);return <Sequence key={i} from={from} durationInFrames={Math.round((i+1)*112.5)-from}><Edit i={i}/><Audio src={staticFile(line.file)}/></Sequence>})}<Audio src={staticFile('music-original.wav')} volume={.13}/></AbsoluteFill>}
export const Current=()=> <Composition id="CurrentRun" component={Film} durationInFrames={1800} fps={30} width={1920} height={1080}/>;
