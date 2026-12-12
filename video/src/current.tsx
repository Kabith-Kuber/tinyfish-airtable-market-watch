import React from 'react';
import {AbsoluteFill,Audio,Composition,Img,OffthreadVideo,Sequence,staticFile,useCurrentFrame} from 'remotion';
import voice from './narration.json';
import {Bookend} from './bookend';
import beats from './beats.json';
import {Story} from './story';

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
 const theme=(i+cut)%3;
 const paper=['#102b38','#ffe3aa','#b5e8e5'][theme];
 const accent=['#72cfdb','#c76b40','#36898f'][theme];
 const label=String(beats[i][0]);
 const n=label.length;
 const size=Math.min(290,2750/(n*.85));
 return <AbsoluteFill style={{background:paper,color:theme===0?'#fff5dc':'#132d38',justifyContent:'center',alignItems:'center',overflow:'hidden'}}>
 <div style={{position:'absolute',inset:-180,background:`radial-gradient(circle at ${30+f*.18}% ${35+Math.sin(f/24)*10}%, ${accent}88, transparent 28%),radial-gradient(circle at 85% 90%, #ffffff44, transparent 36%)`,filter:'blur(18px)',transform:`scale(${1.05+Math.sin(f/50)*.03})`}}/>
 <div style={{position:'absolute',inset:0,opacity:.24,backgroundImage:'linear-gradient(90deg, transparent 49%, currentColor 50%, transparent 51%),linear-gradient(0deg, transparent 49%, currentColor 50%, transparent 51%)',backgroundSize:'120px 120px',transform:`perspective(700px) rotateX(58deg) translateY(${(f*1.8)%120}px) scale(1.4)`,transformOrigin:'center bottom'}}/>
 <svg width="1920" height="1080" style={{position:'absolute',inset:0}} aria-hidden="true">
 {theme===1&&[0,1,2,3,4].map(j=><circle key={j} cx={1440-f*2} cy={420+f} r={90+j*155+t} fill='none' stroke={accent} strokeWidth={6+j} opacity={.35}/>)}
 {theme===2&&[0,1,2,3,4].map(j=><path key={j} d={'M '+(-600+j*450+f*2)+' 1160 l 950 -1300'} stroke={accent} strokeWidth={80} opacity={.13}/>)}
 {theme===0&&Array.from({length:28},(_,k)=>{const y=k*39-40;const wave=Math.sin((f+k)*.055)*95;return <path key={k} d={`M -180 ${y+wave} C 290 ${y-340+wave} 730 ${y+460-wave} 1120 ${y+20} S 1670 ${y-240+wave} 2110 ${y+125}`} fill="none" stroke={accent} opacity={.20+k*.007} strokeWidth={k%7===0?9:3}/>})}
 </svg>
 <div style={{position:'relative',fontWeight:950,fontSize:size,letterSpacing:-size*.065,whiteSpace:'pre',textShadow:`0 18px 50px ${accent}88`,transform:`translateY(${Math.sin(f/14)*7}px) rotate(${Math.sin(f/32)*1.6}deg)`,zIndex:2}}>
 {Array.from(label).map((c,k)=>{const p=clamp((t+4-k*9/n)/11,0,1);return <span key={k} style={{display:'inline-block',opacity:p,transform:'translateY('+((1-p)**2*85)+'px)'}}>{c}</span>})}</div>
 {i===14&&<Img src={staticFile('fish.svg')} style={{position:'absolute',width:120,left:250+f*8,top:690-40*Math.sin(f/15),filter:`drop-shadow(0 0 24px ${accent})`}}/>}
 {i===15&&cut===2&&<div style={{fontSize:55,position:'absolute',top:758,background:'#102b38',padding:'8px 28px'}}>tinyfish-demo-gilt.vercel.app</div>}
 </AbsoluteFill>
}
function Edit({i}:{i:number}){
 const f=useCurrentFrame();
 const cut=i<4||i>13?2:0, t=f;
 const type=i<4||i===11||i===14;
 const [x,y]=targets[i];
 const z=[1.04,1.18,1.18][cut]+t*.00055;
 const pos=(p:number,dim:number)=>clamp(dim*(.50-z*p),dim*(1-z),0);
 const caption=voice[i].text;
 if(i===15)return <Bookend closing caption={caption}/>;
 return <AbsoluteFill style={{background:'#102b38',fontFamily:'Arial',overflow:'hidden'}}>
 {type?<Story i={i}/>:<AbsoluteFill>
 <div style={{position:'absolute',inset:0,background:'radial-gradient(circle at 65% 40%, #3cb6c844, transparent 35%),#102b38'}}/>
 <div style={{position:'absolute',left:70+Math.sin(f/26)*18,top:55,width:1780,height:970,border:'1px solid #7fd5dc55',boxShadow:'0 30px 100px #06151d99',transform:`perspective(1000px) rotateY(${Math.sin(f/40)*1.5}deg) rotateX(${Math.sin(f/52)*.8}deg)`}}/>
 <OffthreadVideo muted src={staticFile('current-run.mp4')} startFrom={starts[i]*30} style={{position:'absolute',left:70,top:55,width:1780,height:970,transformOrigin:'center',transform:`scale(${z})`,objectFit:'cover',filter:'saturate(1.08) contrast(1.03)'}}/>
 <div style={{position:'absolute',left:70,top:55,width:1780,height:970,background:'linear-gradient(110deg, transparent 30%, #7fe0e822 48%, transparent 56%)',backgroundPosition:`${(f*18)%2100}px 0`,backgroundSize:'900px 100%',mixBlendMode:'screen'}}/>
 <div style={{position:'absolute',top:42,right:48,background:'#102b38',color:'#fff6dd',padding:'10px 20px',borderLeft:'8px solid '+accents[i%4],fontSize:26,fontWeight:700}}>MARKET WATCH　/　{String(beats[i][0]).replace(/\.$/,'')}</div>
 </AbsoluteFill>}
 <div style={{position:'absolute',bottom:42,alignSelf:'center',background:'#102633',color:'white',borderLeft:'8px solid '+accents[i%4],padding:'12px 26px',fontWeight:650,fontSize:40}}>{caption}</div>
 </AbsoluteFill>
}
const endFrame=Math.ceil((voice.at(-1)!.start+voice.at(-1)!.seconds)*30)+15;
function Film(){return <AbsoluteFill>{voice.map((line,i)=>{const from=Math.round(line.start*30);return <Sequence key={i} from={from} durationInFrames={(i+1<voice.length?Math.round(voice[i+1].start*30):Math.ceil((line.start+line.seconds+.55)*30))-from}><Edit i={i}/><Audio src={staticFile(line.file)}/></Sequence>})}<Audio src={staticFile('music-original.wav')} loop volume={.13}/></AbsoluteFill>}
export const Current=()=> <Composition id="CurrentRun" component={Film} durationInFrames={Math.ceil((voice[15].start+voice[15].seconds+.55)*30)} fps={30} width={1920} height={1080}/>;





