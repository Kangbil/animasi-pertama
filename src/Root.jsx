import React from 'react';
import {WarungStory} from './WarungStory.jsx';
import * as THREE from 'three';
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
  const frame = f;
  const W = 720, H = 1280;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(54, W/H, 0.1, 180);
  const travel = frame * 0.22;
  camera.position.set(2.35, 3.0, travel - 8.5);
  camera.lookAt(0, 0.35, travel + 5.5);

  const addMesh = (geometry, color, x, y, z, group, rx=0, ry=0, rz=0) => {
    const material = new THREE.MeshBasicMaterial({color:color, side:THREE.DoubleSide});
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x,y,z);
    mesh.rotation.set(rx,ry,rz);
    group.add(mesh);
    return mesh;
  };
  const world = new THREE.Group();
  scene.add(world);
  addMesh(new THREE.BoxGeometry(200,0.12,130), "#6f9b65", 0,-0.28,travel+45,world);
  addMesh(new THREE.BoxGeometry(10,0.18,130), "#3e4850", 0,-0.16,travel+45,world);
  addMesh(new THREE.BoxGeometry(0.16,0.025,130), "#f4e5bb", -4.88,-0.055,travel+45,world);
  addMesh(new THREE.BoxGeometry(0.16,0.025,130), "#f4e5bb", 4.88,-0.055,travel+45,world);
  for(let i=0;i<13;i++){
    const z=travel+5+i*9;
    addMesh(new THREE.BoxGeometry(0.16,0.025,3.8), "#fff0c7", 0,-0.045,z,world);
  }
  for(let i=0;i<10;i++){
    const z=-15+i*15;
    for(const side of [-1,1]){
      const x=side*(6.5+(i%3)*0.8);
      addMesh(new THREE.CylinderGeometry(0.16,0.22,2.2,7), "#75563e", x,0.85,z,world);
      addMesh(new THREE.ConeGeometry(1.15,2.5,7), i%2 ? "#3e7953" : "#568b5c", x,2.95,z,world);
      addMesh(new THREE.ConeGeometry(0.82,1.8,7), "#6c9a61", x,3.65,z+0.05,world);
    }
  }

  const car = new THREE.Group();
  world.add(car);
  car.position.set(0,0.48,travel+1.0);
  addMesh(new THREE.BoxGeometry(2.15,0.62,4.25), "#e97832", 0,0,0,car);
  addMesh(new THREE.BoxGeometry(2.0,0.16,3.65), "#ffb84f", 0,0.34,0.02,car);
  addMesh(new THREE.BoxGeometry(1.72,0.78,2.0), "#f28b3e", 0,0.68,0.28,car);
  addMesh(new THREE.BoxGeometry(1.58,0.52,0.08), "#9bd5e3", 0,0.73,-0.76,car, -0.12,0,0);
  addMesh(new THREE.BoxGeometry(1.58,0.48,0.08), "#8dc8d8", 0,0.72,1.28,car, 0.12,0,0);
  addMesh(new THREE.BoxGeometry(0.08,0.55,1.75), "#d96a31", 0,0.72,0.25,car);
  addMesh(new THREE.BoxGeometry(0.16,0.18,0.12), "#fff2c5", -0.78,0.02,-2.14,car);
  addMesh(new THREE.BoxGeometry(0.16,0.18,0.12), "#fff2c5", 0.78,0.02,-2.14,car);
  addMesh(new THREE.BoxGeometry(0.18,0.16,0.1), "#d74732", -0.82,0.02,2.14,car);
  addMesh(new THREE.BoxGeometry(0.18,0.16,0.1), "#d74732", 0.82,0.02,2.14,car);
  const wheelMeshes=[];
  for(const x of [-1.08,1.08]){
    for(const z of [-1.35,1.35]){
      const tire=addMesh(new THREE.CylinderGeometry(0.46,0.46,0.28,16), "#20282e", x,-0.28,z,car,0,0,Math.PI/2);
      wheelMeshes.push(tire);
      addMesh(new THREE.CylinderGeometry(0.25,0.25,0.3,12), "#aebdc0", x,-0.28,z,car,0,0,Math.PI/2);
      addMesh(new THREE.CylinderGeometry(0.09,0.09,0.32,10), "#e9eee5", x,-0.28,z,car,0,0,Math.PI/2);
    }
  }
  wheelMeshes.forEach((w)=>{w.rotation.x=frame*0.24;});
  car.rotation.y = Math.sin(frame*0.025)*0.012;

  scene.updateMatrixWorld(true);
  camera.updateMatrixWorld(true);
  const light = new THREE.Vector3(-0.4,0.9,-0.5).normalize();
  const polygons=[];
  world.traverse((obj)=>{
    if(!obj.isMesh) return;
    const geo=obj.geometry;
    const pos=geo.attributes.position;
    const index=geo.index;
    const count=index ? index.count : pos.count;
    const color=obj.material.color;
    for(let i=0;i<count;i+=3){
      const ids=index ? [index.getX(i),index.getX(i+1),index.getX(i+2)] : [i,i+1,i+2];
      const pts=ids.map((id)=>{
        const v=new THREE.Vector3().fromBufferAttribute(pos,id).applyMatrix4(obj.matrixWorld);
        return v;
      });
      const normal=new THREE.Vector3().subVectors(pts[1],pts[0]).cross(new THREE.Vector3().subVectors(pts[2],pts[0])).normalize();
      const shade=0.62+Math.max(0,normal.dot(light))*0.38;
      const projected=pts.map((v)=>v.clone().project(camera));
      if(projected.some((p)=>p.z < -1 || p.z > 1)) continue;
      const coords=projected.map((p)=>({x:(p.x*0.5+0.5)*W,y:(-p.y*0.5+0.5)*H}));
      if(coords.some(p=>!Number.isFinite(p.x)||!Number.isFinite(p.y))) continue;
      const depth=pts.reduce((s,v)=>s+v.distanceTo(camera.position),0)/3;
      const c=color.clone().multiplyScalar(shade);
      polygons.push({depth,points:coords.map(p=>p.x.toFixed(1)+","+p.y.toFixed(1)).join(" "),fill:"#"+c.getHexString()});
    }
  });
  polygons.sort((a,b)=>b.depth-a.depth);

  return (
    <AbsoluteFill style={{background:"linear-gradient(180deg,#82c6e1 0%,#e9d9b2 47%,#789a6a 48%,#496b50 100%)",overflow:"hidden"}}>
      <Audio src={staticFile("bgm.wav")} volume={0.45}/>
      <svg width="100%" height="100%" viewBox="0 0 720 1280">
        <circle cx="555" cy="190" r="72" fill="#fff0b8" opacity="0.85"/>
        <g fill="#fff8e9" opacity="0.55">
          <ellipse cx="135" cy="260" rx="78" ry="19"/><ellipse cx="185" cy="245" rx="52" ry="28"/><ellipse cx="230" cy="260" rx="62" ry="18"/>
          <ellipse cx="545" cy="345" rx="68" ry="17"/><ellipse cx="595" cy="330" rx="44" ry="24"/><ellipse cx="640" cy="345" rx="55" ry="16"/>
        </g>
        {polygons.map((p,i)=><polygon key={i} points={p.points} fill={p.fill} stroke={p.fill} strokeWidth="0.4"/>)}
      </svg>
      <div style={{position:"absolute",top:76,width:"100%",textAlign:"center",fontSize:18,letterSpacing:6,fontWeight:800,color:"#fff8e7",textShadow:"0 3px 10px #405c58"}}>PERJALANAN SORE</div>
      <div style={{position:"absolute",bottom:72,width:"100%",textAlign:"center",fontSize:17,letterSpacing:4,color:"#fff4dc",textShadow:"0 2px 8px #263b43"}}>MELAJU DI JALAN 3D</div>
    </AbsoluteFill>
  );
};

