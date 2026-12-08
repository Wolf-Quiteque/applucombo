# Intro video – Fundamentos de Microeconomia

Remotion project for the course introduction video shown on `/teaching`.

- `src/` – scenes, captions, timeline and audio mix (React + Remotion)
- `public/audio/` – ElevenLabs narration (voice "Clara", European Portuguese), one clip per scene
- `src/words.json` – ElevenLabs word timings used for the captions
- `public/music.mp3`, `public/sfx/` – ElevenLabs music and sound effects
- `public/fonts/Montserrat.ttf` – Montserrat (SIL Open Font License)
- `narration_script.py` – the narration text for each scene

## Render

```bash
npm install
npx remotion studio                       # preview and edit
npx remotion render Intro out/portrait.mp4           # 1080x1920, phones
npx remotion render IntroLandscape out/landscape.mp4 # 1920x1080, desktop
```

The website uses compressed copies in `public/assets/video/microeconomia/`
(`ffmpeg -i in.mp4 -crf 26 -af alimiter=limit=0.89:level=false -c:a aac -b:a 128k -movflags +faststart out.mp4`).

To change the narration, regenerate the clips and `words.json` with the ElevenLabs
text-to-speech "with-timestamps" endpoint, then update `src/durations.json`.
