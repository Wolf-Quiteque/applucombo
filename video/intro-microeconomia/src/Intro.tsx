import React from 'react';
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { CAPTION_REPLACE, CAPTIONED, FPS, SCENES, SceneId, sceneDur, sceneStart, TOTAL, TOTAL_FRAMES, TRANS, Word, WORDS } from './timeline';
import { SCENE_COMPONENTS } from './scenes';
import { FONT, GOLD } from './ui';

// ---------- background ----------
const rand = (i: number) => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); };
const BOKEH = Array.from({ length: 9 }, (_, i) => ({ x: rand(i) * 1080, y: rand(i + 50) * 1920, r: 60 + rand(i + 9) * 110, vx: (rand(i + 3) - 0.5) * 28, vy: -6 - rand(i + 7) * 16, c: ['80,140,255', '255,200,90', '140,110,255'][i % 3] }));
const DUST = Array.from({ length: 45 }, (_, i) => ({ x: rand(i + 100) * 1080, y: rand(i + 200) * 1920, r: 2 + rand(i + 300) * 3, sp: 15 + rand(i + 400) * 30 }));

const Background: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const { width: W, height: H } = useVideoConfig();
  const sx = W / 1080, sy = H / 1920;
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse 80% 55% at 50% 38%, #2C4FA8 0%, #0D1A4A 45%, #050818 100%)' }}>
      {BOKEH.map((b, i) => (
        <div key={i} style={{
          position: 'absolute', left: ((b.x * sx + b.vx * t) % (W + 300)) - 150, top: (((b.y * sy + b.vy * t) % (H + 300)) + H + 300) % (H + 300) - 150,
          width: b.r * 2, height: b.r * 2, borderRadius: '50%', background: `rgba(${b.c},.22)`, filter: `blur(${b.r * 0.35}px)`,
          opacity: 0.6 + 0.4 * Math.sin(t * 0.7 + i),
        }} />
      ))}
      {DUST.map((d, i) => (
        <div key={i} style={{
          position: 'absolute', left: d.x * sx + 18 * Math.sin(t * 0.6 + i), top: ((d.y * sy - t * d.sp) % H + H) % H,
          width: d.r * 2, height: d.r * 2, borderRadius: '50%', background: 'rgb(150,190,255)', opacity: 0.25 + 0.25 * Math.sin(t * 1.3 + i),
        }} />
      ))}
    </AbsoluteFill>
  );
};

// ---------- scene wrapper: zoom-through transition + slow camera push ----------
const SceneFrame: React.FC<{ index: number; lenF: number; children: React.ReactNode }> = ({ index, lenF, children }) => {
  const f = useCurrentFrame();
  const last = index === SCENES.length - 1;
  const enter = index === 0 ? 1 : interpolate(f, [0, TRANS], [0, 1], { extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });
  const exit = last ? 0 : interpolate(f, [lenF, lenF + TRANS], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });
  const push = 1 + 0.04 * Math.min(1, f / lenF);
  const scale = (0.85 + 0.15 * enter) * push * (1 + 0.25 * exit);
  return (
    <AbsoluteFill style={{ transform: `scale(${scale})`, opacity: enter * (1 - exit), filter: exit > 0.01 ? `blur(${exit * 8}px)` : undefined }}>
      {children}
    </AbsoluteFill>
  );
};

// ---------- captions (one gold word, the one being spoken) ----------
type Tok = [string, number, number];
const chunksFor = (id: SceneId): Tok[][] => {
  const words: Tok[] = WORDS[id].map((w: Word) => [...w] as Tok);
  for (const [phrase, shown] of CAPTION_REPLACE[id] ?? []) {
    const p = phrase.split(' ');
    for (let k = 0; k + p.length <= words.length; k++) {
      if (p.every((x, j) => words[k + j][0].toLowerCase() === x.toLowerCase())) {
        words.splice(k, p.length, [shown, words[k][1], words[k + p.length - 1][2]]);
        break;
      }
    }
  }
  const out: Tok[][] = []; let cur: Tok[] = [];
  for (const w of words) { cur.push(w); if (cur.length >= 3 || /[,.?:…]$/.test(w[0])) { out.push(cur); cur = []; } }
  if (cur.length) out.push(cur);
  return out;
};
const CHUNKS = Object.fromEntries(CAPTIONED.map((id) => [id, chunksFor(id)])) as Partial<Record<SceneId, Tok[][]>>;

