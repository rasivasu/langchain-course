import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const bg = 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 40%, #312e81 100%)';

const Card: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <div
    style={{
      background: 'rgba(255,255,255,0.08)',
      border: '1px solid rgba(255,255,255,0.18)',
      borderRadius: 28,
      boxShadow: '0 18px 60px rgba(0,0,0,0.22)',
      padding: 36,
      ...style,
    }}
  >
    {children}
  </div>
);

const Bubble: React.FC<{label: string; x: string; y: string; delay: number}> = ({label, x, y, delay}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pop = spring({frame: frame - delay, fps, config: {damping: 12, stiffness: 120}});
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `scale(${0.5 + pop * 0.5})`,
        opacity: pop,
        background: '#fef3c7',
        color: '#1f2937',
        borderRadius: 999,
        padding: '12px 18px',
        fontWeight: 700,
        fontSize: 24,
      }}
    >
      {label}
    </div>
  );
};

const Scene: React.FC<{title: string; text: string; accent: string; start: number}> = ({title, text, accent, start}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame: frame - start, fps, config: {damping: 14, stiffness: 100}});
  const fade = interpolate(frame, [start, start + 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <Sequence from={start} durationInFrames={45}>
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
        <Card style={{width: '76%', transform: `translateY(${(1 - enter) * 40}px) scale(${0.95 + enter * 0.05})`, opacity: fade}}>
          <div style={{fontSize: 26, color: accent, fontWeight: 800, marginBottom: 10}}>{title}</div>
          <div style={{fontSize: 54, lineHeight: 1.05, color: 'white', fontWeight: 900}}>{text}</div>
        </Card>
      </AbsoluteFill>
    </Sequence>
  );
};

export const AgentSkillsPlayful: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pulse = spring({frame, fps, config: {damping: 13, stiffness: 90}});
  const titleY = interpolate(frame, [0, 20], [40, 0], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: bg, fontFamily: 'Inter, system-ui, sans-serif', color: 'white', overflow: 'hidden'}}>
      <AbsoluteFill style={{opacity: 0.14, backgroundImage: 'radial-gradient(circle at 20% 20%, #fbbf24 0 6%, transparent 7%), radial-gradient(circle at 80% 20%, #34d399 0 5%, transparent 6%), radial-gradient(circle at 50% 75%, #60a5fa 0 5%, transparent 6%)'}} />

      <Sequence from={0} durationInFrames={40}>
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
          <Card style={{textAlign: 'center', transform: `translateY(${titleY}px) scale(${0.92 + pulse * 0.08})`, width: '70%'}}>
            <div style={{fontSize: 24, letterSpacing: 3, textTransform: 'uppercase', color: '#c4b5fd', marginBottom: 12}}>
              Agent Skills
            </div>
            <div style={{fontSize: 72, fontWeight: 900, lineHeight: 1.0}}>Tiny powers.</div>
            <div style={{fontSize: 72, fontWeight: 900, lineHeight: 1.0, color: '#fef08a'}}>Big helpfulness.</div>
          </Card>
        </AbsoluteFill>
      </Sequence>

      <Scene start={40} title="Observe" text="See the task, notice the clues, and stay curious." accent="#86efac" />
      <Scene start={85} title="Plan" text="Pick a smart path before you start sprinting." accent="#f9a8d4" />
      <Scene start={130} title="Act" text="Use tools carefully, then check the result like a pro." accent="#93c5fd" />

      <Sequence from={175} durationInFrames={25}>
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
          <Card style={{textAlign: 'center', width: '72%'}}>
            <div style={{fontSize: 28, color: '#fde68a', fontWeight: 800, marginBottom: 14}}>The vibe?</div>
            <div style={{fontSize: 56, fontWeight: 900, lineHeight: 1.05}}>Think. Try. Learn. Repeat.</div>
            <div style={{fontSize: 24, opacity: 0.9, marginTop: 16}}>Agent skills turn ideas into actions.</div>
          </Card>
        </AbsoluteFill>
      </Sequence>

      <Bubble label="🧠" x="8%" y="16%" delay={10} />
      <Bubble label="🛠️" x="78%" y="18%" delay={50} />
      <Bubble label="✨" x="68%" y="72%" delay={95} />
      <Bubble label="✅" x="18%" y="70%" delay={140} />
    </AbsoluteFill>
  );
};
