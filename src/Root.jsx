import React from 'react';
import {AbsoluteFill, Composition, useCurrentFrame, interpolate, staticFile} from 'remotion';

const clamp = {extrapolateLeft:'clamp', extrapolateRight:'clamp'};

const AnimeFilm = () => {
  const f = useCurrentFrame();
  const pose = Math.floor(f / 4) % 8;
  const col = pose % 4;
  const row = Math.floor(pose / 4);
  const fade = interpolate(f,[0,18],[0,1],clamp);
  const title = interpolate(f,[245,270],[0,1],clamp);
  const cloud = interpolate(f,[0,300],[0,-120],clamp);
  const sunY = interpolate(f,[0,300],[420,330],clamp);
  return (
    <AbsoluteFill style={{background:'#182943',overflow:'hidden'}}>
      <svg width="720" height="1280" viewBox="0 0 720 1280" style={{position:'absolute',inset:0}}>
        <defs>
          <linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#263b68"/><stop offset="58%" stopColor="#8290ad"/><stop offset="100%" stopColor="#f2aa86"/>
          </linearGradient>
          <linearGradient id="road2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b9857c"/><stop offset="100%" stopColor="#493e56"/>
          </linearGradient>
          <radialGradient id="sun2"><stop offset="0%" stopColor="#fff5d7"/><stop offset="70%" stopColor="#ffd09b"/><stop offset="100%" stopColor="#f6a77e" stopOpacity="0"/></radialGradient>
          <clipPath id="poseClip"><rect x="0" y="0" width="300" height="620"/></clipPath>
        </defs>
        <rect width="720" height="1280" fill="url(#sky2)"/>
        <circle cx="530" cy={sunY} r="125" fill="#ffd5a0" opacity=".22"/>
        <circle cx="530" cy={sunY} r="82" fill="url(#sun2)"/>
        <g fill="#f6d8cb" opacity=".27" transform={`translate(${cloud} 0)`}>
          <path d="M-20 285 Q20 230 75 265 Q110 210 165 250 Q215 225 250 280 L-20 310Z"/>
          <path d="M450 225 Q490 180 535 210 Q580 165 625 205 Q675 185 720 230 L450 255Z"/>
        </g>
        <path d="M0 690 L105 555 L205 655 L325 500 L465 670 L570 540 L720 665 L720 900 L0 900Z" fill="#4a5978"/>
        <path d="M0 765 L150 635 L270 744 L420 610 L560 750 L680 640 L720 690 L720 940 L0 940Z" fill="#344766"/>
        <path d="M0 850 Q180 775 330 850 Q520 770 720 830 L720 1280 L0 1280Z" fill="#283b54"/>
        <path d="M245 1280 Q280 1040 305 900 Q320 810 352 790 Q395 840 412 940 Q453 1110 505 1280Z" fill="url(#road2)"/>
        <path d="M350 880 Q369 1030 379 1280" stroke="#f4c29c" strokeWidth="5" strokeDasharray="32 32" opacity=".55" fill="none"/>
        <g stroke="#20364b" strokeWidth="8" strokeLinecap="round">
          <path d="M80 1280 Q100 1110 72 1030 M92 1280 Q150 1120 170 1080 M635 1280 Q605 1110 644 1010 M620 1280 Q560 1130 540 1090"/>
        </g>
        <g fill="#e9a2a0"><circle cx="72" cy="1030" r="9"/><circle cx="170" cy="1080" r="8"/><circle cx="644" cy="1010" r="10"/><circle cx="540" cy="1090" r="8"/></g>
        <path d="M0 740 Q40 690 85 730 Q115 660 160 720 Q190 670 230 730 L230 900 L0 900Z" fill="#1e3048"/>
        <path d="M580 770 Q620 700 665 745 Q690 685 730 740 L730 930 L580 930Z" fill="#1d2e46"/>
        <ellipse cx="365" cy="1120" rx="115" ry="22" fill="#17243c" opacity=".45"/>
        <g opacity={fade} transform={`translate(190 ${300 + Math.sin(f*.21)*5})`}>
          <svg x="0" y="0" width="340" height="700" viewBox={`${col*300} ${row*620} 300 620`} preserveAspectRatio="xMidYMid meet" overflow="hidden">
            <image href={staticFile("anime_walk_sprite_sheet.png")} x="0" y="0" width="1200" height="1240" />
          </svg>
        </g>
      </svg>
      <div style={{position:'absolute',top:105,left:0,width:'100%',textAlign:'center',fontSize:22,letterSpacing:7,fontWeight:700,color:'#fff0df',textShadow:'0 2px 12px #27324b'}}>A SHORT ANIME FILM</div>
      <div style={{position:'absolute',top:455,left:55,right:55,textAlign:'center',fontSize:43,lineHeight:1.3,fontWeight:800,color:'#fff5e9',textShadow:'0 4px 18px #26334d',opacity:title,transform:`translateY(${(1-title)*24}px)`}}>Suatu ketika, ia memilih untuk tidak menyerah.</div>
      <div style={{position:'absolute',bottom:110,left:0,width:'100%',textAlign:'center',fontSize:19,letterSpacing:4,color:'#f8d9c4',opacity:title}}>LANGKAH KECIL • MIMPI BESAR</div>
    </AbsoluteFill>
  );
};

export const Root = () => (
  <Composition id="Judul" component={AnimeFilm} durationInFrames={300} fps={30} width={720} height={1280} />
);
