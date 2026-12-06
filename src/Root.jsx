import React from 'react';
import {AbsoluteFill, Composition, useCurrentFrame, interpolate} from 'remotion';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};

const Storytelling = () => {
  const frame = useCurrentFrame();
  const sunY = interpolate(frame, [0, 180], [760, 300], clamp);
  const walkX = interpolate(frame, [35, 210], [-170, 150], clamp);
  const titleOpacity = interpolate(frame, [205, 235], [0, 1], clamp);
  const titleY = interpolate(frame, [205, 245], [45, 0], clamp);
  const glow = interpolate(frame, [0, 150, 299], [0.35, 0.9, 0.55]);

  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #172b4d 0%, #496b83 48%, #f2a66a 100%)', overflow: 'hidden'}}>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 65%, rgba(255,220,150,' + glow + ') 0%, transparent 48%)'}} />
      <div style={{position: 'absolute', width: 190, height: 190, borderRadius: '50%', background: '#ffd88a', left: 265, top: sunY, boxShadow: '0 0 70px 25px rgba(255,210,130,.35)'}} />
      <div style={{position: 'absolute', bottom: 300, left: -100, width: 950, height: 430, background: '#344f50', borderRadius: '50% 50% 0 0'}} />
      <div style={{position: 'absolute', bottom: 245, right: -160, width: 850, height: 390, background: '#243e45', borderRadius: '50% 50% 0 0'}} />
      <div style={{position: 'absolute', bottom: 0, width: '100%', height: 360, background: 'linear-gradient(180deg, #d39a68, #765849)'}} />
      <div style={{position: 'absolute', bottom: 0, left: 290, width: 140, height: 390, background: '#d7b184', transform: 'perspective(300px) rotateX(12deg)', opacity: .85}} />
      <div style={{position: 'absolute', bottom: 250, left: '50%', transform: 'translateX(-50%)', width: 5, height: 65, background: '#f8d7a0', opacity: .7}} />
      <div style={{position: 'absolute', bottom: 245, left: '50%', transform: 'translateX(-50%)', width: 5, height: 65, background: '#f8d7a0', opacity: .7}} />
      <div style={{position: 'absolute', bottom: 245, left: '50%', transform: 'translateX(-50%)', width: 5, height: 65, background: '#f8d7a0', opacity: .7}} />
      <div style={{position: 'absolute', bottom: 250, left: '50%', transform: 'translateX(-50%)', width: 5, height: 65, background: '#f8d7a0', opacity: .7}} />
      <div style={{position: 'absolute', bottom: 250, left: '50%', transform: 'translateX(-50%)', width: 5, height: 65, background: '#f8d7a0', opacity: .7}} />
      <div style={{position: 'absolute', bottom: 250, left: '50%', transform: 'translateX(-50%)', width: 5, height: 65, background: '#f8d7a0', opacity: .7}} />
      <div style={{position: 'absolute', left: '50%', bottom: 255, width: 62, height: 62, borderRadius: '50%', background: '#17212c', transform: 'translateX(' + (walkX - 31) + 'px)'}} />
      <div style={{position: 'absolute', left: '50%', bottom: 110, width: 48, height: 150, borderRadius: '24px 24px 10px 10px', background: '#17212c', transform: 'translateX(' + (walkX - 24) + 'px) rotate(' + (Math.sin(frame / 5) * 5) + 'deg)'}} />
      <div style={{position: 'absolute', left: '50%', bottom: 25, width: 18, height: 110, borderRadius: 12, background: '#17212c', transformOrigin: 'top', transform: 'translateX(' + (walkX - 15) + 'px) rotate(' + (Math.sin(frame / 5) * 18) + 'deg)'}} />
      <div style={{position: 'absolute', left: '50%', bottom: 25, width: 18, height: 110, borderRadius: 12, background: '#17212c', transformOrigin: 'top', transform: 'translateX(' + (walkX + 3) + 'px) rotate(' + (-Math.sin(frame / 5) * 18) + 'deg)'}} />
      <div style={{position: 'absolute', top: 105, width: '100%', textAlign: 'center', color: '#fff2d8', fontSize: 30, letterSpacing: 5, fontWeight: 600, opacity: interpolate(frame, [0, 25, 85, 100], [0, 1, 1, 0], clamp)}}>SEBUAH LANGKAH KECIL</div>
      <div style={{position: 'absolute', top: 420, width: '100%', padding: '0 55px', boxSizing: 'border-box', textAlign: 'center', color: '#fff8e9', fontSize: 48, lineHeight: 1.25, fontWeight: 800, textShadow: '0 4px 15px rgba(0,0,0,.35)', opacity: titleOpacity, transform: 'translateY(' + titleY + 'px)'}}>Setiap perjalanan dimulai dari satu langkah.</div>
      <div style={{position: 'absolute', bottom: 95, width: '100%', textAlign: 'center', color: '#fff0d5', fontSize: 24, letterSpacing: 3, opacity: titleOpacity}}>JANGAN BERHENTI MELANGKAH</div>
    </AbsoluteFill>
  );
};

export const Root = () => (
  <Composition id="Judul" component={Storytelling} durationInFrames={300} fps={30} width={720} height={1280} />
);
