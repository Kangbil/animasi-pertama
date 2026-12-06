import React from 'react';
import {AbsoluteFill, Composition, useCurrentFrame, interpolate, staticFile, Audio} from 'remotion';

const clamp = {extrapolateLeft:'clamp', extrapolateRight:'clamp'};

const AnimeFilm = () => {
  const f = useCurrentFrame();
  const walking = f < 165;
  const pose = walking ? Math.floor(f / 5) % 8 : 0;
  const col = pose % 4;
  const row = Math.floor(pose / 4);
  const fade = interpolate(f,[0,18],[0,1],clamp);
  const title = interpolate(f,[245,270],[0,1],clamp);
  const x = interpolate(f,[0,165,225],[105,245,245],clamp);
  const bob = walking ? Math.sin(f * 0.22) * 5 : Math.sin(f * 0.045) * 1.5;
  const scale = interpolate(f,[0,165,225],[0.92,1,1],clamp);

  return (
    <AbsoluteFill style={{background:'#f7b17d',overflow:'hidden'}}>
      <Audio src={staticFile('bgm.wav')} volume={0.22} />
      {/* Painted-looking 2D village environment built from layered shapes, not an SVG backdrop */}
      <AbsoluteFill style={{background:'linear-gradient(180deg,#53658d 0%,#9a91a0 34%,#f5ad7d 63%,#f8c18b 100%)'}} />
      <div style={{position:'absolute',top:250,left:470,width:210,height:210,borderRadius:'50%',background:'radial-gradient(circle,#fff5d4 0%,#ffd9a1 45%,rgba(255,194,137,0) 72%)'}}/>
      <div style={{position:'absolute',top:315,left:535,width:88,height:88,borderRadius:'50%',background:'#ffe2ad',boxShadow:'0 0 75px 35px rgba(255,205,151,.35)'}}/>
      <div style={{position:'absolute',top:90,left:-100,width:450,height:260,borderRadius:'50%',background:'rgba(255,224,211,.18)',filter:'blur(18px)'}}/>
      <div style={{position:'absolute',top:145,right:-80,width:390,height:180,borderRadius:'50%',background:'rgba(255,224,211,.16)',filter:'blur(20px)'}}/>

      {/* Distant hills */}
      <div style={{position:'absolute',top:490,left:-120,width:520,height:390,background:'#64718a',clipPath:'polygon(0 65%,22% 32%,39% 52%,61% 12%,78% 44%,100% 26%,100% 100%,0 100%)'}}/>
      <div style={{position:'absolute',top:550,right:-140,width:560,height:340,background:'#465c72',clipPath:'polygon(0 48%,20% 20%,43% 53%,66% 12%,100% 50%,100% 100%,0 100%)'}}/>
      <div style={{position:'absolute',top:690,left:0,width:'100%',height:260,background:'linear-gradient(180deg,#45644e,#294c46)'}}/>
      <div style={{position:'absolute',top:780,left:-60,width:840,height:240,background:'#65804e',clipPath:'polygon(0 30%,20% 8%,42% 28%,66% 4%,100% 26%,100% 100%,0 100%)'}}/>

      {/* Rice fields and village houses */}
      <div style={{position:'absolute',top:835,left:0,width:'100%',height:160,background:'repeating-linear-gradient(0deg,rgba(235,205,116,.22) 0 3px,transparent 3px 20px),linear-gradient(90deg,#4d754e,#7d9257,#3e6a4e)'}}/>
      <div style={{position:'absolute',top:690,left:45,width:185,height:145,background:'#e7c9a0',border:'5px solid #6e554e',boxShadow:'inset 0 -22px #b18b72'}}>
        <div style={{position:'absolute',top:-45,left:-15,width:210,height:58,background:'#914e45',clipPath:'polygon(50% 0,100% 100%,0 100%)'}}/>
        <div style={{position:'absolute',top:45,left:68,width:42,height:75,background:'#594d50',border:'4px solid #f1d5ad'}}/>
        <div style={{position:'absolute',top:38,left:15,width:35,height:35,background:'#8ca4a1',border:'4px solid #f1d5ad'}}/>
      </div>
      <div style={{position:'absolute',top:760,right:35,width:145,height:112,background:'#d9b88f',border:'4px solid #76584b'}}>
        <div style={{position:'absolute',top:-37,left:-12,width:165,height:48,background:'#8e5145',clipPath:'polygon(50% 0,100% 100%,0 100%)'}}/>
        <div style={{position:'absolute',top:35,left:54,width:35,height:75,background:'#594d50',border:'3px solid #f1d5ad'}}/>
      </div>

      {/* Foreground trees */}
      <div style={{position:'absolute',left:18,top:565,width:24,height:430,background:'#493b3a',borderRadius:12,transform:'rotate(5deg)'}}/>
      <div style={{position:'absolute',left:-75,top:420,width:300,height:280,borderRadius:'50%',background:'radial-gradient(circle at 60% 45%,#8ba45c,#385b49 70%)',boxShadow:'35px 45px 0 -18px #466b4c,-30px 65px 0 -12px #52764e'}}/>
      <div style={{position:'absolute',right:22,top:610,width:20,height:365,background:'#493b3a',borderRadius:12,transform:'rotate(-4deg)'}}/>
      <div style={{position:'absolute',right:-100,top:480,width:290,height:260,borderRadius:'50%',background:'radial-gradient(circle at 40% 45%,#91a65c,#355b49 72%)',boxShadow:'-35px 48px 0 -15px #4c704d,25px 70px 0 -12px #55784f'}}/>

      {/* Road perspective */}
      <div style={{position:'absolute',left:0,top:870,width:'100%',height:410,background:'linear-gradient(180deg,#ad806e 0%,#8c6b68 48%,#594e60 100%)',clipPath:'polygon(42% 0,58% 0,100% 100%,0 100%)'}}/>
      <div style={{position:'absolute',left:'49%',top:930,width:7,height:300,background:'repeating-linear-gradient(180deg,rgba(255,222,174,.65) 0 26px,transparent 26px 52px)',transform:'perspective(200px) rotateX(10deg)'}}/>
      <div style={{position:'absolute',bottom:0,left:0,width:'100%',height:120,background:'linear-gradient(180deg,transparent,rgba(35,42,59,.35))'}}/>

      {/* Sprite character: walk forward, then settle and hold a final pose */}
      <div style={{position:'absolute',left:x,top:330+bob,width:340,height:700,opacity:fade,transform:`scale(${scale})`,transformOrigin:'center bottom',backgroundImage:`url(${staticFile('anime_walk_sprite_sheet.png')})`,backgroundRepeat:'no-repeat',backgroundSize:'1360px 1400px',backgroundPosition:`-${col*340}px -${row*700}px`,filter:'drop-shadow(0 12px 12px rgba(25,30,45,.3))'}}/>

      <div style={{position:'absolute',top:95,left:0,width:'100%',textAlign:'center',fontSize:22,letterSpacing:7,fontWeight:700,color:'#fff0df',textShadow:'0 2px 12px #27324b'}}>A SHORT ANIME FILM</div>
      <div style={{position:'absolute',top:455,left:55,right:55,textAlign:'center',fontSize:43,lineHeight:1.3,fontWeight:800,color:'#fff5e9',textShadow:'0 4px 18px #26334d',opacity:title,transform:`translateY(${(1-title)*24}px)`}}>Suatu ketika, ia memilih untuk tidak menyerah.</div>
      <div style={{position:'absolute',bottom:110,left:0,width:'100%',textAlign:'center',fontSize:19,letterSpacing:4,color:'#f8d9c4',opacity:title}}>LANGKAH KECIL • MIMPI BESAR</div>
    </AbsoluteFill>
  );
};

export const Root = () => (
  <Composition id="Judul" component={AnimeFilm} durationInFrames={300} fps={30} width={720} height={1280} />
);
