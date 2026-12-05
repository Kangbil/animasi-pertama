import {
  AbsoluteFill,
  Composition,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const Judul = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const naik = spring({frame, fps, config: {damping: 200}});
  const gerakY = interpolate(naik, [0, 1], [60, 0]);
  const muncul = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const garis = interpolate(frame, [15, 45], [0, 400], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0B1F3A',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          opacity: muncul,
          transform: `translateY(${gerakY}px)`,
          color: 'white',
          fontSize: 96,
          fontWeight: 700,
          fontFamily: 'sans-serif',
        }}
      >
        Animasi Pertamaku
      </div>
      <div
        style={{
          marginTop: 24,
          height: 6,
          width: garis,
          backgroundColor: '#F5B942',
          borderRadius: 3,
        }}
      />
    </AbsoluteFill>
  );
};

export const Root = () => {
  return (
    <Composition
      id="Judul"
      component={Judul}
      durationInFrames={90}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
