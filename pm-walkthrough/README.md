# How Claude helps at every stage of product management

Remotion walkthrough, 1920x1080, 30 fps, 3:05. Example product: The Veedu.

## Commands
    npm install
    npm run studio     # live preview in the browser
    npm run stills     # one PNG per scene -> out/stills/
    npm run render     # refreshes narration.txt + captions.srt, renders out/walkthrough.mp4

## Edit text and timings
Everything on screen is in `src/content.ts`: scene lengths, tools, commands, prompts, narration, mock rows.
Caption cues are derived from the narration, so `npm run render` keeps the video, `narration.txt` and `captions.srt` in sync.

## Add your voice-over
1. Read `narration.txt`; each block shows the scene's time window, e.g. `[0:32–0:47]`.
2. Record one take per scene and keep each inside its window (or record it all in one go and line it up in an audio editor).
3. Export a single file from 0:00 to 3:05 as `public/voiceover.mp3` (or `.wav`).
4. Run `npm run render`. The audio is picked up automatically.
5. If a line runs long, raise that scene's `seconds` in `src/content.ts` and re-render. Captions follow.

## Add screenshots
Save `stage-1.png` … `stage-9.png` in `public/shots/` (see the README there), then `npm run render`.
That stage then shows your screenshot instead of the mock, without the "Illustration" label.
