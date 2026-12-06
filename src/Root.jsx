
import React from 'react';
import {
  AbsoluteFill,
  Composition,
  Sequence,
  useCurrentFrame,
  interpolate,
  Audio,
  staticFile,
} from 'remotion';

const AdeganPembuka = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#101827',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 60,
      }}
    >
      <div
        style={{
          color: 'white',
          fontSize: 72,
          fontWeight: 'bold',
          textAlign: 'center',
          opacity,
        }}
      >
        CERITA KITA DIMULAI
      </div>
    </AbsoluteFill>
  );
};

const Storytelling = () => {
  return (
    <AbsoluteFill style={{backgroundColor: '#101827'}}>
      <Sequence from={0} durationInFrames={150}>
        <AdeganPembuka />
      </Sequence>
    </AbsoluteFill>
  );
};

export const Root = () => {
  return (
    <Composition
      id="Judul"
      component={Storytelling}
      durationInFrames={150}.
      fps={30}
      width={720}
      height={1280}
    />
  );
};
