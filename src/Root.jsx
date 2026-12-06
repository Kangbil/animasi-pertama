import React from 'react';
import {AbsoluteFill, Composition, useCurrentFrame, interpolate} from 'remotion';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};

const AnimeSample = () => {
  const f = useCurrentFrame();
  const walk = interpolate(f, [0, 270], [-90, 170], clamp);
  const bob = Math.sin(f / 5) * 7;
  const leg = Math.sin(f / 5) * 24;
  const arm = Math.sin(f / 5) * 18;
  const sun = interpolate(f, [0, 260], [720, 300], clamp);
  const title = interpolate(f, [225, 260], [0, 1], clamp);
  const cloud = interpolate(f, [0, 299], [-120, 900], clamp);

  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#172b52 0%,#596f9a 42%,#f4a77e 78%,#f8c99a 100%)', overflow: 'hidden'}}>
      <div style={{position:'absolute',width:230,height:230,borderRadius:'50%',background:'#ffd99a',left:245,top:sun,boxShadow:'0 0 90px 35px rgba(255,208,145,.35)'}} />
      <div style={{position:'absolute',top:190,left:cloud,width:190,height:55,borderRadius:50,background:'rgba(255,224,210,.23)'}} />
      <div style={{position:'absolute',top:280,left:cloud-330,width:240,height:60,borderRadius:50,background:'rgba(255,224,210,.2)'}} />
      <div style={{position:'absolute',bottom:330,left:-130,width:1000,height:500,borderRadius:'50% 50% 0 0',background:'#344c69'}} />
      <div style={{position:'absolute',bottom:270,right:-180,width:920,height:470,borderRadius:'50% 50% 0 0',background:'#263c5c'}} />
      <div style={{position:'absolute',bottom:0,width:'100%',height:390,background:'linear-gradient(180deg,#d9a078,#765c68)'}} />
      <div style={{position:'absolute',bottom:0,left:230,width:260,height:420,background:'#e7b58f',clipPath:'polygon(42% 0,58% 0,100% 100%,0 100%)',opacity:.9}} />
      <div style={{position:'absolute',bottom:360,left:75,width:12,height:250,background:'#342e48',borderRadius:8}} />
      <div style={{position:'absolute',bottom:520,left:18,width:130,height:90,borderRadius:'80% 0 80% 0',background:'#293f50',transform:'rotate(-22deg)'}} />
      <div style={{position:'absolute',bottom:545,left:82,width:110,height:75,borderRadius:'80% 0 80% 0',background:'#293f50',transform:'rotate(35deg)'}} />

      {/* anime-style walking character */}
      <div style={{position:'absolute',left:'50%',bottom:270,transform:'translateX('+(walk-35)+'px)'}}>
        <div style={{position:'absolute',left:12,top:65,width:58,height:130,background:'#27324d',borderRadius:'24px 24px 12px 12px',transform:'translateY('+bob+'px)'}} />
        <div style={{position:'absolute',left:4,top:73,width:72,height:36,background:'#f0d4bb',borderRadius:'18px 18px 8px 8px',transform:'rotate(-8deg)'}} />
        <div style={{position:'absolute',left:8,top:82,width:64,height:22,background:'#526f9b',borderRadius:10}} />
        <div style={{position:'absolute',left:18,top:177,width:17,height:105,background:'#28314a',borderRadius:12,transformOrigin:'top',transform:'rotate('+leg+'deg)'}} />
        <div style={{position:'absolute',left:48,top:177,width:17,height:105,background:'#28314a',borderRadius:12,transformOrigin:'top',transform:'rotate('+(-leg)+'deg)'}} />
        <div style={{position:'absolute',left:5,top:270,width:44,height:16,background:'#1c263d',borderRadius:'14px 4px 4px 8px',transform:'rotate('+(-leg/3)+'deg)'}} />
        <div style={{position:'absolute',left:48,top:270,width:44,height:16,background:'#1c263d',borderRadius:'14px 4px 4px 8px',transform:'rotate('+(leg/3)+'deg)'}} />
        <div style={{position:'absolute',left:-4,top:94,width:17,height:92,background:'#f0d4bb',borderRadius:12,transformOrigin:'top',transform:'rotate('+arm+'deg)'}} />
        <div style={{position:'absolute',left:68,top:94,width:17,height:92,background:'#f0d4bb',borderRadius:12,transformOrigin:'top',transform:'rotate('+(-arm)+'deg)'}} />
        <div style={{position:'absolute',left:12,top:-15,width:66,height:86,background:'#f3c9ad',borderRadius:'48% 48% 44% 44%',border:'3px solid #302b45'}} />
        <div style={{position:'absolute',left:6,top:-28,width:78,height:53,background:'#20243d',borderRadius:'55% 55% 28% 25%',clipPath:'polygon(0 0,100% 0,95% 72%,78% 50%,70% 100%,52% 57%,35% 100%,22% 55%,7% 80%)'}} />
        <div style={{position:'absolute',left:22,top:17,width:12,height:7,background:'#302b45',borderRadius:'50%'}} />
        <div style={{position:'absolute',left:53,top:17,width:12,height:7,background:'#302b45',borderRadius:'50%'}} />
        <div style={{position:'absolute',left:37,top:39,width:14,height:3,background:'#b56d72',borderRadius:5}} />
        <div style={{position:'absolute',left:2,top:22,width:12,height:24,background:'#f3c9ad',borderRadius:'50%'}} />
        <div style={{position:'absolute',left:75,top:22,width:12,height:24,background:'#f3c9ad',borderRadius:'50%'}} />
      </div>

      <div style={{position:'absolute',top:110,left:0,width:'100%',textAlign:'center',fontSize:28,fontWeight:700,letterSpacing:6,color:'#fff0e6',textShadow:'0 3px 12px #29334d',opacity:interpolate(f,[0,25,100,120],[0,1,1,0],clamp)}}>ANIME STORY SAMPLE</div>
      <div style={{position:'absolute',top:440,left:45,right:45,textAlign:'center',fontSize:48,lineHeight:1.25,fontWeight:800,color:'#fff4e9',textShadow:'0 4px 16px rgba(27,35,60,.7)',opacity:title,transform:'translateY('+((1-title)*35)+'px)'}}>Suatu ketika, seorang pemuda memulai langkah pertamanya.</div>
      <div style={{position:'absolute',bottom:100,left:0,width:'100%',textAlign:'center',fontSize:23,letterSpacing:3,color:'#fff0df',opacity:title}}>SEBUAH PERJALANAN DIMULAI</div>
    </AbsoluteFill>
  );
};

export const Root = () => (
  <Composition id="Judul" component={AnimeSample} durationInFrames={300} fps={30} width={720} height={1280} />
);
