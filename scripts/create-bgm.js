// Creates a short original, instrumental ambient cue for the demo render.
const fs = require('fs');
const path = require('path');
const sampleRate = 22050;
const seconds = 10;
const samples = sampleRate * seconds;
const buffer = Buffer.alloc(44 + samples * 2);
buffer.write('RIFF', 0); buffer.writeUInt32LE(36 + samples * 2, 4);
buffer.write('WAVE', 8); buffer.write('fmt ', 12); buffer.writeUInt32LE(16, 16);
buffer.writeUInt16LE(1, 20); buffer.writeUInt16LE(1, 22);
buffer.writeUInt32LE(sampleRate, 24); buffer.writeUInt32LE(sampleRate * 2, 28);
buffer.writeUInt16LE(2, 32); buffer.writeUInt16LE(16, 34);
buffer.write('data', 36); buffer.writeUInt32LE(samples * 2, 40);

const chords = [
  [261.63,329.63,392.00,493.88],
  [220.00,261.63,329.63,440.00],
  [196.00,246.94,293.66,392.00],
  [220.00,261.63,329.63,440.00]
];
const melody = [
  [0.0,523.25],[1.0,659.25],[2.0,783.99],[3.2,659.25],
  [4.2,587.33],[5.2,659.25],[6.2,783.99],[7.2,659.25],[8.2,587.33]
];
for (let i = 0; i < samples; i++) {
  const t = i / sampleRate;
  const chord = chords[Math.min(3, Math.floor(t / 2.5))];
  let v = 0;
  for (const hz of chord) {
    const env = Math.min(1,t/0.45) * Math.min(1,(seconds-t)/1.1);
    v += 0.018 * env * (Math.sin(2*Math.PI*hz*t) + 0.22*Math.sin(4*Math.PI*hz*t));
  }
  for (const [start,hz] of melody) {
    const dt = t - start;
    if (dt >= 0 && dt < 1.5) {
      const env = Math.exp(-dt*2.7) * Math.min(1,(seconds-t)/0.7);
      v += 0.045 * env * Math.sin(2*Math.PI*hz*dt);
    }
  }
  const fade = Math.min(1,t/0.3) * Math.min(1,(seconds-t)/0.8);
  const pcm = Math.max(-1,Math.min(1,Math.tanh(v*2.4)*fade*0.82));
  buffer.writeInt16LE(Math.round(pcm*32767),44+i*2);
}
fs.mkdirSync('public',{recursive:true});
fs.writeFileSync(path.join('public','bgm.wav'),buffer);
console.log('Generated original 10-second instrumental BGM.');
