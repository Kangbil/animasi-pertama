import React from 'react';
import {AbsoluteFill, Composition, useCurrentFrame, interpolate} from 'remotion';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};
const smooth = (a,b,v) => {
  const t = Math.max(0, Math.min(1, (v-a)/(b-a)));
  return t*t*(3-2*t);
};

const Hero = ({frame}) => {
  const cycle = Math.sin(frame * 0.34);
  const blink = (frame % 103 > 94 && frame % 103 < 99) ? 0.12 : 1;
  const stride = frame < 160 ? cycle : 0;
  const wind = Math.sin(frame * 0.055) * 5;
  return (
    <g transform="translate(0 0)">
      {/* legs: articulated, alternating walk poses */}
      <g transform={`translate(350 865) rotate(${stride*19})`}>
        <path d="M-31 0 L-27 154 Q-27 174 -45 188 L-78 198 Q-91 207 -79 218 L-20 218 Q2 214 1 194 L12 24Z" fill="#26334e" stroke="#151f35" strokeWidth="9" strokeLinejoin="round"/>
        <path d="M-75 199 Q-95 204 -87 218 L-20 218 Q-3 215 0 201" fill="none" stroke="#e9bca4" strokeWidth="5"/>
      </g>
      <g transform={`translate(385 865) rotate(${-stride*19})`}>
        <path d="M-20 0 L-5 155 Q-2 176 18 190 L53 204 Q65 212 53 220 L-5 220 Q-26 214 -29 193 L-48 24Z" fill="#303e5b" stroke="#151f35" strokeWidth="9" strokeLinejoin="round"/>
        <path d="M18 190 Q40 198 61 207" fill="none" stroke="#e9bca4" strokeWidth="5"/>
      </g>
      {/* jacket body */}
      <path d="M315 550 Q335 526 365 526 Q400 531 421 560 L445 845 Q405 878 345 870 Q292 864 282 838Z" fill="#d9e3ed" stroke="#25314a" strokeWidth="11" strokeLinejoin="round"/>
      <path d="M365 548 L375 850 M330 571 L347 831 M405 572 L418 832" stroke="#a6b7ce" strokeWidth="7" fill="none"/>
      <path d="M348 548 L377 604 L402 547" fill="#9eb4ce" stroke="#25314a" strokeWidth="8" strokeLinejoin="round"/>
      <path d="M373 603 L378 850" stroke="#34445f" strokeWidth="5"/>
      <path d="M302 680 Q350 705 429 676" stroke="#f7f0e8" strokeWidth="5" fill="none" opacity=".8"/>
      {/* arms swing at shoulder joints */}
      <g transform={`translate(310 580) rotate(${-stride*22-5})`}>
        <path d="M0 0 Q-27 4 -38 37 L-63 155 Q-67 177 -48 183 Q-28 188 -20 165 L20 55Z" fill="#d9e3ed" stroke="#25314a" strokeWidth="10" strokeLinejoin="round"/>
        <path d="M-48 183 Q-28 185 -20 165 L-12 145" fill="none" stroke="#e9bca4" strokeWidth="6"/>
        <path d="M-59 151 L-34 160" stroke="#a6b7ce" strokeWidth="6"/>
      </g>
      <g transform={`translate(421 580) rotate(${stride*22+7})`}>
        <path d="M0 0 Q27 4 38 37 L62 155 Q67 177 48 183 Q28 188 20 165 L-20 55Z" fill="#d9e3ed" stroke="#25314a" strokeWidth="10" strokeLinejoin="round"/>
        <path d="M48 183 Q28 185 20 165 L12 145" fill="none" stroke="#e9bca4" strokeWidth="6"/>
      </g>
      {/* neck and face */}
      <path d="M350 505 L350 560 Q373 584 397 556 L394 502Z" fill="#eabda5" stroke="#25314a" strokeWidth="8"/>
      <path d="M304 365 Q306 270 374 270 Q446 278 443 386 L426 483 Q405 535 374 536 Q330 529 309 475Z" fill="#f4cdb5" stroke="#202b43" strokeWidth="11"/>
      <path d="M306 398 Q286 391 291 429 Q297 456 318 453" fill="#eabda5" stroke="#202b43" strokeWidth="8"/>
      <path d="M430 398 Q454 389 457 424 Q454 452 432 457" fill="#eabda5" stroke="#202b43" strokeWidth="8"/>
      {/* eyes and expression */}
      <g opacity={blink}>
        <path d="M325 411 Q344 390 363 412 Q347 435 327 420Z" fill="#fff9ef" stroke="#26324b" strokeWidth="5"/>
        <ellipse cx="347" cy="414" rx="7" ry="11" fill="#526b91"/>
        <circle cx="349" cy="410" r="3.5" fill="#fff"/>
        <path d="M390 412 Q411 390 429 411 Q414 435 393 420Z" fill="#fff9ef" stroke="#26324b" strokeWidth="5"/>
        <ellipse cx="412" cy="414" rx="7" ry="11" fill="#526b91"/>
        <circle cx="414" cy="410" r="3.5" fill="#fff"/>
      </g>
      <path d="M326 393 Q345 381 362 393 M391 393 Q410 381 429 393" fill="none" stroke="#26324b" strokeWidth="7" strokeLinecap="round"/>
      <path d="M377 426 L372 450 L381 453" fill="none" stroke="#c78f83" strokeWidth="4" strokeLinecap="round"/>
      <path d="M365 473 Q378 482 392 472" fill="none" stroke="#a65f6c" strokeWidth="4" strokeLinecap="round"/>
      <path d="M322 451 Q338 460 349 451 M404 451 Q418 460 432 450" stroke="#e88e91" strokeWidth="7" strokeLinecap="round" opacity=".45"/>
      {/* distinctive layered anime hair */}
      <path d="M300 400 Q276 332 311 280 Q332 238 381 248 Q436 246 452 300 Q474 345 441 409 L424 374 L411 329 L392 365 L377 310 L355 365 L341 331 L323 399Z" fill="#202a42" stroke="#151e34" strokeWidth="12" strokeLinejoin="round"/>
      <path d="M308 324 Q329 268 380 267 Q423 265 446 319 Q417 293 398 302 L382 344 L369 296 L348 338 L335 304Z" fill="#384765"/>
      <path d="M313 340 Q294 395 309 442 L287 421 Q275 375 291 339Z" fill="#202a42" stroke="#151e34" strokeWidth="7"/>
      <path d="M434 334 Q458 388 442 440 L463 418 Q474 369 452 329Z" fill="#202a42" stroke="#151e34" strokeWidth="7"/>
      <path d="M325 292 Q354 263 391 273" stroke="#65718a" strokeWidth="7" fill="none" strokeLinecap="round" opacity=".8"/>
      <path d="M409 285 Q430 298 438 320" stroke="#65718a" strokeWidth="6" fill="none" strokeLinecap="round" opacity=".7"/>
      {/* scarf and small details */}
      <path d="M342 535 Q374 555 406 532 L420 574 Q377 600 330 567Z" fill="#e58b83" stroke="#25314a" strokeWidth="8"/>
      <path d="M394 558 Q419 585 406 634 L382 614 L378 575Z" fill="#c96d72" stroke="#25314a" strokeWidth="7"/>
      <path d="M302 743 L330 752 M411 752 L437 741" stroke="#8298b6" strokeWidth="5" strokeLinecap="round"/>
    </g>
  );
};

