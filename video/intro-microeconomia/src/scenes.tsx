import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from 'remotion';
import { At, Diamond, Drop, GOLD, PriceTag, Rays, SOFT, Sparkle, Text, Tile, useFade, usePop, useSeconds } from './ui';

type P = { dur: number };
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

const Shadow: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <At x={x} y={y}><div style={{ width: w, height: w * 0.18, borderRadius: '50%', background: 'rgba(0,0,0,.5)', filter: 'blur(18px)' }} /></At>
);

export const Paradox: React.FC<P> = ({ dur }) => {
  const s = useSeconds();
  const drop = usePop(0); const dia = usePop(dur * 0.45);
  const tag1 = usePop(0.7); const tag2 = usePop(dur * 0.45 + 0.7);
  const vs = usePop(dur * 0.45 - 0.2, 8);
  const bob = Math.sin(s * 2.4) * 14;
  return (
    <AbsoluteFill>
      <Shadow x={300} y={950} w={260} />
      <At x={300} y={690 + bob} style={{ transform: `translate(-50%,-50%) scale(${drop})` }}><Drop size={300} /></At>
      <At x={300} y={1080} style={{ transform: `translate(-50%,-50%) scale(${tag1}) rotate(-6deg)` }}><PriceTag label="Kz 100" color="#1E9A5A" width={330} /></At>
      <Shadow x={790} y={950} w={300} />
      <At x={790} y={680 - bob} style={{ transform: `translate(-50%,-50%) scale(${dia}) perspective(800px) rotateY(${Math.sin(s * 1.4) * 25}deg)` }}><Diamond size={400} /></At>
      {[[-130, -140, 0], [150, -50, 2], [70, 130, 4]].map(([dx, dy, ph]) => (
        <At key={ph} x={790 + dx} y={680 + dy}><Sparkle size={60} opacity={dia * Math.max(0, Math.sin(s * 4 + ph))} /></At>
      ))}
      <At x={790} y={1080} style={{ transform: `translate(-50%,-50%) scale(${tag2 * 0.85}) rotate(5deg)` }}><PriceTag label="Kz 10 000 000" color="#CF3246" width={560} /></At>
      <At x={545} y={700} style={{ transform: `translate(-50%,-50%) scale(${vs})` }}><Text size={96} color={GOLD} weight={900} style={{ textShadow: '0 0 30px rgba(255,202,58,.6)' }}>VS</Text></At>
    </AbsoluteFill>
  );
};

