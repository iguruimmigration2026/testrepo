import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  spring,
} from 'remotion';

const TEAL = '#009999';
const BG = '#1A1A2E';

function HealthRing({ progress }) {
  const size = 260;
  const stroke = 18;
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const dash = circ * progress;

  const pct = Math.round(progress * 97);

  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        {/* track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#2a2a4a"
          strokeWidth={stroke}
        />
        {/* fill */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={TEAL}
          strokeWidth={stroke}
          strokeDasharray={`${dash} ${circ}`}
          strokeLinecap="round"
        />
      </svg>
      {/* label */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span style={{ color: TEAL, fontSize: 54, fontWeight: 700, lineHeight: 1 }}>
          {pct}
        </span>
        <span style={{ color: '#aaa', fontSize: 16, marginTop: 4 }}>Health Score</span>
      </div>
    </div>
  );
}

function SensorCard({ label, value, unit, opacity }) {
  return (
    <div
      style={{
        opacity,
        background: '#12122a',
        border: `1px solid ${TEAL}33`,
        borderRadius: 16,
        padding: '28px 36px',
        minWidth: 260,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        boxShadow: `0 0 24px ${TEAL}22`,
      }}
    >
      <span style={{ color: '#888', fontSize: 14, letterSpacing: 1, textTransform: 'uppercase' }}>
        {label}
      </span>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
        <span style={{ color: '#fff', fontSize: 42, fontWeight: 700 }}>{value}</span>
        <span style={{ color: TEAL, fontSize: 18 }}>{unit}</span>
      </div>
    </div>
  );
}

function Badge({ pulse }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        background: `${TEAL}1a`,
        border: `2px solid ${TEAL}`,
        borderRadius: 40,
        padding: '12px 32px',
        boxShadow: `0 0 ${20 + pulse * 30}px ${TEAL}${Math.round(60 + pulse * 80).toString(16)}`,
      }}
    >
      <div
        style={{
          width: 12,
          height: 12,
          borderRadius: '50%',
          background: TEAL,
          opacity: 0.6 + pulse * 0.4,
        }}
      />
      <span style={{ color: TEAL, fontSize: 18, fontWeight: 700, letterSpacing: 3 }}>
        SYSTEM OPERATIONAL
      </span>
    </div>
  );
}

export function RajdeepAIDashboard() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Ring animates 0→97% over first 2 seconds (0-60 frames)
  const ringProgress = spring({
    frame,
    fps,
    from: 0,
    to: 1,
    config: { damping: 80, stiffness: 60, mass: 1 },
    durationInFrames: 60,
  });

  // Cards fade in one by one starting at frame 65
  const cardOpacity = (startFrame) =>
    interpolate(frame, [startFrame, startFrame + 20], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

  // Badge pulse after frame 140 (4.67s)
  const badgeVisible = frame > 140;
  const pulseFrame = frame - 140;
  const pulse = badgeVisible
    ? Math.abs(Math.sin((pulseFrame / fps) * Math.PI * 1.5))
    : 0;

  const badgeOpacity = badgeVisible
    ? interpolate(frame, [140, 160], [0, 1], { extrapolateRight: 'clamp' })
    : 0;

  return (
    <AbsoluteFill
      style={{
        background: BG,
        fontFamily: "'Inter', 'Segoe UI', sans-serif",
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 60,
      }}
    >
      {/* Title */}
      <div style={{ textAlign: 'center' }}>
        <div style={{ color: TEAL, fontSize: 13, letterSpacing: 4, textTransform: 'uppercase', marginBottom: 8 }}>
          AI Monitoring Platform
        </div>
        <div style={{ color: '#fff', fontSize: 40, fontWeight: 700, letterSpacing: 1 }}>
          Rajdeep Dashboard
        </div>
      </div>

      {/* Health Ring */}
      <HealthRing progress={ringProgress} />

      {/* Sensor Cards */}
      <div style={{ display: 'flex', gap: 32 }}>
        <SensorCard label="Pressure" value="-1.00" unit="BAR" opacity={cardOpacity(70)} />
        <SensorCard label="Flow Rate" value="222.0" unit="m³/hr" opacity={cardOpacity(90)} />
        <SensorCard label="Velocity" value="12.3" unit="m/s" opacity={cardOpacity(110)} />
      </div>

      {/* Badge */}
      <div style={{ opacity: badgeOpacity }}>
        <Badge pulse={pulse} />
      </div>
    </AbsoluteFill>
  );
}
