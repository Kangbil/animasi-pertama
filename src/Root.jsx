import React from 'react';
import {AbsoluteFill, Composition, useCurrentFrame, interpolate, staticFile, Audio} from 'remotion';

const clamp = {extrapolateLeft:'clamp', extrapolateRight:'clamp'};

const FarmerScene = () => {
  const f = useCurrentFrame();
  const t = f % 90;
  // A complete, repeating hoeing action: lift, strike, recover.
  const swing = t < 34
    ? interpolate(t,[0,34],[-0.82,0.48],clamp)
    : t < 49
      ? interpolate(t,[34,49],[0.48,0.02],clamp)
      : interpolate(t,[49,90],[0.02,-0.82],clamp);
  const torso = Math.sin((t/90)*Math.PI*2) * 1.8 + (t > 34 && t < 49 ? 3 : 0);
  const bodyLean = t < 34 ? interpolate(t,[0,34],[5,-2],clamp) : t < 49 ? interpolate(t,[34,49],[-2,7],clamp) : interpolate(t,[49,90],[7,5],clamp);
  const water = Math.sin(f*0.09)*3;
  const cloudX = (f*0.45)%900-120;
  const breeze = Math.sin(f*0.07)*4;
  const light = 0.08 + Math.sin(f*0.035)*0.025;
  const dust = t > 35 && t < 53 ? interpolate(t,[35,53],[0,1],clamp) : 0;

  return (
    <AbsoluteFill style={{background:'#a9c9bb',overflow:'hidden'}}>
      <Audio src={staticFile('bgm.wav')} volume={0.65}/>
      <svg width="100%" height="100%" viewBox="0 0 720 1280" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#91c7d0"/><stop offset="0.62" stopColor="#d8d7ad"/><stop offset="1" stopColor="#f1d7a4"/></linearGradient>
          <linearGradient id="mountain" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#668e79"/><stop offset="1" stopColor="#9ab58b"/></linearGradient>
          <linearGradient id="field" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#7caa73"/><stop offset="1" stopColor="#426f55"/></linearGradient>
          <linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#b8d4bf"/><stop offset="1" stopColor="#739f91"/></linearGradient>
          <linearGradient id="shirt" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#d9a66e"/><stop offset="1" stopColor="#9c6847"/></linearGradient>
          <filter id="soft"><feGaussianBlur stdDeviation="16"/></filter>
        </defs>
        <rect width="720" height="1280" fill="url(#sky)"/>
        <circle cx="555" cy="205" r="76" fill="#ffe9b2" opacity=".78"/>
        <circle cx="555" cy="205" r="110" fill="#ffe8b4" opacity=".22" filter="url(#soft)"/>
        <g transform={`translate(${cloudX},0)`} opacity=".62" fill="#fff4d9">
          <ellipse cx="95" cy="235" rx="83" ry="22"/><ellipse cx="145" cy="224" rx="55" ry="29"/><ellipse cx="195" cy="239" rx="70" ry="19"/>
          <ellipse cx="510" cy="320" rx="65" ry="18"/><ellipse cx="555" cy="308" rx="44" ry="25"/><ellipse cx="600" cy="321" rx="55" ry="16"/>
        </g>
        <path d="M0 490 Q110 360 220 430 Q330 300 470 420 Q590 340 720 430 L720 690 L0 690Z" fill="url(#mountain)"/>
        <path d="M0 560 Q145 460 280 535 Q435 440 720 545 L720 770 L0 770Z" fill="#8eaa78"/>
        <path d="M0 650 Q150 570 300 635 Q500 560 720 635 L720 850 L0 850Z" fill="#6e956b"/>
        <path d="M0 720 Q190 660 360 720 Q530 650 720 715 L720 930 L0 930Z" fill="#a7b77c"/>
        {/* distant rice terraces */}
        <path d="M0 750 Q170 700 350 755 T720 750" fill="none" stroke="#d0c995" strokeWidth="13" opacity=".8"/>
        <path d="M0 810 Q180 755 360 815 T720 810" fill="none" stroke="#d6cf9c" strokeWidth="12" opacity=".75"/>
        <path d="M0 875 Q170 820 360 880 T720 875" fill="none" stroke="#e0d4a0" strokeWidth="11" opacity=".7"/>
        {/* foreground paddy */}
        <path d="M0 880 Q180 835 360 890 Q550 840 720 890 L720 1280 L0 1280Z" fill="url(#field)"/>
        <path d="M0 1010 Q170 955 350 1018 Q530 965 720 1010 L720 1125 Q530 1080 350 1128 Q170 1075 0 1130Z" fill="url(#water)" opacity=".96"/>
        <path d="M0 1010 Q170 955 350 1018 Q530 965 720 1010" fill="none" stroke="#d7d0a0" strokeWidth="16"/>
        <path d="M0 1130 Q170 1075 350 1128 Q530 1080 720 1125" fill="none" stroke="#d7d0a0" strokeWidth="15"/>
        <g stroke="#e3e1b4" strokeWidth="4" opacity=".45" fill="none">
          <path d={`M70 ${1055+water} q80 -15 150 0`}/><path d={`M420 ${1080-water} q90 -15 170 0`}/><path d={`M180 ${1175-water} q65 -10 125 0`}/>
        </g>
        {/* rice shoots along the banks */}
        {Array.from({length:24},(_,i)=><g key={i} transform={`translate(${i*34-8},${1000+(i%3)*13})`} stroke="#426e4d" strokeWidth="5" strokeLinecap="round" fill="none"><path d={`M0 0 q${-8+breeze} -32 -13 -55`}/><path d={`M0 0 q${8+breeze} -38 18 -62`}/><path d="M0 0 q-2 -26 1 -42"/></g>)}
        {/* small birds */}
        <g fill="none" stroke="#526d61" strokeWidth="3" strokeLinecap="round" opacity=".7"><path d="M110 365 q13 -13 26 0 q13 -13 26 0"/><path d="M250 300 q10 -10 20 0 q10 -10 20 0"/></g>
        {/* farmer's soft ground shadow */}
        <ellipse cx="355" cy="1010" rx="105" ry="20" fill="#304b3c" opacity=".24"/>
        {/* Farmer, built in articulated layers so the hoeing motion is visible */}
        <g transform={`translate(0,${torso})`}>
          <g transform={`translate(0,0) rotate(${bodyLean} 350 680)`}>
            {/* legs and rolled trousers */}
            <path d="M337 795 Q326 860 302 920 L319 947 Q353 922 370 850 L381 805Z" fill="#465c4c" stroke="#344c40" strokeWidth="5"/>
            <path d="M375 795 Q388 865 407 924 L390 947 Q359 920 350 850 L350 805Z" fill="#566c56" stroke="#344c40" strokeWidth="5"/>
            <path d="M302 920 Q289 935 283 954 Q305 966 329 951 L319 936Z" fill="#4b4137"/>
            <path d="M390 922 Q405 937 412 955 Q390 967 371 950 L380 936Z" fill="#4b4137"/>
            {/* shirt / torso */}
            <path d="M316 610 Q345 584 385 604 Q413 632 401 713 L390 813 Q350 835 310 808 L315 715 Q295 662 316 610Z" fill="url(#shirt)" stroke="#80583e" strokeWidth="6"/>
            <path d="M320 625 Q350 651 389 624" fill="none" stroke="#edc08b" strokeWidth="7" opacity=".7"/>
            <path d="M350 641 L352 796" stroke="#80583e" strokeWidth="4" opacity=".55"/>
            {/* neck and face */}
            <path d="M345 587 L347 622 Q367 636 384 612 L377 580Z" fill="#b97850"/>
            <path d="M321 520 Q325 470 374 469 Q420 481 411 541 Q406 591 370 601 Q331 588 321 520Z" fill="#c9875d" stroke="#8d5c43" strokeWidth="5"/>
            <path d="M398 536 Q420 540 410 560 Q403 570 395 562" fill="#b97850"/>
            <path d="M340 540 Q352 546 361 540" fill="none" stroke="#563f34" strokeWidth="4" strokeLinecap="round"/>
            <path d="M370 554 Q383 560 394 550" fill="none" stroke="#71483a" strokeWidth="4" strokeLinecap="round"/>
            <path d="M365 574 Q381 583 392 572" fill="none" stroke="#75483b" strokeWidth="3" strokeLinecap="round"/>
            {/* traditional conical farmer hat */}
            <path d="M305 510 Q354 428 418 505 Q373 524 305 510Z" fill="#c9a66c" stroke="#8e754d" strokeWidth="6"/>
            <path d="M330 495 Q361 468 400 497" fill="none" stroke="#e7cc91" strokeWidth="5"/>
            <path d="M300 510 Q357 531 423 508" fill="none" stroke="#806b49" strokeWidth="8" strokeLinecap="round"/>
            {/* back arm */}
            <path d="M393 630 Q427 662 416 713 L391 739 Q371 714 377 680Z" fill="#bd7c55" stroke="#89583f" strokeWidth="5"/>
            {/* front arm and hands follow hoe shaft */}
            <g transform={`rotate(${swing*42} 333 640)`}>
              <path d="M322 632 Q292 651 290 705 L315 724 Q343 697 350 657Z" fill="#c9875d" stroke="#89583f" strokeWidth="5"/>
              <path d="M298 698 Q281 706 286 725 Q296 740 315 725 L322 710Z" fill="#c9875d" stroke="#89583f" strokeWidth="4"/>
              <path d="M307 705 Q325 720 343 713" fill="none" stroke="#e0a078" strokeWidth="5"/>
            </g>
          </g>
          {/* hoe: long wooden handle pivots at the farmer's hands */}
          <g transform={`rotate(${swing*48} 315 700)`}>
            <path d="M315 700 L485 920" stroke="#76543a" strokeWidth="13" strokeLinecap="round"/>
            <path d="M315 700 L485 920" stroke="#b78a5b" strokeWidth="4" strokeLinecap="round" opacity=".8"/>
            <path d="M460 908 Q493 924 531 910 L538 926 Q498 953 465 930Z" fill="#737b70" stroke="#424e49" strokeWidth="5"/>
            <path d="M467 914 Q499 927 532 914" fill="none" stroke="#c5c8b6" strokeWidth="3"/>
          </g>
        </g>
        {/* impact flecks when the hoe reaches the earth */}
        <g opacity={dust} fill="#d5bd82">
          <circle cx="492" cy="958" r="7"/><circle cx="523" cy="948" r="5"/><circle cx="470" cy="945" r="4"/><circle cx="510" cy="930" r="3"/>
        </g>
        {/* warm painted atmosphere */}
        <rect width="720" height="1280" fill="#ffe4b7" opacity={light}/>
        <path d="M0 1210 Q180 1175 360 1210 T720 1200" fill="none" stroke="#d2c28b" strokeWidth="7" opacity=".5"/>
      </svg>
      <div style={{position:'absolute',top:72,left:0,width:'100%',textAlign:'center',fontSize:19,letterSpacing:5,fontWeight:700,color:'#fff3d8',textShadow:'0 2px 9px #526b5a'}}>SUASANA PEDESAAN</div>
      <div style={{position:'absolute',bottom:72,left:0,width:'100%',textAlign:'center',fontSize:17,letterSpacing:3,color:'#fff1d5',textShadow:'0 2px 8px #3f594a'}}>SEHARI DI SAWAH</div>
    </AbsoluteFill>
  );
};


