import React from 'react';
import {AbsoluteFill, Composition, useCurrentFrame, interpolate, staticFile, Audio, Img} from 'remotion';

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

  // Slow camera drift gives the painted village a gentle sense of movement.
  const cameraScale = interpolate(f,[0,299],[1.04,1.13],clamp);
  const cameraX = interpolate(f,[0,299],[0,-13],clamp);
  const cloudA = interpolate(f,[0,299],[-90,120],clamp);
  const cloudB = interpolate(f,[0,299],[100,-110],clamp);
  const light = 0.08 + Math.sin(f * 0.035) * 0.025;

  return (
    <AbsoluteFill style={{background:'#f7b17d',overflow:'hidden'}}>
      <Audio src={staticFile('bgm.wav')} volume={0.8} />
      <AbsoluteFill>
        <Img src={staticFile('village_background.jpg')} style={{width:'100%',height:'100%',objectFit:'cover',transform:`translateX(${cameraX}px) scale(${cameraScale})`,transformOrigin:'center center'}} />
      </AbsoluteFill>

      {/* Soft moving cloud wisps and warm light are subtle atmospheric motion over the real illustrated background. */}
      <div style={{position:'absolute',top:165,left:cloudA,width:260,height:62,borderRadius:'50%',background:'rgba(255,238,220,.20)',filter:'blur(20px)'}}/>
      <div style={{position:'absolute',top:260,right:cloudB,width:220,height:48,borderRadius:'50%',background:'rgba(255,238,220,.16)',filter:'blur(18px)'}}/>
      <AbsoluteFill style={{background:`linear-gradient(115deg,rgba(255,229,184,${light}),transparent 45%,rgba(255,190,130,.04))`}}/>

      {/* Sprite character: keep the existing design and walk cycle. */}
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