const Captions: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const { width: W, height: H } = useVideoConfig();
  const landscape = W > H;
  const scene = [...SCENES].reverse().find((s) => t >= s.start);
  if (!scene) return null;
  const chunks = CHUNKS[scene.id];
  if (!chunks) return null;
  const local = t - scene.start;
  const cur = [...chunks].reverse().find((c) => local >= c[0][1] - 0.05);
  if (!cur) return null;
  const pop = interpolate(local, [cur[0][1] - 0.05, cur[0][1] + 0.12], [0.8, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(2)) });
  let spoken = 0; cur.forEach((w, k) => { if (w[1] - 0.03 <= local) spoken = k; });
  const len = cur.map((w) => w[0]).join(' ').length;
  const size = landscape ? Math.min(62, Math.floor(1900 / Math.max(len, 1))) : Math.min(80, Math.floor(1380 / Math.max(len, 1)));
  return (
    <AbsoluteFill style={{ justifyContent: 'flex-start', alignItems: 'center', paddingTop: landscape ? 925 : 1500 }}>
      <div style={{ transform: `scale(${pop})`, display: 'flex', gap: '0.3em', fontFamily: FONT, fontWeight: 900, fontSize: size, whiteSpace: 'nowrap', textTransform: 'uppercase', WebkitTextStroke: '3px black', paintOrder: 'stroke fill', filter: 'drop-shadow(0 8px 14px rgba(0,0,0,.6))' }}>
        {cur.map((w, k) => (
          <span key={k} style={{ color: k === spoken ? GOLD : 'white', textShadow: k === spoken ? '0 0 24px rgba(255,202,58,.55)' : undefined }}>{w[0]}</span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---------- audio ----------
const SPEECH: [number, number][] = SCENES.flatMap((s) => WORDS[s.id].map((w) => [s.start + w[1], s.start + w[2]] as [number, number]));
const musicVolume = (f: number) => {
  const t = f / FPS;
  let dist = Infinity;
  for (const [a, b] of SPEECH) dist = Math.min(dist, t < a ? a - t : t > b ? t - b : 0);
  const duck = 0.13 + 0.25 * Math.min(1, Math.max(0, (dist - 0.15) / 0.5));
  const fade = Math.min(1, t / 0.6) * Math.min(1, Math.max(0, (TOTAL - t) / 2.5));
  return duck * fade;
};
const Sfx: React.FC<{ name: string; at: number; vol: number }> = ({ name, at, vol }) => (
  <Sequence from={Math.max(0, Math.round(at * FPS))} layout="none"><Audio src={staticFile(`sfx/${name}.mp3`)} volume={vol} /></Sequence>
);
const SFX: [string, number, number][] = [
  ...SCENES.slice(1).map((s) => ['whoosh', s.start - 0.2, 0.35] as [string, number, number]),
  ['drop', sceneStart('paradox') + 0.05, 0.55], ['pop', sceneStart('paradox') + 0.7, 0.35],
  ['sparkle', sceneStart('paradox') + sceneDur('paradox') * 0.45, 0.5], ['kaching', sceneStart('paradox') + sceneDur('paradox') * 0.45 + 0.7, 0.45],
  ['book', sceneStart('smith') + 0.1, 0.55], ['blips', sceneStart('marginal') + 0.4, 0.4], ['impact', sceneStart('title') - 0.05, 0.6],
  ...[0, 1, 2].map((k) => ['pop', sceneStart('agents') + k * sceneDur('agents') * 0.3, 0.4] as [string, number, number]),
  ['draw', sceneStart('markets') + 0.2, 0.45],
  ...[0, 1, 2].map((k) => ['pop', sceneStart('angola') + 0.9 + k * 0.75, 0.4] as [string, number, number]),
  ['pop', sceneStart('program'), 0.35],
  ['riser', sceneStart('teacher') - 2.6, 0.4], ['impact', sceneStart('teacher') + 0.25, 0.55], ['sparkle', sceneStart('teacher') + 0.8, 0.4],
];

// ---------- composition ----------
const Stage: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { width: W, height: H } = useVideoConfig();
  if (W <= H) return <>{children}</>;
  // Scene artwork lives roughly in portrait y 280-1340; fit that band into the 16:9 frame.
  const k = 0.72;
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transformOrigin: '0 0', transform: `translate(${W / 2 - 540 * k}px, ${460 - 820 * k}px) scale(${k})` }}>
      {children}
    </div>
  );
};

const Brand: React.FC = () => {
  const { width: W, height: H } = useVideoConfig();
  if (W <= H) return null;
  return (
    <div style={{ position: 'absolute', left: 60, top: 48, fontFamily: FONT, fontWeight: 800, fontSize: 21, letterSpacing: 3, color: 'rgba(190,210,255,.75)' }}>
      FUNDAMENTOS DE MICROECONOMIA <span style={{ color: GOLD }}>·</span> ACITE 2026/2027
    </div>
  );
};

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: '#050818' }}>
      <Background />
      <Brand />
      <Stage>
      {SCENES.map((s) => {
        const Comp = SCENE_COMPONENTS[s.id];
        const last = s.index === SCENES.length - 1;
        return (
          <Sequence key={s.id} from={s.startF} durationInFrames={s.lenF + (last ? 0 : TRANS)} name={s.id}>
            <SceneFrame index={s.index} lenF={s.lenF}><Comp dur={s.end - s.start} /></SceneFrame>
            <Audio src={staticFile(`audio/${s.id}.mp3`)} volume={1} />
          </Sequence>
        );
      })}
      </Stage>
      <Captions />
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 75% 70% at 50% 50%, transparent 55%, rgba(0,0,0,.75) 100%)' }} />
      <div style={{ position: 'absolute', left: 0, top: 0, height: 9, borderRadius: 4, width: Math.max(12, (width * frame) / TOTAL_FRAMES), background: GOLD, boxShadow: '0 0 14px rgba(255,202,58,.8)' }} />
      <Audio src={staticFile('music.mp3')} volume={musicVolume} />
      {SFX.map(([n, at, v], i) => <Sfx key={i} name={n} at={at} vol={v} />)}
    </AbsoluteFill>
  );
};