const CarScene = () => {
  const f = useCurrentFrame();
  const wheel = f * 13;
  const road = f * 13;
  const trees = (f * 5.5) % 900;
  const bob = Math.sin(f * 0.22) * 2.2;
  const approach = interpolate(f,[0,149],[0.86,1.14],clamp);
  const approachY = interpolate(f,[0,149],[-25,28],clamp);
  const sunPulse = 0.75 + Math.sin(f * 0.035) * 0.08;
  return (
    <AbsoluteFill style={{background:'#b7d5df',overflow:'hidden'}}>
      <Audio src={staticFile('bgm.wav')} volume={0.45}/>
      <svg width="100%" height="100%" viewBox="0 0 720 1280" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="carSky" x2="0" y2="1"><stop stopColor="#83c6e2"/><stop offset="1" stopColor="#f4d7a0"/></linearGradient>
          <linearGradient id="carPaint" x2="0.2" y2="1"><stop stopColor="#ffdb76"/><stop offset=".48" stopColor="#f28b42"/><stop offset="1" stopColor="#b94c32"/></linearGradient>
          <linearGradient id="windshield" x2="1" y2="1"><stop stopColor="#bce8ef"/><stop offset="1" stopColor="#477f91"/></linearGradient>
          <linearGradient id="roadGrad" x2="0" y2="1"><stop stopColor="#66747a"/><stop offset="1" stopColor="#303d46"/></linearGradient>
          <filter id="carShadow"><feGaussianBlur stdDeviation="15"/></filter>
        </defs>
        <rect width="720" height="1280" fill="url(#carSky)"/>
        <circle cx="555" cy="190" r="76" fill="#fff0b6" opacity={sunPulse}/>
        <g fill="#fff8e9" opacity=".65">
          <g transform={`translate(${(f*1.2)%900-180},0)`}><ellipse cx="140" cy="260" rx="76" ry="20"/><ellipse cx="190" cy="245" rx="50" ry="29"/><ellipse cx="235" cy="261" rx="67" ry="18"/></g>
          <g transform={`translate(${(f*.7)%900-300},0)`}><ellipse cx="570" cy="350" rx="65" ry="17"/><ellipse cx="610" cy="335" rx="44" ry="25"/><ellipse cx="650" cy="350" rx="58" ry="17"/></g>
        </g>
        <path d="M0 570 Q120 410 250 520 Q390 350 520 500 Q620 420 720 510 L720 880 L0 880Z" fill="#88a982"/>
        <path d="M0 660 Q140 540 280 640 Q440 520 720 650 L720 930 L0 930Z" fill="#648b68"/>
        <path d="M0 780 Q180 700 350 780 Q530 690 720 770 L720 1030 L0 1030Z" fill="#9caa70"/>
        <path d="M0 870 L720 870 L720 1280 L0 1280Z" fill="url(#roadGrad)"/>
        <path d="M0 870 L720 870" stroke="#e7d6a1" strokeWidth="18"/>
        <g opacity=".9" fill="none" stroke="#f4e7bd" strokeWidth="13" strokeLinecap="round">
          {Array.from({length:4},(_,i)=>{const y=890+((i*120+road)%480);return <path key={i} d={`M360 ${y} l0 72`}/>;})}
        </g>
        <g>
          {Array.from({length:9},(_,i)=>{
            const x=((i*150-trees+1080)%1080)-180;
            const y=700+(i%3)*24;
            return <g key={i} transform={`translate(${x},${y})`}>
              <path d="M-8 90 L-4 20 L12 20 L18 90Z" fill="#76563d"/>
              <circle cx="4" cy="0" r="45" fill={i%2?'#477c58':'#568b5e'}/>
              <circle cx="-18" cy="16" r="28" fill="#6a9a69"/>
              <circle cx="24" cy="18" r="25" fill="#3f744f"/>
            </g>;
          })}
        </g>
        <ellipse cx="360" cy={1050+bob} rx="205" ry="38" fill="#101b22" opacity=".38" filter="url(#carShadow)"/>
        <g transform={`translate(0,${bob})`}>
          <g transform={`translate(360 ${900+approachY}) scale(${approach}) translate(-360 -900)`}>
          {/* rear motion streaks */}
          <g stroke="#fff2cf" strokeWidth="5" strokeLinecap="round" opacity=".55">
            <path d="M105 916 L205 916"/><path d="M82 950 L180 950"/><path d="M130 984 L195 984"/>
          </g>
          {/* car body */}
          <path d="M126 934 Q143 884 216 858 L280 784 Q305 748 365 746 L465 751 Q504 756 531 801 L585 865 Q620 881 628 925 L620 988 Q610 1017 572 1021 L151 1021 Q111 1007 112 970Z" fill="url(#carPaint)" stroke="#873f2d" strokeWidth="9"/>
          <path d="M244 858 L302 790 Q321 771 367 770 L447 774 Q474 778 493 813 L522 860Z" fill="url(#windshield)" stroke="#8a4933" strokeWidth="8"/>
          <path d="M380 773 L378 858" stroke="#f7c16b" strokeWidth="8"/>
          <path d="M253 864 L514 864" stroke="#ffe1a0" strokeWidth="7" opacity=".75"/>
          <path d="M143 921 Q360 900 610 921" fill="none" stroke="#ffca73" strokeWidth="9" opacity=".8"/>
          <path d="M119 951 Q360 935 625 951" fill="none" stroke="#8d3e2c" strokeWidth="5"/>
          <rect x="129" y="918" width="42" height="25" rx="10" fill="#fff3c7" stroke="#9b5436" strokeWidth="5"/>
          <rect x="574" y="918" width="40" height="25" rx="10" fill="#fff3c7" stroke="#9b5436" strokeWidth="5"/>
          <path d="M195 980 Q360 1000 548 980" fill="none" stroke="#f5b45f" strokeWidth="8"/>
          <rect x="319" y="952" width="82" height="26" rx="9" fill="#a94a32" opacity=".75"/>
          {/* wheels with rotating spokes */}
          {[220,520].map((x)=><g key={x}>
            <circle cx={x} cy="1000" r="57" fill="#202a31" stroke="#111a20" strokeWidth="9"/>
            <circle cx={x} cy="1000" r="35" fill="#b9c4c2" stroke="#53616a" strokeWidth="7"/>
            <g transform={`rotate(${wheel} ${x} 1000)`} stroke="#687982" strokeWidth="6" strokeLinecap="round">
              <path d={`M${x} 970 V1030 M${x-30} 1000 H${x+30} M${x-21} 979 L${x+21} 1021 M${x+21} 979 L${x-21} 1021`}/>
            </g>
            <circle cx={x} cy="1000" r="10" fill="#e3e5d9"/>
          </g>)}
          <path d="M147 1020 Q360 1040 586 1020" stroke="#442e2b" strokeWidth="8" fill="none"/>
          </g>
        </g>
        <g fill="#fff4d6" opacity=".7"><circle cx={90+(f*7)%500} cy="1100" r="5"/><circle cx={170+(f*5)%400} cy="1140" r="4"/><circle cx={520+(f*6)%300} cy="1080" r="5"/></g>
      </svg>
      <div style={{position:'absolute',top:76,width:'100%',textAlign:'center',fontSize:18,letterSpacing:6,fontWeight:800,color:'#fff8e7',textShadow:'0 3px 10px #405c58'}}>PERJALANAN SORE</div>
      <div style={{position:'absolute',bottom:72,width:'100%',textAlign:'center',fontSize:17,letterSpacing:4,color:'#fff4dc',textShadow:'0 2px 8px #263b43'}}>MELAJU MENEMBUS JALAN</div>
    </AbsoluteFill>
  );
};

export const Root = () => (
  <>
    <Composition id="Judul" component={FarmerScene} durationInFrames={300} fps={30} width={720} height={1280}/>
    <Composition id="Mobil" component={CarScene} durationInFrames={150} fps={30} width={720} height={1280}/>
  </>
);
