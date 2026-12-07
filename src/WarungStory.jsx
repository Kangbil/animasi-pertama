import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';

const clamp={extrapolateLeft:'clamp',extrapolateRight:'clamp'};
const captions=[
  'Warung ini, dulu hampir tutup.\\nTiap hari yang datang cuma 2 orang, kadang malah gak ada sama sekali.',
  'Pemiliknya, seorang ibu tua, udah mau nyerah.\\nUdah dihitung, uangnya tinggal cukup buat 3 hari lagi.',
  'Tapi di hari ke-3, ada 1 hal aneh yang terjadi.\\nSeorang anak kecil datang, beli 1 gorengan, terus bilang,',
  '“Bu, gorengannya enak banget.\\nBesok saya ajak temen-temen saya, ya.”',
  'Besoknya, anak itu datang bawa 5 temennya.\\nLusanya, 5 temen itu bawa temen-temennya lagi.',
  'Sebulan kemudian, warung yang dulu sepi itu,\\nsekarang antriannya sampai ke jalan.',
  'Ibu itu sampai nangis. Dia bilang,',
  '“Ternyata rezeki itu bukan datang dari tempat yang ramai,\\ntapi dari 1 orang kecil yang tulus bilang enak.”',
  'Jadi kalau hari ini usahamu masih sepi, jangan tutup dulu.\\nSiapa tau besok, 1 orang itu datang.',
  'Menurut kalian, warung apa yang pernah kalian tolong kayak gini?\\nCoba komen.'
];

const Mother=({x=0,cry=false,smile=false,scale=1})=>{const f=useCurrentFrame();const bob=Math.sin(f*.075)*2.5;const arm=Math.sin(f*.055)*1.8;return <g transform={`translate(${x} ${bob}) scale(${scale})`}>
  <ellipse cx="0" cy="965" rx="80" ry="15" fill="#49392f" opacity=".22"/>
  <path d="M-54 690 Q-82 735 -74 890 L-95 960 Q0 1000 95 960 L72 880 Q85 740 52 690Z" fill="#8b6254" stroke="#69483f" strokeWidth="7"/>
  <g transform={`rotate(${arm} 0 730)`}><path d="M-42 720 Q-90 790 -93 850 L-66 870 L-26 800 M42 720 Q85 790 90 850 L65 870 L25 800" fill="none" stroke="#c58b69" strokeWidth="27" strokeLinecap="round"/></g>
  <path d="M-57 670 Q-80 610 -48 530 Q-30 480 0 480 Q48 480 61 540 Q80 620 54 690Z" fill="#eee0c5" stroke="#9a8064" strokeWidth="7"/>
  <ellipse cx="0" cy="560" rx="56" ry="68" fill="#d99d77" stroke="#9b684f" strokeWidth="6"/>
  <path d="M-61 555 Q-60 460 0 458 Q63 458 62 560 Q30 520 0 520 Q-30 520 -61 555Z" fill="#f0e5d0" stroke="#a58b6f" strokeWidth="7"/>
  <path d="M-28 560 Q-18 568 -9 560 M12 560 Q22 568 31 560" stroke="#49372f" strokeWidth="6" strokeLinecap="round" fill="none"/>
  <path d={smile?'M-18 594 Q0 615 20 594':'M-16 605 Q0 595 16 605'} stroke="#8b4f48" strokeWidth="5" fill="none" strokeLinecap="round"/>
  {cry&&<g fill="#8dc4d1"><path d="M-27 570 Q-40 594 -27 600 Q-14 594 -27 570Z"/><path d="M27 570 Q14 594 27 600 Q40 594 27 570Z"/></g>}
</g>;};