const HumanScene = () => {
  const frame = useCurrentFrame();
  const W=720,H=1280;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38,W/H,0.1,100);
  camera.position.set(0,2.15,9.4);
  camera.lookAt(0,1.45,0);
  const mat=(color)=>new THREE.MeshBasicMaterial({color,side:THREE.DoubleSide});
  const person=new THREE.Group(); scene.add(person);
  const add=(geo,color,x,y,z,parent=person)=>{
    const m=new THREE.Mesh(geo,mat(color)); m.position.set(x,y,z); parent.add(m); return m;
  };
  const ball=(color,sx,sy,sz,x,y,z)=>{
    const m=add(new THREE.SphereGeometry(1,16,12),color,x,y,z);
    m.scale.set(sx,sy,sz); return m;
  };
  const torso=ball("#287c91",0.39,0.58,0.24,0,1.83,0);
  const shirtHem=add(new THREE.CylinderGeometry(0.33,0.37,0.16,16),"#236779",0,1.37,0);
  const neck=ball("#bd805e",0.12,0.16,0.13,0,2.42,0);
  const head=ball("#d69a72",0.29,0.34,0.27,0,2.79,0);
  // Hair cap and side locks
  ball("#302a28",0.30,0.15,0.28,0,3.02,0.005);
  ball("#302a28",0.075,0.19,0.24,-0.245,2.83,0);
  ball("#302a28",0.075,0.19,0.24,0.245,2.83,0);
  // Face points toward the camera (+Z)
  ball("#fff2dc",0.045,0.035,0.025,-0.105,2.82,0.247);
  ball("#fff2dc",0.045,0.035,0.025,0.105,2.82,0.247);
  ball("#302a28",0.018,0.023,0.012,-0.105,2.82,0.27);
  ball("#302a28",0.018,0.023,0.012,0.105,2.82,0.27);
  ball("#9d594b",0.075,0.018,0.018,0,2.68,0.263);
  const pants=ball("#34485c",0.34,0.25,0.22,0,1.22,0);
  const makeLimb=(color,radius)=>{
    const mesh=add(new THREE.CylinderGeometry(radius*0.78,radius,1,12),color,0,0,0);
    return mesh;
  };
  const upperArms=[makeLimb("#d69a72",0.105),makeLimb("#d69a72",0.105)];
  const foreArms=[makeLimb("#d69a72",0.085),makeLimb("#d69a72",0.085)];
  const thighs=[makeLimb("#34485c",0.145),makeLimb("#34485c",0.145)];
  const shins=[makeLimb("#34485c",0.105),makeLimb("#34485c",0.105)];
  const joints=[];
  for(let i=0;i<8;i++) joints.push(ball("#d69a72",0.105,0.105,0.105,0,0,0));
  const shoes=[ball("#e8dfcf",0.17,0.09,0.25,-0.0,0.12,0.08),ball("#e8dfcf",0.17,0.09,0.25,0,0.12,0.08)];
  const placeSegment=(mesh,a,b)=>{
    const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=new THREE.Vector3().subVectors(B,A);
    mesh.position.copy(A).add(B).multiplyScalar(0.5);
    mesh.scale.y=d.length();
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());
  };
  // Even, planted walking cycle: short stride, lifted swing foot, soft body bounce.
  const phase=frame/30*Math.PI*2*0.72;
  const bob=(0.5-0.5*Math.cos(phase*2))*0.025;
  person.position.y=bob;
  torso.rotation.z=Math.sin(phase)*0.018;
  head.position.y=2.79;
  // Legs alternate; the opposite arm moves forward naturally.
  for(let i=0;i<2;i++){
    const s=i===0?1:-1;
    const p=phase+(i===0?0:Math.PI);
    const stride=Math.sin(p);
    const swingFoot=Math.max(0,Math.cos(p));
    const lift=swingFoot*0.14;
    const hip=[s*0.18,1.27,0];
    const knee=[s*0.20+stride*0.075,0.72+lift*0.10,0.015+Math.abs(stride)*0.025];
    const ankle=[s*0.20+stride*0.17,0.17+lift,0.10];
    placeSegment(thighs[i],hip,knee);
    placeSegment(shins[i],knee,ankle);
    joints[i].position.set(...knee);
    joints[i+2].position.set(...ankle);
    shoes[i].position.set(ankle[0]+stride*0.012,ankle[1]-0.075,ankle[2]+0.105);
    shoes[i].rotation.x=-lift*0.7;
    shoes[i].rotation.y=0;
    const armSwing=-stride*0.22;
    const shoulder=[s*0.37,2.24,0];
    const elbow=[s*0.47+armSwing*0.42,1.86,0.015];
    const hand=[s*0.48+armSwing,1.56,0.04];
    placeSegment(upperArms[i],shoulder,elbow);
    placeSegment(foreArms[i],elbow,hand);
    joints[i+4].position.set(...elbow);
    joints[i+6].position.set(...hand);
  }
  // Ground plane and soft painted scenery
  add(new THREE.PlaneGeometry(200,200),"#8eaa78",0,-0.015,-8).rotation.x=-Math.PI/2;
  const polygons=[];
  scene.updateMatrixWorld(true); camera.updateMatrixWorld(true);
  const light=new THREE.Vector3(-0.4,0.9,0.6).normalize();
  scene.traverse(obj=>{
    if(!obj.isMesh)return;
    const pos=obj.geometry.attributes.position,idx=obj.geometry.index,count=idx?idx.count:pos.count;
    const color=obj.material.color;
    for(let i=0;i<count;i+=3){
      const ids=idx?[idx.getX(i),idx.getX(i+1),idx.getX(i+2)]:[i,i+1,i+2];
      const pts=ids.map(id=>new THREE.Vector3().fromBufferAttribute(pos,id).applyMatrix4(obj.matrixWorld));
      const projected=pts.map(v=>v.clone().project(camera));
      if(projected.some(p=>p.z < -1 || p.z > 1))continue;
      const normal=new THREE.Vector3().subVectors(pts[1],pts[0]).cross(new THREE.Vector3().subVectors(pts[2],pts[0])).normalize();
      const shade=0.72+Math.max(0,normal.dot(light))*0.28;
      const coords=projected.map(p=>({x:(p.x*.5+.5)*W,y:(-p.y*.5+.5)*H}));
      const depth=pts.reduce((sum,v)=>sum+v.distanceTo(camera.position),0)/3;
      const c=color.clone().multiplyScalar(shade);
      polygons.push({depth,points:coords.map(p=>p.x.toFixed(1)+","+p.y.toFixed(1)).join(" "),fill:"#"+c.getHexString()});
    }
  });
  polygons.sort((a,b)=>b.depth-a.depth);
  return <AbsoluteFill style={{background:"linear-gradient(180deg,#9bcbd8 0%,#dce3cf 62%,#8eaa78 62%,#587c5b 100%)",overflow:"hidden"}}>
    <svg width="100%" height="100%" viewBox="0 0 720 1280">
      <circle cx="560" cy="190" r="62" fill="#fff0bd" opacity=".8"/>
      <path d="M0 790 Q160 690 330 780 T720 760 L720 1280 L0 1280Z" fill="#789b70"/>
      <path d="M0 930 Q180 860 360 930 T720 910 L720 1280 L0 1280Z" fill="#638660"/>
      <path d="M0 1120 Q180 1080 360 1120 T720 1110" fill="none" stroke="#a9b98b" strokeWidth="10" opacity=".6"/>
      {polygons.map((p,i)=><polygon key={i} points={p.points} fill={p.fill} stroke={p.fill} strokeWidth=".35"/>)}
    </svg>
    <div style={{position:"absolute",top:76,width:"100%",textAlign:"center",fontSize:20,letterSpacing:5,fontWeight:800,color:"#fff8e7",textShadow:"0 3px 10px #405c58"}}>KARAKTER MANUSIA 3D</div>
    <div style={{position:"absolute",bottom:72,width:"100%",textAlign:"center",fontSize:17,letterSpacing:4,color:"#fff4dc",textShadow:"0 2px 8px #263b43"}}>ANIMASI BERJALAN</div>
  </AbsoluteFill>;
};


export const Root = () => (
  <>
    <Composition id="Judul" component={FarmerScene} durationInFrames={300} fps={30} width={720} height={1280}/>
    <Composition id="Mobil" component={CarScene} durationInFrames={150} fps={30} width={720} height={1280}/>
    <Composition id="Orang" component={HumanScene} durationInFrames={150} fps={30} width={720} height={1280}/>
    <Composition id="WarungStory" component={WarungStory} durationInFrames={2580} fps={30} width={720} height={1280}/>
  </>
);