const AnimeFilm = () => {
  const f = useCurrentFrame();
  const reveal = smooth(0, 24, f);
  const ending = smooth(242, 278, f);
  const camera = interpolate(f, [0, 95, 185, 299], [1.03, 1.10, 1.02, 1.07], clamp);
  const drift = interpolate(f, [0, 299], [0, -35], clamp);
  const titleOpacity = interpolate(f, [248, 270, 299], [0, 1, 1], clamp);
  const walk = f < 165 ? 1 : 0;
  const sky = f < 100 ? '#344b78' : '#f0a27f';
  return (
    <AbsoluteFill style={{background:'#17243c', overflow:'hidden'}}>
      <svg width="720" height="1280" viewBox="0 0 720 1280" style={{position:'absolute',inset:0}}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#263b68"/>
            <stop offset="54%" stopColor="#7583a7"/>
            <stop offset="100%" stopColor="#f3a27e"/>
          </linearGradient>
          <linearGradient id="road" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b98278"/>
            <stop offset="100%" stopColor="#493d56"/>
          </linearGradient>
          <radialGradient id="sun">
            <stop offset="0%" stopColor="#fff4ce"/>
            <stop offset="65%" stopColor="#ffd19b"/>
            <stop offset="100%" stopColor="#f6a77e" stopOpacity=".15"/>
          </radialGradient>
          <filter id="glow"><feGaussianBlur stdDeviation="18"/></filter>
        </defs>
        <rect width="720" height="1280" fill="url(#sky)"/>
        <circle cx="535" cy={interpolate(f,[0,299],[520,390],clamp)} r="116" fill="#ffd5a0" opacity=".4" filter="url(#glow)"/>
        <circle cx="535" cy={interpolate(f,[0,299],[520,390],clamp)} r="76" fill="url(#sun)"/>
        {/* clouds drifting in layered parallax */}
        <g fill="#f6d4c7" opacity=".28" transform={`translate(${drift*.7} 0)`}>
          <path d="M-30 290 Q5 245 55 270 Q87 216 143 251 Q191 226 220 278 Q266 286 259 318 L-20 318Z"/>
          <path d="M430 235 Q468 191 512 220 Q554 168 604 207 Q655 184 691 230 Q737 235 725 268 L430 268Z"/>
        </g>
        <g fill="#fce3d6" opacity=".18" transform={`translate(${drift*1.4} 0)`}>
          <path d="M-90 440 Q-40 392 15 422 Q60 370 108 416 Q165 396 191 446 L-90 466Z"/>
          <path d="M500 390 Q548 344 594 374 Q643 326 691 371 Q735 356 770 405 L500 423Z"/>
        </g>
        {/* distant mountain silhouettes */}
        <path d="M0 690 L105 555 L205 655 L325 500 L465 670 L570 540 L720 665 L720 900 L0 900Z" fill="#485778"/>
        <path d="M0 765 L150 635 L270 744 L420 610 L560 750 L680 640 L720 690 L720 940 L0 940Z" fill="#344766"/>
        <path d="M0 850 Q180 775 330 850 Q520 770 720 830 L720 1280 L0 1280Z" fill="#283b54"/>
        {/* winding road */}
        <path d="M245 1280 Q280 1040 305 900 Q320 810 352 790 Q395 840 412 940 Q453 1110 505 1280Z" fill="url(#road)"/>
        <path d="M350 880 Q369 1030 379 1280" stroke="#f4c29c" strokeWidth="5" strokeDasharray="32 32" opacity=".55" fill="none"/>
        {/* roadside grass and flowers */}
        <g stroke="#20364b" strokeWidth="8" strokeLinecap="round">
          <path d="M80 1280 Q100 1110 72 1030 M92 1280 Q150 1120 170 1080 M635 1280 Q605 1110 644 1010 M620 1280 Q560 1130 540 1090"/>
        </g>
        <g fill="#e9a2a0" opacity=".85">
          <circle cx="72" cy="1030" r="9"/><circle cx="170" cy="1080" r="8"/><circle cx="644" cy="1010" r="10"/><circle cx="540" cy="1090" r="8"/>
        </g>
        {/* foreground tree silhouettes */}
        <path d="M0 740 Q40 690 85 730 Q115 660 160 720 Q190 670 230 730 L230 900 L0 900Z" fill="#1e3048"/>
        <path d="M580 770 Q620 700 665 745 Q690 685 730 740 L730 930 L580 930Z" fill="#1d2e46"/>
        {/* character shadow */}
        <ellipse cx="375" cy="1100" rx="100" ry="22" fill="#1b263c" opacity=".42"/>
        <g transform={`translate(${-18 + drift*.25} ${walk ? Math.sin(f*.34)*5 : 0}) scale(${camera})`} opacity={reveal}>
          <Hero frame={f}/>
        </g>
        {/* cinematic foreground light streaks */}
        <path d="M0 990 Q210 930 720 1000" stroke="#f8c4a1" strokeWidth="3" opacity=".17" fill="none"/>
        <rect width="720" height="1280" fill="#17243c" opacity={ending*.30}/>
      </svg>
      <div style={{position:'absolute',top:105,left:0,width:'100%',textAlign:'center',fontSize:22,letterSpacing:7,fontWeight:700,color:'#fff0df',textShadow:'0 2px 12px #27324b',opacity:interpolate(f,[0,25,110,140],[0,1,1,0],clamp)}}>A SHORT ANIME FILM</div>
      <div style={{position:'absolute',top:455,left:55,right:55,textAlign:'center',fontSize:43,lineHeight:1.3,fontWeight:800,color:'#fff5e9',textShadow:'0 4px 18px #26334d',opacity:titleOpacity,transform:`translateY(${(1-titleOpacity)*24}px)`}}>Suatu ketika, ia memilih untuk tidak menyerah.</div>
      <div style={{position:'absolute',bottom:110,left:0,width:'100%',textAlign:'center',fontSize:19,letterSpacing:4,color:'#f8d9c4',opacity:titleOpacity}}>LANGKAH KECIL • MIMPI BESAR</div>
    </AbsoluteFill>
  );
};

export const Root = () => (
  <Composition id="Judul" component={AnimeFilm} durationInFrames={300} fps={30} width={720} height={1280} />
);
