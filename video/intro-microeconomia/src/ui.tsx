import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Easing, staticFile, delayRender, continueRender } from 'remotion';

// Montserrat (variable font, SIL Open Font License) served from public/fonts
export const FONT = 'Montserrat';
if (typeof document !== 'undefined') {
  const handle = delayRender('Loading Montserrat');
  new FontFace(FONT, `url(${staticFile('fonts/Montserrat.ttf')}) format('truetype')`, { weight: '100 900' })
    .load().then((f) => { document.fonts.add(f); continueRender(handle); });
}

export const GOLD = '#FFCA3A';
export const SOFT = '#BED2FF';

/** Spring that starts at `delay` seconds into the scene. */
export const usePop = (delay = 0, damping = 11) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay * fps, fps, config: { damping, stiffness: 140, mass: 0.7 } });
};

export const useFade = (delay = 0, dur = 0.5) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return interpolate(frame, [delay * fps, (delay + dur) * fps], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic),
  });
};

export const useSeconds = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
};

export const At: React.FC<{ x: number; y: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, children, style }) => (
  <div style={{ position: 'absolute', left: x, top: y, transform: 'translate(-50%, -50%)', ...style }}>{children}</div>
);

export const Text: React.FC<{ size: number; color?: string; weight?: number; spacing?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ size, color = 'white', weight = 800, spacing = 0, style, children }) => (
  <div style={{ fontFamily: FONT, fontSize: size, fontWeight: weight, color, letterSpacing: spacing, whiteSpace: 'nowrap', textAlign: 'center', lineHeight: 1.1, ...style }}>{children}</div>
);

export const Sparkle: React.FC<{ size: number; opacity: number }> = ({ size, opacity }) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100" style={{ opacity, filter: 'drop-shadow(0 0 12px white)' }}>
    <path d="M0 -48 Q6 -6 48 0 Q6 6 0 48 Q-6 6 -48 0 Q-6 -6 0 -48Z" fill="white" />
  </svg>
);

export const Drop: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size * 1.15} viewBox="0 0 200 230" style={{ filter: 'drop-shadow(0 0 40px rgba(90,170,255,.75))', overflow: 'visible' }}>
    <defs>
      <radialGradient id="dg" cx="40%" cy="62%" r="70%">
        <stop offset="0%" stopColor="#C8F0FF" />
        <stop offset="55%" stopColor="#4FA8FF" />
        <stop offset="100%" stopColor="#1250C8" />
      </radialGradient>
    </defs>
    <path d="M100 8 C100 8 28 100 28 148 A72 72 0 0 0 172 148 C172 100 100 8 100 8Z" fill="url(#dg)" />
    <ellipse cx="72" cy="150" rx="13" ry="30" fill="white" opacity="0.75" />
    <ellipse cx="128" cy="190" rx="20" ry="7" fill="white" opacity="0.25" />
  </svg>
);

export const Diamond: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size * 0.9} viewBox="0 0 200 180" style={{ filter: 'drop-shadow(0 0 45px rgba(140,200,255,.85))' }}>
    <polygon points="55,20 145,20 124,60 76,60" fill="#EAF8FF" />
    <polygon points="8,60 55,20 76,60" fill="#BFE6FF" />
    <polygon points="192,60 145,20 124,60" fill="#7CBDF7" />
    <polygon points="8,60 52,60 100,172" fill="#94D0FF" />
    <polygon points="52,60 76,60 100,172" fill="#5FA6F2" />
    <polygon points="76,60 124,60 100,172" fill="#D5F0FF" />
    <polygon points="124,60 148,60 100,172" fill="#4C8FE6" />
    <polygon points="148,60 192,60 100,172" fill="#7EB8F7" />
    <polyline points="8,60 55,20 145,20 192,60 100,172 8,60 192,60" fill="none" stroke="white" strokeOpacity="0.7" strokeWidth="1.5" />
  </svg>
);

type IconKind = 'cart' | 'factory' | 'tag' | 'fuel' | 'bank' | 'gem';
const ICONS: Record<IconKind, React.ReactNode> = {
  cart: (<g fill="none" stroke="white" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"><path d="M60 90h35l30 100h100l20-75H105" /><circle cx="140" cy="224" r="14" fill="white" /><circle cx="210" cy="224" r="14" fill="white" /></g>),
  factory: (<path d="M60 235V140l50 30v-30l50 30v-30l50 30V80h30v155Z" fill="white" />),
  tag: (<g><path d="M70 150 150 70h85v85l-80 80Z" fill="white" /><circle cx="202" cy="108" r="13" /><text x="113" y="172" fontFamily={FONT} fontWeight={900} fontSize="52">Kz</text></g>),
  fuel: (<g fill="white"><rect x="75" y="70" width="100" height="170" rx="12" /><path d="M175 110l40 20v75l-20 15" fill="none" stroke="white" strokeWidth="14" strokeLinecap="round" /></g>),
  bank: (<g fill="white"><path d="M50 115 150 55l100 60Z" />{[75, 125, 175, 225].map((x) => <rect key={x} x={x - 12} y={130} width={24} height={85} />)}<rect x="55" y="222" width="190" height="23" /></g>),
  gem: (<g><path d="M70 125 110 80h80l40 45-80 110Z" fill="white" /><path d="M70 125h160M110 80l20 45 20 110 20-110 20-45" fill="none" strokeWidth="7" /></g>),
};
export const Tile: React.FC<{ kind: IconKind; color: string; size?: number }> = ({ kind, color, size = 240 }) => (
  <div style={{
    width: size, height: size, borderRadius: size * 0.22,
    background: `linear-gradient(160deg, ${color}EE, ${color})`,
    boxShadow: `0 25px 60px rgba(0,0,0,.45), 0 0 60px ${color}88, inset 0 3px 0 rgba(255,255,255,.35)`,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  }}>
    <svg width={size * 0.82} height={size * 0.82} viewBox="30 30 240 240" style={{ color }}>
      <g fill={color} stroke={color}>{ICONS[kind]}</g>
    </svg>
  </div>
);

export const PriceTag: React.FC<{ label: string; color: string; width: number }> = ({ label, color, width }) => (
  <div style={{
    width, padding: '22px 0', borderRadius: 26, background: `linear-gradient(180deg, ${color}, ${color}CC)`,
    boxShadow: `0 20px 50px rgba(0,0,0,.45), 0 0 40px ${color}77, inset 0 3px 0 rgba(255,255,255,.3)`,
  }}>
    <Text size={58} weight={900}>{label}</Text>
  </div>
);

/** Soft rotating light rays. */
export const Rays: React.FC<{ size: number; rotate: number; opacity: number }> = ({ size, rotate, opacity }) => (
  <div style={{
    width: size, height: size, borderRadius: '50%', opacity,
    transform: `rotate(${rotate}deg)`,
    background: 'repeating-conic-gradient(from 0deg, rgba(120,170,255,.22) 0deg 7deg, transparent 7deg 25.7deg)',
    maskImage: 'radial-gradient(circle, black 0%, transparent 68%)',
    WebkitMaskImage: 'radial-gradient(circle, black 0%, transparent 68%)',
    filter: 'blur(6px)',
  }} />
);