const Child=({x=0,y=0,scale=1,shirt='#477f9b'})=>{const f=useCurrentFrame();const bob=Math.sin(f*.14)*4;const step=Math.sin(f*.075)*3;return <g transform={`translate(${x+step} ${y+bob}) scale(${scale})`}>
  <ellipse cx="0" cy="940" rx="34" ry="9" fill="#49392f" opacity=".2"/>
  <path d="M-24 790 L-31 900 L-14 930 L-3 850 L8 930 L27 920 L22 790Z" fill="#465367" stroke="#293c4b" strokeWidth="5"/>
  <path d="M-32 700 Q-47 735 -32 815 L32 815 Q48 740 30 700Z" fill={shirt} stroke="#344c5a" strokeWidth="6"/>
  <path d="M-27 720 L-57 785 M27 720 L54 778" stroke="#c98762" strokeWidth="17" strokeLinecap="round"/>
  <circle cx="0" cy="650" r="38" fill="#d99b75" stroke="#8c5d49" strokeWidth="5"/>
  <path d="M-39 645 Q-33 595 4 605 Q37 602 40 648 Q15 628 -3 633 Q-20 640 -39 645Z" fill="#302a28"/>
  <circle cx="-13" cy="654" r="4" fill="#2e2926"/><circle cx="13" cy="654" r="4" fill="#2e2926"/>
  <path d="M-11 675 Q0 686 12 675" stroke="#884c43" strokeWidth="4" fill="none" strokeLinecap="round"/>
</g>;};

const ShopBackground=({busy=false})=><svg viewBox="0 0 720 1280" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
  <defs><linearGradient id="skyshop" x2="0" y2="1"><stop stopColor="#9fc8c0"/><stop offset="1" stopColor="#f0d1a4"/></linearGradient></defs>
  <rect width="720" height="1280" fill="url(#skyshop)"/>
  <circle cx="560" cy="185" r="74" fill="#ffe8b3" opacity=".8"/>
  <path d="M0 500 Q180 420 350 490 T720 470 L720 1280 L0 1280Z" fill="#a8a17b"/>
  <rect x="48" y="420" width="624" height="560" rx="8" fill="#e8d2ad" stroke="#805746" strokeWidth="18"/>
  <path d="M25 460 L360 275 L695 460Z" fill="#a65342" stroke="#704437" strokeWidth="12"/>
  <rect x="75" y="470" width="570" height="65" fill="#f3dcb7"/>
  {Array.from({length:9},(_,i)=><rect key={i} x={75+i*71} y="470" width="35" height="65" fill={i%2?'#b75e4b':'#f2dfbd'}/>)}
  <rect x="90" y="550" width="540" height="220" fill="#78938b" stroke="#77503f" strokeWidth="12"/>
  <path d="M360 550 V770 M90 665 H630" stroke="#e5d1ad" strokeWidth="9"/>
  <rect x="55" y="790" width="610" height="155" rx="8" fill="#8a583d" stroke="#5c3b30" strokeWidth="12"/>
  <rect x="85" y="825" width="550" height="80" rx="8" fill="#d7a05e"/>
  {Array.from({length:7},(_,i)=><ellipse key={i} cx={125+i*78} cy="855" rx="28" ry="15" fill="#c97b32" stroke="#99542b" strokeWidth="4"/>)}
  <path d="M0 1010 Q180 970 360 1015 T720 1005 L720 1280 L0 1280Z" fill="#8c775d"/>
  <text x="360" y="445" textAnchor="middle" fontSize="38" fontWeight="bold" fill="#70483a" letterSpacing="4">WARUNG BU SARI</text>
  {busy&&Array.from({length:8},(_,i)=><g key={i} opacity=".95"><circle cx={65+i*83} cy="1080" r="25" fill="#d99b75"/><path d={`M${40+i*83} 1110 h50 l15 105 h-80Z`} fill={['#507e91','#a56c52','#66805d','#b58a4d'][i%4]}/></g>)}
</svg>;

