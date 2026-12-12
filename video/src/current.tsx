import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import beats from './beats.json';
import voice from './narration.json';
import {Bookend} from './bookend';

const colors=['#ffbc93','#b5e5ff','#ffdd70','#142f39','#a6e4e3','#ffc9ad','#bcd4ff','#ffe290','#cde5ad','#c8dbff','#ffbfaa','#172f39','#ffe29a','#b9e6db','#ffd28d','#173742'];
const citations=['linear.app/changelog/2026-12-03-linear-documents','linear.app/changelog/2026-11-12-bring-your-own-key','linear.app/changelog/2026-11-04-mobile-diffs'];
function Shot({i}:{i:number}){
 const f=useCurrentFrame();
 const [title,line,,source]=beats[i];
 const reveal=Math.max(0,1-f/10)**2;
 const dark=[3,11,15].includes(i);
 const ink=dark?'#fff9e7':'#132f39';
 if(i===14)return <Bookend closing caption={String(line)}/>;
 return <AbsoluteFill style={{background:colors[i],color:ink,fontFamily:'Arial',overflow:'hidden',padding:'54px 82px'}}>
 <div style={{fontSize:26,fontWeight:700,letterSpacing:2}}>MARKET WATCH　/　{['THE QUESTION','THE TABS','THE BRIEF','THE AGENT'][i]??(i===15?'TRY IT':i<8?'LIVE RESEARCH':i<11?'THE RELEASES':'THE RECEIPT')}</div>
 <div style={{fontSize:source?82:150,letterSpacing:source?-4:-8,fontWeight:800,marginTop:source?12:110,transform:'translateX('+(-60*reveal)+'px) scale('+(1+.07*reveal)+')',transformOrigin:'left'}}>{i===11?Math.min(3,1+Math.floor(f/8))+' releases.':title}</div>
 {source?<div style={{position:'absolute',top:202,left:82,right:82,height:695,overflow:'hidden',border:'2px solid '+ink}}>
 <OffthreadVideo muted src={staticFile('current-run.mp4')} startFrom={Number(source)*30} style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:i===13?'center':'center 40%',transform:'scale('+(1.01+f*.00055)+')',transformOrigin:i===13?'center':'36% 45%'}}/>
 {i>=8&&i<=10&&<div style={{position:'absolute',bottom:18,left:20,background:'#102d39',color:'white',padding:'12px 20px',fontSize:30,transform:'translateX('+(-600*Math.max(0,1-f/14)**3)+'px)'}}>{citations[i-8]}</div>}
 </div>:<div style={{position:'absolute',top:472,left:84,right:84,borderTop:'3px solid currentColor',height:300}}>
 <Img src={staticFile('fish.svg')} style={{position:'absolute',width:152,left:i===15?15+Math.sin(f/20)*12:(f*8)%1400,top:58+Math.sin(f/14)*20}}/>
 <div style={{position:'absolute',right:10,top:135,fontSize:55,fontWeight:700,transform:'translateX('+(reveal*200)+'px)'}}>{['Did you catch it?','Linear　 /　 Asana','What actually shipped?','TinyFish × Airtable'][i]??'tinyfish-demo-gilt.vercel.app'}</div></div>}
 <div style={{position:'absolute',bottom:62,left:82,right:82,fontSize:39,fontWeight:600}}>{line}</div>
 <div style={{position:'absolute',bottom:0,left:0,height:10,width:((i+f/112.5)/16*100)+'%',background:ink}}/>
 </AbsoluteFill>;
}
function Film(){return <AbsoluteFill>{voice.map((line,i)=>{const start=Math.round(i*112.5);return <Sequence key={i} from={start} durationInFrames={Math.round((i+1)*112.5)-start}><Shot i={i}/><Audio src={staticFile(line.file)}/></Sequence>})}<Audio src={staticFile('music-original.wav')} volume={.13}/></AbsoluteFill>}
export const Current=()=> <Composition id="CurrentRun" component={Film} durationInFrames={1800} fps={30} width={1920} height={1080}/>;
