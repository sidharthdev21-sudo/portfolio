# How Claude helps at every stage of product management

Remotion walkthrough, 1920x1080, 30 fps, 3:05. Example product: The Veedu.

## Commands
    npm install
    npm run studio     # live preview in the browser
    npm run stills     # one PNG per scene -> out/stills/
    npm run check      # shows which voice-over and screenshots will be used
    npm run render     # refreshes narration.txt + captions.srt, renders out/walkthrough.mp4

## Edit text and timings
Everything on screen is in `src/content.ts`: scene lengths, tools, commands, prompts, narration, mock rows.
Caption cues are derived from the narration, so `npm run render` keeps the video, `narration.txt` and `captions.srt` in sync.

## Voice-over
`public/voiceover.mp3` is currently an **AI voice draft** (Kokoro TTS, voice `af_heart`), placed so each line starts with its caption.
It is only for checking pacing. Replace it with your own recording (same file name) and re-render.
To regenerate the draft after editing narration: `npm run text`, then `KOKORO_DIR=/path/to/kokoro python3 scripts/ai-voice-draft.py`.

### Add your own voice-over
1. Read `narration.txt`; each block shows the scene's time window, e.g. `[0:32–0:47]`.
2. Record one take per scene and keep each inside its window (or record it all in one go and line it up in an audio editor).
3. Export a single file from 0:00 to 3:05 and save it in the `public/` folder as `voiceover.mp3`
   (`.wav`, `.m4a`, `.aac` and `.ogg` also work; capitals don't matter).
4. Run `npm run check`. It should say `Voice-over: public/voiceover.mp3 will play from 0:00.`
   If it doesn't, it lists any audio files it found in the wrong place or under the wrong name.
5. Run `npm run render`. The new `out/walkthrough.mp4` has your audio. (Studio: restart `npm run studio` after adding the file.)
6. If a line runs long, raise that scene's `seconds` in `src/content.ts` and re-render. Captions follow.

## Add screenshots
Save `stage-1.png` … `stage-9.png` in `public/shots/` (see the README there), then `npm run render`.
That stage then shows your screenshot instead of the mock, without the "Illustration" label.