const StoryScene=({index})=>{
  const f=useCurrentFrame();
  const local=f;
  const fade=interpolate(local,[0,18,220,239],[0,1,1,0],clamp);
  const bob=Math.sin(local*.09)*5;
  const caption=captions[index];
  const busy=index>=6;
  return <AbsoluteFill style={{background:'#182c35',opacity:fade}}>
    <ShopBackground busy={busy}/>
    <svg viewBox="0 0 720 1280" width="100%" height="100%" style={{position:"absolute",inset:0}}>{index===0&&<><Mother x={500} scale={.82}/><text x="360" y="170" textAnchor="middle" fill="#fff6df" fontSize="42" fontWeight="bold">HANYA DUA PEMBELI</text></>}
    {index===1&&<><Mother x={500} cry/><g transform="translate(165 830)"><rect x="-95" y="-25" width="190" height="115" rx="14" fill="#f5e6c8" stroke="#79533e" strokeWidth="7"/><text x="0" y="20" textAnchor="middle" fill="#5e4738" fontSize="25">UANG TERSISA</text><text x="0" y="62" textAnchor="middle" fill="#9d4f40" fontSize="30" fontWeight="bold">3 HARI</text></g></>}
    {index===2&&<><Mother x={500}/><g transform={`translate(230 ${bob})`}><Child x={0} y={0}/></g><path d="M260 930 Q350 880 430 930" fill="none" stroke="#d7b783" strokeWidth="8" strokeDasharray="10 12"/></>}
    {index===3&&<><Mother x={500} smile/><Child x={230} y={0}/><g transform="translate(340 830)"><ellipse cx="0" cy="0" rx="55" ry="22" fill="#d78b3f"/><path d="M-25 -8 Q0 -35 25 -8" fill="#f0b65d"/></g><path d="M270 540 Q390 480 450 540" fill="none" stroke="#fff2d7" strokeWidth="5" strokeDasharray="9 10"/></>}
    {index===4&&<><Mother x={500} smile/>{[150,265,380,480,590].map((x,i)=><Child key={i} x={x} y={i%2?20:-5} scale={.65} shirt={['#477f9b','#b16c52','#66845f','#a58a4e','#765f91'][i]}/> )}</>}
    {index===5&&<><Mother x={500} smile/>{[70,160,250,340,430,550,640].map((x,i)=><Child key={i} x={x} y={i%2?5:35} scale={.56}/> )}<g fill="#fff0c8" opacity=".8"><circle cx="120" cy="390" r="8"/><circle cx="590" cy="330" r="7"/><circle cx="340" cy="270" r="6"/></g></>}
    {index===6&&<><Mother x={500} smile/>{Array.from({length:8},(_,i)=><Child key={i} x={42+i*88} y={i%2?0:35} scale={.58} shirt={['#477f9b','#b16c52','#66845f','#a58a4e'][i%4]}/> )}<text x="360" y="240" textAnchor="middle" fill="#fff8e6" fontSize="45" fontWeight="bold">RAMAI SAMPAI JALAN!</text></>}
    {index===7&&<><Mother x={360} cry scale={1.18}/><path d="M300 530 Q360 490 420 530" stroke="#fff0d8" strokeWidth="7" fill="none"/></>}
    {index===8&&<><Mother x={500} smile/><Child x={225} y={0}/><text x="360" y="250" textAnchor="middle" fill="#fff8e6" fontSize="44" fontWeight="bold">JANGAN MENYERAH</text></>}
    {index===9&&<><Mother x={500} smile/><Child x={220} y={0}/><rect x="110" y="300" width="500" height="100" rx="24" fill="#fff1d6" opacity=".94"/><text x="360" y="365" textAnchor="middle" fill="#79503d" fontSize="36" fontWeight="bold">CERITAKAN DI KOMENTAR</text></>}</svg>
    <AbsoluteFill style={{justifyContent:'flex-end',padding:'0 42px 80px',background:'linear-gradient(transparent 55%,rgba(13,28,34,.88))'}}>
      <div style={{color:'#fff5df',fontFamily:'Arial,sans-serif',fontSize:25,fontWeight:700,lineHeight:1.32,textAlign:'center',whiteSpace:'pre-line',textShadow:'0 3px 8px #172b32',padding:'0 4px'}}>{caption}</div>
      <div style={{margin:'22px auto 0',width:82,height:5,borderRadius:9,background:'#e8bd79'}}/>
    </AbsoluteFill>
  </AbsoluteFill>;
};

export const WarungStory=()=>{
  const frame=useCurrentFrame();
  const fps=30;
  const intro=180;
  const chapter=240;
  const idx=Math.min(9,Math.floor(Math.max(0,frame-intro)/chapter));
  return <AbsoluteFill style={{background:'#172b32'}}>
    <Audio src={staticFile('bgm.wav')} volume={0.22} loop/>
    <Sequence from={0} durationInFrames={intro}>
      <OffthreadVideo src={staticFile('hyperframes-warung.mp4')} muted/>
    </Sequence>
    {Array.from({length:10},(_,i)=><Sequence key={i} from={intro+i*chapter} durationInFrames={chapter}><StoryScene index={i}/></Sequence>)}
    <div style={{position:'absolute',top:35,left:0,width:'100%',textAlign:'center',color:'#fff2d6',fontSize:16,letterSpacing:4,fontWeight:700,textShadow:'0 2px 8px #203b40'}}>CERITA INSPIRATIF</div>
  </AbsoluteFill>;
};
