import durations from './durations.json';
import words from './words.json';

export const FPS = 30;
export const GAP = 0.45; // pause after each scene's narration (s)
export const END_HOLD = 2.8; // extra time on the closing card (s)
export const LEAD = 0.4; // silence before the first word (s)
export const TRANS = 12; // transition length (frames)

export const SCENE_IDS = ['paradox', 'smith', 'marginal', 'title', 'agents', 'markets', 'angola', 'program', 'teacher'] as const;
export type SceneId = (typeof SCENE_IDS)[number];
export type Word = [string, number, number];
export const WORDS = words as unknown as Record<SceneId, Word[]>;
const DUR = durations as Record<SceneId, number>;

export type SceneSlot = { id: SceneId; index: number; start: number; end: number; startF: number; lenF: number };
let t = LEAD;
export const SCENES: SceneSlot[] = SCENE_IDS.map((id, index) => {
  const d = DUR[id] + GAP + (id === 'teacher' ? END_HOLD : 0);
  const slot = { id, index, start: t, end: t + d, startF: Math.round(t * FPS), lenF: Math.round(d * FPS) };
  t += d;
  return slot;
});
export const TOTAL = t;
export const TOTAL_FRAMES = Math.round(TOTAL * FPS);
export const sceneStart = (id: SceneId) => SCENES.find((s) => s.id === id)!.start;
export const sceneDur = (id: SceneId) => { const s = SCENES.find((x) => x.id === id)!; return s.end - s.start; };

// Caption replacements: what is said vs what is shown
export const CAPTION_REPLACE: Partial<Record<SceneId, [string, string][]>> = {
  smith: [['mil setecentos e setenta e seis.', '1776.']],
};
export const CAPTIONED: SceneId[] = ['paradox', 'smith', 'marginal', 'agents', 'markets', 'angola'];
