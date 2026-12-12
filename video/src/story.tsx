import React from 'react';
import {AbsoluteFill,Img,OffthreadVideo,staticFile,useCurrentFrame} from 'remotion';
import {Opening} from './opening';

const titles=['Linear Documents','Bring your own key','Mobile Diffs'];
const headlines=['Catch the next release.','Your market. Too many tabs.','Bring the source to the briefing.','Live web → shared workspace.'];
export function Story({i}:{i:number}) {
 const f=useCurrentFrame();
 if(i<4)return <Opening i={i}/>;
 const outcome=i>=11;
 const enter=(delay:number)=>Math.max(0,Math.min(1,(f-delay)/24));
 return <AbsoluteFill style={{background:outcome?'#e6ede6':'#102d38',color:outcome?'#102d38':'#fff4dd',fontFamily:'Arial',overflow:'hidden'}}>
 <div style={{position:'absolute',left:88,top:66,fontSize:26,letterSpacing:3}}>MARKET WATCH / {outcome?'YOUR NEXT BRIEFING':'FROM THE LIVE WEB'}</div>
 <div style={{position:'absolute',left:88,top:125,fontSize:83,fontWeight:800,letterSpacing:-3,maxWidth:1700}}>{outcome?'Three releases. Ready to review.':headlines[i]}</div>
 <div style={{position:'absolute',left:80,top:310,width:1000,height:563,overflow:'hidden',borderRadius:16,boxShadow:'0 28px 65px #0005',transform:`perspective(1300px) rotateY(${outcome?3:-4+enter(0)*2}deg) translateY(${Math.sin(f/35)*5}px)`}}>
 <OffthreadVideo muted src={staticFile('current-run.mp4')} startFrom={(outcome?126:i===3?16:i===2?96:3)*30} style={{width:'100%',height:'100%'}}/>
 </div>
 <svg width="1920" height="1080" style={{position:'absolute',inset:0}}><path d="M 1050 610 C 1140 610 1120 450 1220 450 M 1050 610 L 1220 610 M 1050 610 C 1150 610 1130 770 1220 770" fill="none" stroke={outcome?'#418d8c':'#6bd5df'} strokeWidth="4" strokeDasharray="10 12" strokeDashoffset={-f*2}/></svg>
 {titles.map((title,k)=><div key={title} style={{position:'absolute',left:1220,top:350+k*170,width:590,height:140,background:outcome?'#fff':'#194957',border:'1px solid #75aeb766',borderRadius:12,padding:'24px 30px',boxSizing:'border-box',opacity:enter(14+k*15),transform:`translateX(${(1-enter(14+k*15))*120}px)`,boxShadow:'0 15px 40px #0002'}}>
 <div style={{fontSize:32,fontWeight:750}}>{title}</div><div style={{fontSize:23,marginTop:15,color:outcome?'#337b69':'#a5d8d8'}}>{outcome?'Summary + original source':'Linear · public changelog'}</div>
 </div>)}
 <Img src={staticFile('fish.svg')} style={{position:'absolute',width:85,left:1040+Math.min(f/90,1)*95,top:565-Math.sin(f/25)*22}}/>
 <div style={{position:'absolute',left:92,bottom:115,fontSize:25,opacity:.8}}>{outcome?'Review together · inspect the original release · prepare your briefing':'Workflow illustration using releases from the recorded run'}</div>
 </AbsoluteFill>;
}
