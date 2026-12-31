import { AbsoluteFill, Composition, interpolate, registerRoot, useCurrentFrame } from 'remotion';
const Promo = () => {
  const f = useCurrentFrame();
  const grow = (s: number) => interpolate(f, [s, s + 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ background: '#10243e', color: '#f2f7ff', fontFamily: 'sans-serif', alignItems: 'center', justifyContent: 'center' }}>
      {Array.from({ length: 30 }, (_, i) => <div key={i} style={{ position: 'absolute', left: (i * 211) % 1280, top: (i * 97 + f * 2) % 720, width: 8, height: 8, background: '#ffd166', borderRadius: 4 }} />)}
      <h1 style={{ fontSize: 80, opacity: grow(0) }}>Data jadi cerita</h1>
      <div style={{ display: 'flex', gap: 30, alignItems: 'flex-end', height: 300 }}>
        {[100, 180, 300].map((h, i) => <div key={h} style={{ width: 90, height: h * grow(30 + i * 15), background: '#4cc9f0' }} />)}
      </div>
    </AbsoluteFill>
  );
};
registerRoot(() => <Composition id="Promo" component={Promo} durationInFrames={150} fps={30} width={1280} height={720} />);
