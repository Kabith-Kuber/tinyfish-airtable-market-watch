import React from 'react';
import {AbsoluteFill,Img,staticFile,useCurrentFrame} from 'remotion';

const ink='#102e39';
const ease=(f:number,d:number)=>1-Math.pow(1-Math.max(0,Math.min(1,f/d)),3);
export function Bookend({closing,caption}:{closing:boolean;caption:string}) {
  const f=useCurrentFrame();
  const beat=f<29?0:f<64?1:2;
  const paper=closing?['#ffe394','#ffc499','#163842'][beat]:['#ffbb82','#bdeeff','#fcdf58'][beat];
  const color=closing&&beat===2?'#fff7e4':ink;
  const arrival=ease(f-38,45);
  const x=closing?150+arrival*765:160+ease(f,100)*1460;
  const y=closing?525-Math.sin(arrival*Math.PI)*210:550+Math.sin(x/175)*55;
  const words=closing?['The release.','The receipt.','Ready for the briefing.']:['Your competitor','just shipped.','Did you catch it?'];
  return <AbsoluteFill style={{background:paper,color,fontFamily:'Arial',overflow:'hidden'}}>
    <div style={{position:'absolute',left:84,top:70,fontSize:30,fontWeight:700,letterSpacing:1}}>Market Watch　/　{closing?'The handoff':'Competitive intelligence'}</div>
    <div style={{position:'absolute',left:72,top:145,fontSize:closing?138:174,fontWeight:800,letterSpacing:-9,transform:'translateX('+(-55*(1-ease(f-[0,29,64][beat],7)))+'px)'}}>{words[beat]}</div>
    <svg width="1920" height="900" style={{position:'absolute',top:0}}>{[0,1,2].map((n)=><path key={n} d={closing?'M-60 650 Q330 630 525 420 T990 555':'M-60 630 Q225 440 470 580 T960 560 T1480 575 T2020 490'} fill="none" stroke={['#ff763e','#30a9ca','#ec5570'][n]} strokeWidth={12-n*2} transform={'translate(0 '+(n*25)+')'} pathLength="1" strokeDasharray="1" strokeDashoffset={1-ease(f,closing?85:98)}/>)}</svg>
    <Img src={staticFile('fish.svg')} style={{position:'absolute',left:x,top:y,width:145,transform:'translate(-50%,-50%) rotate('+Math.sin(f/10)*6+'deg)'}}/>
    {closing&&<><svg viewBox="0 0 90 80" width="155" height="138" style={{position:'absolute',left:1120,top:455}}>{['M2 20 46 2 88 19 45 39Z','M48 43 88 24 88 55 48 76Z','M3 25 39 42 3 60Z'].map((d,i)=>{const t=1-ease(f-40-i*7,35);return <path key={d} d={d} fill={['#ffbf00','#18bfff','#f82b60'][i]} opacity={1-t} transform={'translate('+([100,180,-120][i]*t)+' '+([-120,60,100][i]*t)+')'}/>})}</svg><div style={{position:'absolute',top:653,left:716,fontSize:56,fontWeight:700,opacity:ease(f-64,12)}}>TinyFish　×　Airtable</div></>}
    <div style={{position:'absolute',bottom:64,left:84,right:84,borderTop:'2px solid currentColor',paddingTop:22,fontSize:38,fontWeight:600}}>{caption}</div>
  </AbsoluteFill>;
}
