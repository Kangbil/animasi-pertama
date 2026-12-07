import React, {useEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import * as THREE from 'three';
import './studio.css';

function ThreePreview(){
 const host=useRef(null);
 useEffect(()=>{
  const el=host.current; if(!el) return;
  const scene=new THREE.Scene(); scene.background=new THREE.Color('#172b35');
  const camera=new THREE.PerspectiveCamera(42,el.clientWidth/el.clientHeight,.1,100);
  camera.position.set(4,3,6); camera.lookAt(0,1,0);
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)); renderer.setSize(el.clientWidth,el.clientHeight); renderer.shadowMap.enabled=true; el.appendChild(renderer.domElement);
  scene.add(new THREE.HemisphereLight(0xc8e7ff,0x526044,2));
  const key=new THREE.DirectionalLight(0xffd8a1,3); key.position.set(3,6,4); key.castShadow=true; scene.add(key);
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(30,30),new THREE.MeshStandardMaterial({color:'#45664d',roughness:1})); ground.rotation.x=-Math.PI/2; ground.position.y=-.03; ground.receiveShadow=true; scene.add(ground);
  const group=new THREE.Group(); scene.add(group);
  const body=new THREE.Mesh(new THREE.CapsuleGeometry(.38,.8,6,12),new THREE.MeshStandardMaterial({color:'#d58b55',roughness:.85})); body.position.y=1.25; body.castShadow=true; group.add(body);
  const head=new THREE.Mesh(new THREE.SphereGeometry(.29,24,18),new THREE.MeshStandardMaterial({color:'#c98a63'})); head.position.set(0,2.05,0); head.castShadow=true; group.add(head);
  const hat=new THREE.Mesh(new THREE.ConeGeometry(.48,.28,32),new THREE.MeshStandardMaterial({color:'#c4a16a'})); hat.position.y=2.38; hat.rotation.z=Math.PI; group.add(hat);
  const legMat=new THREE.MeshStandardMaterial({color:'#42564a'}); const legs=[];
  for(const x of [-.17,.17]){const leg=new THREE.Mesh(new THREE.CapsuleGeometry(.11,.65,4,8),legMat);leg.position.set(x,.43,0);leg.castShadow=true;group.add(leg);legs.push(leg);}
  const handle=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,2.2,10),new THREE.MeshStandardMaterial({color:'#89613e'}));handle.position.set(.65,1.15,.1);handle.rotation.z=-.55;group.add(handle);
  const blade=new THREE.Mesh(new THREE.BoxGeometry(.42,.08,.16),new THREE.MeshStandardMaterial({color:'#aab5b0',metalness:.65,roughness:.35}));blade.position.set(1.12,.18,.1);blade.rotation.z=-.2;group.add(blade);
  const clock=new THREE.Clock(); let raf;
  const resize=()=>{const w=el.clientWidth,h=el.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);};
  const observer=new ResizeObserver(resize);observer.observe(el);
  const tick=()=>{const t=clock.getElapsedTime();group.rotation.y=Math.sin(t*.25)*.08;group.position.y=Math.sin(t*2)*.025;legs[0].rotation.z=Math.sin(t*2)*.13;legs[1].rotation.z=-Math.sin(t*2)*.13;handle.rotation.z=-.55+Math.sin(t*1.4)*.16;renderer.render(scene,camera);raf=requestAnimationFrame(tick);};tick();
  return()=>{cancelAnimationFrame(raf);observer.disconnect();renderer.dispose();el.removeChild(renderer.domElement);};
 },[]);
 return <div className="three-stage" ref={host}/>;
}
function Walker(){
 return <svg className="walker" viewBox="0 0 240 260" role="img" aria-label="Contoh karakter animasi berjalan">
  <ellipse cx="120" cy="235" rx="58" ry="9" fill="#263d35" opacity=".18"/>
  <g className="walk-body"><path d="M91 100 Q120 82 149 100 L158 174 Q120 190 82 174Z" fill="#d78e5b" stroke="#704c3c" strokeWidth="4"/><circle cx="120" cy="68" r="30" fill="#c98a63" stroke="#704c3c" strokeWidth="4"/><path d="M84 65 Q90 24 124 27 Q153 28 158 64 Q120 48 84 65" fill="#c7a16b" stroke="#806747" strokeWidth="4"/><path d="M105 72h4m23 0h4" stroke="#49382f" strokeWidth="4" strokeLinecap="round"/><path d="M112 86q9 6 17 0" fill="none" stroke="#754a3b" strokeWidth="3"/></g>
  <g className="leg-a"><path d="M99 169 L91 207 L72 229" fill="none" stroke="#46584d" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round"/><path d="M72 229l-16 1" stroke="#463e35" strokeWidth="11" strokeLinecap="round"/></g>
  <g className="leg-b"><path d="M140 169 L151 204 L169 226" fill="none" stroke="#46584d" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round"/><path d="M169 226l16 2" stroke="#463e35" strokeWidth="11" strokeLinecap="round"/></g>
  <g className="arm-a"><path d="M91 111L71 151L79 174" fill="none" stroke="#c98a63" strokeWidth="12" strokeLinecap="round"/></g><g className="arm-b"><path d="M149 111L169 150L161 174" fill="none" stroke="#c98a63" strokeWidth="12" strokeLinecap="round"/></g>
 </svg>;
}
function App(){
 const [tab,setTab]=useState('2D'); const [duration,setDuration]=useState(5); const [status,setStatus]=useState('Studio siap digunakan');
 return <main className="app-shell">
  <aside className="sidebar"><div className="brand"><span className="brand-mark">✦</span><div><b>RUANG ANIMASI</b><small>CREATIVE WORKSPACE</small></div></div>
   <div className="side-label">WORKSPACE</div><button className="nav active">▦　Studio</button><button className="nav">◉　Preview</button><button className="nav">▤　Render queue</button>
   <div className="side-bottom"><span className="online-dot"/> Semua mesin siap<br/><small>React · Remotion · Three.js · Python</small></div>
  </aside>
  <section className="main-area"><header className="topbar"><div><span className="crumb">Workspace /</span> <b>Studio Animasi</b></div><div className="top-right"><span className="save-state">● Tersimpan lokal</span><div className="avatar">A</div></div></header>
   <div className="content"><div className="hero"><div><div className="eyebrow">ANIMATION WORKBENCH</div><h1>Wujudkan cerita<br/><em>jadi bergerak.</em></h1><p>Satu ruang kerja untuk animasi 2D, 3D, penyusunan video, dan otomatisasi aset.</p></div><div className="hero-orb">✳</div></div>
    <div className="section-head"><div><h2>Meja kerja</h2><p>Pilih mesin visual untuk melihat contoh langsung.</p></div><span className="pill">● READY</span></div>
    <div className="tabs">{['2D','3D','VIDEO','OTOMASI'].map(x=><button key={x} className={tab===x?'tab selected':'tab'} onClick={()=>setTab(x)}>{x}</button>)}</div>
    {tab==='2D'&&<div className="preview-card"><div className="preview-copy"><span className="tag">SVG + JAVASCRIPT</span><h3>Gerak karakter 2D</h3><p>Contoh siklus langkah dengan ayunan tangan dan kaki bergantian. Gerak bisa dikembangkan menjadi rig karakter per adegan.</p><div className="specs"><span>01 / WALK CYCLE</span><span>ANIMASI VEKTOR</span></div></div><div className="art-board"><div className="sun"/><div className="hill hill-back"/><div className="hill hill-front"/><Walker/><span className="art-caption">FIELD TEST · 2D</span></div></div>}
    {tab==='3D'&&<div className="preview-card"><div className="preview-copy"><span className="tag">THREE.JS</span><h3>Ruang 3D interaktif</h3><p>Pratinjau karakter 3D, pencahayaan, bayangan, kamera perspektif, dan gerak sederhana.</p><div className="specs"><span>02 / 3D SCENE</span><span>REAL-TIME</span></div></div><ThreePreview/></div>}
    {tab==='VIDEO'&&<div className="preview-card"><div className="preview-copy"><span className="tag">REMOTION</span><h3>Penyusun video</h3><p>Komposisi video berbasis React: adegan berurutan, durasi, teks, audio, transisi, dan render MP4 melalui GitHub Actions.</p><div className="specs"><span>03 / VIDEO PIPELINE</span><span>MP4 RENDER</span></div></div><div className="video-board"><div className="film-frame"><span>SUATU KETIKA...</span><div className="film-sun"/></div><div className="timeline"><i/><i/><i/><i/></div><small>SCENE 01　 SCENE 02　 SCENE 03</small></div></div>}
    {tab==='OTOMASI'&&<div className="preview-card"><div className="preview-copy"><span className="tag">PYTHON + PILLOW</span><h3>Persiapan aset otomatis</h3><p>Python disiapkan untuk membuat, memeriksa, mengubah ukuran, dan menyiapkan aset gambar sebelum masuk ke proses video.</p><div className="specs"><span>04 / ASSET PIPELINE</span><span>PYTHON 3.11</span></div></div><div className="python-board"><div className="py-icon">Py</div><b>Asset preparation</b><span>Resize · Validate · Export</span><div className="progress"><i/></div><small>PIPELINE MODULE</small></div></div>}
    <div className="section-head controls-head"><div><h2>Pengaturan uji</h2><p>Kontrol demo durasi dan status studio.</p></div></div>
    <div className="control-row"><label>Durasi demo <b>{duration} detik</b></label><input type="range" min="3" max="15" value={duration} onChange={e=>setDuration(Number(e.target.value))}/><button className="primary" onClick={()=>setStatus('Durasi demo disetel ke '+duration+' detik')}>Terapkan</button></div>
    <div className="status-line"><span className="online-dot"/>{status}<span className="version">BUILD 2.0</span></div>
   </div>
  </section>
 </main>;
}
createRoot(document.getElementById('root')).render(<App/>);