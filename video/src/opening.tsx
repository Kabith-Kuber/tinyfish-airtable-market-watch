import React from 'react';
import {AbsoluteFill,Img,OffthreadVideo,staticFile,useCurrentFrame} from 'remotion';

function PartnerMark(){return <div style={{position:'absolute',right:65,top:42,display:'flex',alignItems:'center',gap:14,fontSize:27,fontWeight:750,color:'#153640',zIndex:10}}><Img src={staticFile('fish.svg')} style={{width:49}}/>TinyFish <span style={{fontWeight:400}}>×</span><svg width="40" height="37" viewBox="0 0 90 80"><path fill="#ffbf00" d="M2 20 46 2 88 19 45 39Z"/><path fill="#18bfff" d="M48 43 88 24 88 55 48 76Z"/><path fill="#f82b60" d="M3 25 39 42 3 60Z"/></svg>Airtable</div>}

function Pointer({x,y,click}:{x:number;y:number;click:number}) {
 return <div style={{position:'absolute',left:x,top:y,zIndex:5}}><div style={{position:'absolute',width:70,height:70,border:'3px solid #ff7943',borderRadius:'50%',left:-35,top:-35,opacity:Math.max(0,1-click/18),transform:`scale(${.5+click/18})`}}/><svg width="45" height="55" viewBox="0 0 45 55"><path d="M3 3L5 43L16 32L25 51L34 46L25 28L42 27Z" fill="white" stroke="#143541" strokeWidth="3"/></svg></div>;
}
export function Opening({i}:{i:number}) {
 const f=useCurrentFrame();
 const p=Math.min(1,f/35);
 const goal='Read the live Linear changelog. Return up to 3 most recent product feature launches visible. Use exact title, date, summary and linked source URL.';
 if(i===0)return <AbsoluteFill style={{background:'#ff6b35',color:'#102c38',fontFamily:'Arial',overflow:'hidden'}}>
 <PartnerMark/>
 <div style={{position:'absolute',left:80,top:105,fontSize:155,lineHeight:.97,fontWeight:900,letterSpacing:-8,zIndex:2}}>They shipped.<br/><span style={{color:'#fff8df'}}>You’re up next.</span></div>
 <div style={{position:'absolute',left:400+(1-p)*900,top:455,width:1400,height:790,transform:`perspective(1200px) rotateY(${-9+p*6}deg) rotateZ(-5deg)`,boxShadow:'0 40px 100px #44200b77',borderRadius:18,overflow:'hidden'}}><OffthreadVideo muted src={staticFile('current-run.mp4')} startFrom={96*30} style={{width:'100%'}}/></div>
 <div style={{position:'absolute',left:90,top:670,fontSize:35,fontWeight:700,background:'#fff8df',padding:'20px 25px',transform:`translateY(${(1-p)*70}px)`}}>Linear Documents →</div>
 </AbsoluteFill>;
 if(i===1)return <AbsoluteFill style={{background:'#e4eee9',color:'#183b42',fontFamily:'Arial',overflow:'hidden'}}>
 <div style={{position:'absolute',top:85,left:90,fontSize:100,fontWeight:800,letterSpacing:-4}}>One more tab to check.</div>
 {[0,1,2,3].map(k=>{const show=Math.max(0,Math.min(1,(f-k*15)/22));return <div key={k} style={{position:'absolute',left:120+k*260,top:330+k*75,width:850,height:480,background:'white',border:'1px solid #a9c2c5',boxShadow:'0 25px 55px #092c3a33',transform:`translateY(${(1-show)*500}px) rotate(${k*3-5}deg)`,opacity:show}}><div style={{padding:20,fontSize:27,background:'#193f48',color:'white'}}>linear.app/changelog　 ↻</div><OffthreadVideo muted src={staticFile('current-run.mp4')} startFrom={(3+k)*30} style={{width:'100%'}}/></div>})}
 <Pointer x={1100+Math.sin(f/25)*110} y={360+f*1.1} click={f%35}/>
 <div style={{position:'absolute',bottom:125,left:90,fontSize:23}}>Illustration · the manual checking problem</div>
 </AbsoluteFill>;
 if(i===2)return <AbsoluteFill style={{background:'#f7e2b7',fontFamily:'Arial',color:'#123440',padding:'90px'}}><div style={{fontSize:95,fontWeight:850}}>A briefing needs evidence.</div><div style={{marginTop:70,display:'flex',gap:65}}><div style={{width:600,fontSize:62,fontWeight:750,lineHeight:1.25}}>The release.<br/><span style={{color:'#dc5e30'}}>The context.</span><br/>The original link.</div><div style={{width:1040,height:590,overflow:'hidden',transform:`translateY(${Math.sin(f/30)*7}px)`,boxShadow:'0 30px 65px #57381533'}}><OffthreadVideo muted src={staticFile('current-run.mp4')} startFrom={127*30} style={{width:'100%'}}/></div></div></AbsoluteFill>;
 const typed=goal.slice(0,Math.floor(f*2));
 return <AbsoluteFill style={{background:'#faf9f6',fontFamily:'Arial',color:'#203330'}}><PartnerMark/><div style={{position:'absolute',top:225,width:'100%',textAlign:'center',fontFamily:'Georgia',fontSize:82,letterSpacing:-3}}>What should your agent find?</div><div style={{position:'absolute',left:145,top:380,width:1630,height:350,background:'#fff',borderRadius:30,border:'2px solid #e1e2df',boxShadow:'0 8px 30px #15364008',padding:42,boxSizing:'border-box'}}><div style={{fontSize:39,lineHeight:1.5,maxWidth:1470}}>{typed}<span style={{opacity:f%25<17?1:0,color:'#c87550'}}>│</span></div><div style={{position:'absolute',bottom:28,left:35,fontSize:40,color:'#8a9491'}}>＋</div><div style={{position:'absolute',right:32,bottom:26,width:64,height:64,background:f>110?'#519d84':'#dc845e',borderRadius:14,color:'white',fontSize:48,textAlign:'center',transform:`scale(${f>110&&f<116?.9:1})`}}>{f>110?'✓':'↑'}</div></div><div style={{position:'absolute',left:160,top:758,right:160,display:'flex',justifyContent:'space-between',fontSize:27,color:'#586460'}}><span>Linear changelog</span><span>{f>110?'Research requested':'TinyFish → Airtable'}</span></div><Pointer x={1708-Math.max(0,95-f)*8} y={671-Math.max(0,95-f)*3} click={Math.max(0,f-110)}/><div style={{position:'absolute',left:160,top:830,fontSize:22,color:'#6e7773'}}>Animated explanation of the research goal sent by Market Watch</div></AbsoluteFill>;
}