export const Smith: React.FC<P> = () => {
  const s = useSeconds();
  const book = usePop(0, 13); const year = usePop(0.6, 9);
  return (
    <AbsoluteFill style={{ perspective: 1400 }}>
      <Shadow x={540} y={1090} w={430} />
      <At x={540} y={720 + Math.sin(s * 2) * 10} style={{ transform: `translate(-50%,-50%) scale(${book}) rotateY(${-22 + Math.sin(s * 1.1) * 12}deg) rotateX(6deg)`, transformStyle: 'preserve-3d' }}>
        <div style={{
          width: 460, height: 600, borderRadius: '10px 24px 24px 10px',
          background: 'linear-gradient(135deg, #8E2C25, #5A1712)',
          boxShadow: '30px 30px 70px rgba(0,0,0,.55), 0 0 70px rgba(255,190,90,.25), inset 18px 0 0 #451009, inset 22px 0 0 rgba(255,255,255,.08)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{ width: 360, height: 500, border: `4px solid ${GOLD}`, borderRadius: 12, marginLeft: 26, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            <Text size={46} color={GOLD} weight={900}>A RIQUEZA</Text>
            <Text size={46} color={GOLD} weight={900}>DAS</Text>
            <Text size={46} color={GOLD} weight={900}>NAÇÕES</Text>
            <div style={{ height: 50 }} />
            <Text size={32} color="#F0DCAA" weight={600}>Adam Smith</Text>
          </div>
        </div>
      </At>
      <At x={540} y={1240} style={{ transform: `translate(-50%,-50%) scale(${year})` }}>
        <Text size={170} color={GOLD} weight={900} style={{ textShadow: '0 0 40px rgba(255,202,58,.55)' }}>1776</Text>
      </At>
    </AbsoluteFill>
  );
};

export const Marginal: React.FC<P> = () => {
  const frame = useCurrentFrame();
  const title = useFade(0, 0.5);
  const vals = [100, 70, 45, 25, 10];
  const colors = ['#3D8BFF', '#5A86F5', '#7A7FE8', '#9877DA', '#B56DCB'];
  return (
    <AbsoluteFill>
      <At x={540} y={340}><Text size={64} color={GOLD} weight={900} style={{ opacity: title }}>UTILIDADE MARGINAL</Text></At>
      <At x={540} y={385 + 40}><Text size={34} color={SOFT} weight={600} style={{ opacity: title }}>cada copo de água vale menos do que o anterior</Text></At>
      {vals.map((v, i) => {
        const p = interpolate(frame, [(0.4 + i * 0.45) * 30, (1.0 + i * 0.45) * 30], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
        const h = v * 6.2 * p; const x = 200 + i * 170;
        return (
          <React.Fragment key={i}>
            <div style={{ position: 'absolute', left: x - 60, top: 1250 - h, width: 120, height: h, borderRadius: '16px 16px 4px 4px', background: `linear-gradient(90deg, ${colors[i]}, ${colors[i]}AA)`, boxShadow: `0 0 40px ${colors[i]}66` }} />
            <At x={x} y={1250 - h - 45}><Text size={46} style={{ opacity: Math.min(1, p * 1.5) }}>{v}</Text></At>
            <At x={x} y={1335} style={{ transform: `translate(-50%,-50%) scale(${p})` }}><Drop size={70} /></At>
          </React.Fragment>
        );
      })}
      <div style={{ position: 'absolute', left: 120, top: 1250, width: 840, height: 5, borderRadius: 3, background: 'rgba(255,255,255,.7)' }} />
    </AbsoluteFill>
  );
};

export const Title: React.FC<P> = () => {
  const s = useSeconds();
  const ring = usePop(0, 12); const a = useFade(0.25, 0.5); const b = usePop(0.45, 10);
  return (
    <AbsoluteFill>
      <At x={540} y={870}><Rays size={1700} rotate={-s * 12} opacity={useFade(0, 0.8)} /></At>
      <At x={540} y={870} style={{ transform: `translate(-50%,-50%) scale(${ring}) rotate(${s * 40}deg)` }}>
        <svg width={940} height={940} viewBox="0 0 940 940" style={{ filter: 'drop-shadow(0 0 25px rgba(100,170,255,.9))' }}>
          <circle cx="470" cy="470" r="400" fill="none" stroke="#5AA0FF" strokeWidth="10" />
          <circle cx="470" cy="470" r="440" fill="none" stroke={GOLD} strokeWidth="8" strokeDasharray="900 482" strokeLinecap="round" />
        </svg>
      </At>
      <At x={540} y={810}><Text size={58} spacing={6} style={{ opacity: a }}>FUNDAMENTOS DE</Text></At>
      <At x={540} y={910} style={{ transform: `translate(-50%,-50%) scale(${0.8 + 0.2 * b})`, opacity: Math.min(1, b) }}>
        <Text size={78} weight={900} style={{ background: `linear-gradient(180deg, #FFE48A, ${GOLD} 55%, #E79A12)`, WebkitBackgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 0 25px rgba(255,202,58,.5))' }}>MICROECONOMIA</Text>
      </At>
    </AbsoluteFill>
  );
};

export const Agents: React.FC<P> = ({ dur }) => {
  const s = useSeconds();
  const items: [Parameters<typeof Tile>[0]['kind'], string, string][] = [['cart', 'CONSUMIDORES', '#2F7BEA'], ['factory', 'EMPRESAS', '#EA6E28'], ['tag', 'PREÇOS', '#25A86A']];
  return (
    <AbsoluteFill>
      {items.map(([k, label, c], i) => {
        const p = usePop(i * dur * 0.3); const t = useFade(i * dur * 0.3 + 0.2, 0.4);
        const y = 480 + i * 330;
        return (
          <React.Fragment key={k}>
            <At x={300} y={y + Math.sin(s * 2 + i) * 8} style={{ transform: `translate(-50%,-50%) scale(${p}) rotate(${(1 - p) * -20}deg)` }}><Tile kind={k} color={c} /></At>
            <div style={{ position: 'absolute', left: 460 + (1 - t) * 60, top: y - 40, opacity: t }}><Text size={62} weight={900} style={{ textAlign: 'left' }}>{label}</Text></div>
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

export const Markets: React.FC<P> = ({ dur }) => {
  const frame = useCurrentFrame(); const s = useSeconds();
  const draw = interpolate(frame, [0.2 * 30, 1.6 * 30], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const eq = useFade(1.6, 0.4);
  const words = ['CONCORRÊNCIA PERFEITA', 'MONOPÓLIO', 'EXTERNALIDADES', 'TEORIA DOS JOGOS'];
  const i = Math.min(3, Math.floor(s / (dur * 0.24)));
  const wIn = interpolate(s - i * dur * 0.24, [0, 0.3], [0, 1], clamp);
  const L = 900;
  return (
    <AbsoluteFill>
      <At x={540} y={340} style={{ transform: `translate(-50%,-50%) scale(${0.85 + 0.15 * wIn})`, opacity: wIn }}><Text size={66} color={GOLD} weight={900}>{words[i]}</Text></At>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <defs><filter id="gl"><feGaussianBlur stdDeviation="6" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter></defs>
        <path d="M190 480 V1220 H930" fill="none" stroke="rgba(255,255,255,.85)" strokeWidth="6" strokeLinecap="round" />
        <path d="M230 540 L870 1160" stroke="#5AAAFF" strokeWidth="13" strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - draw)} filter="url(#gl)" />
        <path d="M230 1160 L870 540" stroke="#FF9A3C" strokeWidth="13" strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - draw)} filter="url(#gl)" />
        <g opacity={eq}>
          <path d="M550 850 V1220 M190 850 H550" stroke="rgba(255,255,255,.45)" strokeWidth="4" strokeDasharray="14 12" />
          <circle cx="550" cy="850" r={22 + 6 * Math.sin(s * 6)} fill={GOLD} filter="url(#gl)" />
        </g>
      </svg>
      <div style={{ opacity: eq }}>
        <At x={850} y={1200}><Text size={40} color="#5AAAFF" weight={700}>Procura</Text></At>
        <At x={850} y={500}><Text size={40} color="#FF9A3C" weight={700}>Oferta</Text></At>
        <At x={150} y={850}><Text size={46} weight={900}>P</Text></At>
        <At x={550} y={1275}><Text size={46} weight={900}>Q</Text></At>
      </div>
    </AbsoluteFill>
  );
};

export const Angola: React.FC<P> = () => {
  const s = useSeconds(); const title = useFade(0, 0.5);
  const items: [Parameters<typeof Tile>[0]['kind'], string, string][] = [['fuel', 'Combustíveis', '#D9483C'], ['bank', 'Banca', '#3C6ED2'], ['gem', 'Diamantes', '#7A50D2']];
  return (
    <AbsoluteFill>
      <At x={540} y={380}><Text size={96} color={GOLD} weight={900} spacing={14} style={{ opacity: title, textShadow: '0 0 30px rgba(255,202,58,.5)' }}>ANGOLA</Text></At>
      <div style={{ position: 'absolute', left: 340, top: 450, width: 400, height: 10, display: 'flex', opacity: title }}>
        <div style={{ flex: 1, background: '#CC092F' }} /><div style={{ flex: 1, background: '#111' }} />
      </div>
      {items.map(([k, label, c], i) => {
        const p = usePop(0.9 + i * 0.75); const t = useFade(1.1 + i * 0.75, 0.4);
        const x = 200 + i * 340;
        return (
          <React.Fragment key={k}>
            <At x={x} y={830 + Math.sin(s * 2 + i) * 10} style={{ transform: `translate(-50%,-50%) scale(${p})` }}><Tile kind={k} color={c} size={250} /></At>
            <At x={x} y={1050}><Text size={44} weight={700} style={{ opacity: t }}>{label}</Text></At>
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

export const Program: React.FC<P> = () => {
  const card = usePop(0, 14);
  const l = [useFade(0.2, 0.4), useFade(0.35, 0.4), useFade(0.45, 0.4)]; const b = usePop(0.8, 10);
  return (
    <AbsoluteFill>
      <At x={540} y={840} style={{ transform: `translate(-50%,-50%) scale(${0.9 + 0.1 * card})`, opacity: Math.min(1, card) }}>
        <div style={{ width: 900, height: 620, borderRadius: 44, background: 'linear-gradient(160deg, rgba(40,70,150,.85), rgba(15,30,80,.9))', border: '3px solid rgba(110,170,255,.8)', boxShadow: '0 30px 80px rgba(0,0,0,.5), 0 0 70px rgba(90,160,255,.35), inset 0 2px 0 rgba(255,255,255,.2)' }} />
      </At>
      <At x={540} y={650}><Text size={48} color={SOFT} weight={700} spacing={8} style={{ opacity: l[0] }}>MESTRADO EM</Text></At>
      <At x={540} y={760}><Text size={70} weight={800} style={{ opacity: l[1] }}>Economia e Finanças</Text></At>
      <At x={540} y={855}><Text size={70} weight={800} style={{ opacity: l[2] }}>Internacionais</Text></At>
      <At x={540} y={1000} style={{ transform: `translate(-50%,-50%) scale(${0.8 + 0.2 * b})`, opacity: Math.min(1, b) }}><Text size={60} color={GOLD} weight={900}>ACITE · 2026/2027</Text></At>
    </AbsoluteFill>
  );
};

export const Teacher: React.FC<P> = () => {
  const frame = useCurrentFrame(); const s = useSeconds();
  const a = useFade(0, 0.5); const name = usePop(0.25, 10); const c = useFade(1.3, 0.6);
  const u = interpolate(frame, [0.7 * 30, 1.4 * 30], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const shine = interpolate(frame, [1.0 * 30, 2.2 * 30], [-40, 140], clamp);
  return (
    <AbsoluteFill>
      <At x={540} y={880}><Rays size={1900} rotate={s * 10} opacity={useFade(0.2, 1.0)} /></At>
      <At x={540} y={760}><Text size={50} color={SOFT} weight={700} spacing={10} style={{ opacity: a }}>LECCIONADO POR</Text></At>
      <At x={540} y={880} style={{ transform: `translate(-50%,-50%) scale(${0.75 + 0.25 * name})`, opacity: Math.min(1, name) }}>
        <Text size={104} weight={900} style={{
          background: `linear-gradient(100deg, #F2A818 0%, ${GOLD} ${shine - 15}%, #FFF6D0 ${shine}%, ${GOLD} ${shine + 15}%, #E89A10 100%)`,
          WebkitBackgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 0 30px rgba(255,202,58,.55))',
        }}>Lucombo Luveia</Text>
      </At>
      <At x={540} y={985}><div style={{ width: 660 * u, height: 10, borderRadius: 5, background: GOLD, boxShadow: '0 0 25px rgba(255,202,58,.8)' }} /></At>
      <At x={540} y={1090}><Text size={50} weight={600} style={{ opacity: c }}>Fundamentos de Microeconomia</Text></At>
      <At x={540} y={1160}><Text size={42} color={SOFT} weight={600} style={{ opacity: c }}>ACITE · 2026/2027</Text></At>
    </AbsoluteFill>
  );
};

export const SCENE_COMPONENTS = { paradox: Paradox, smith: Smith, marginal: Marginal, title: Title, agents: Agents, markets: Markets, angola: Angola, program: Program, teacher: Teacher };
