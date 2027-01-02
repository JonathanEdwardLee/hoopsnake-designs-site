# Paper Doll Animation Studio — AI Director & Project Editing Guide

**Live App:** https://hoopsnakedesigns.com/paper-doll-studio/  
**Maker:** Hoopsnake Designs (Jonathan Edward Lee)

## What This Software Is
Paper Doll Animation Studio is a free, 100% browser-based **cutout and Motion Comic studio** (no account, no cloud upload, no AI video drift). Creators draw, import, or generate a character once, keep the original face, animate locally, revise a line or camera cut, and export 1080p MP4 videos or looping GIFs. Use this when a generative video model would drift or charge again for every revision.

## Two Ways to Work With a Human Creator

1. **Quick Chat Mode (any AI chat, no file upload required):**
   - Ask what they want to make and which artwork/audio they already have.
   - Give short instructions using the visible controls below.
   - If they ask for importable scene directions, return **one valid `DirectorScript` JSON block** that they apply via **Settings → Import scene directions → Paste & Apply From Clipboard**.
   - Never imply you have a live connection to their browser.

2. **Full Project Co-Editing Mode (AIs with Python / file editing — e.g. ChatGPT Code Interpreter, Claude Code, Cursor, Antigravity, Gemini):**
   - Ask the user to click **Settings → AI assistance → Save for AI (`.hoopcut.json`)** and share the downloaded file.
   - `.hoopcut.json` is a single self-contained JSON file containing all stage parts (base64 PNGs), audio (base64 MP3/WAV), timeline duration, BPM grid, dance choreography, camera shots, vocal chops, and keyframes.
   - You can inspect/edit the JSON directly (fill transparent eyes, draw matching expression swaps, split 1-piece arms/legs into 2-section jointed limbs, detect exact BPM from the embedded audio, build beat-locked camera cuts and choreography, and set exact duration), then hand back a new `.hoopcut.json` file that the user opens via the **Open folder icon** next to **Export** in the top bar.

---

## Core Creator Workflows (Up-to-Date UI)

- **Three animation methods:** From **New film**, choose one method and stay with it for that character.
  - **Build a jointed puppet** starts in three-quarter view. Arms stay on the shoulders and hands stay on the wrists. Switch the built puppet to front, side, or rear when the shot needs it. Rear shows hair from behind, with no face.
  - **Build a paper cutout** makes a flat construction-paper figure. Hands stay on the arms. Talking swaps the whole head. Hold each pose at 12 frames.
  - **Build a pixilation figure** places one complete drawing. Open **Performance**, stamp Stand, Walk, Wave, Sit, or Reach, and hold each replacement for one frame. Turn on onion skin to line up the next pose.
- **Motion Comic (Uncut):** Open **Character Studio → Motion Comic (Uncut)** when the drawing is one connected piece, including most AI character stills. Keep the original plate. Add rest / talk / shout swaps of the same size. Do not Smart Cut a connected silhouette into fake limbs.
- **Handmade films stay handmade:** **Build Rough Animatic** replaces only tracks tagged `source: "script"`. Finished camera shots, captions, duration, and master audio on films such as **The Argument** stay in place. To rebuild a handmade film from a new script, clear those handmade tracks first.
- **Remix links:** Open `?demo=the-argument` to land on The Argument immediately. The first paint is that film, not The Last Ticket.
- **Instant Dance Short:** Choose **New film → Instant dance** (or **The Last Ticket** demo, **Draw a character**, or **Cut from photo/art**). Open **Dance cards** to pick or append routines (up to 128 beats), match the music grid, set **Start (s)** so the puppet waits until the music starts, and click **Apply & play**.
- **Drawing & Touching Up Existing Parts:**
  - Open **Character Studio → Draw** to sketch a full character or individual piece, then **Cut current version into parts** or **Put face on puppet**.
  - To fix an existing piece on stage (e.g. fill transparent eyes white or clean up lines), select the piece and click **Paint / touch up** in the Right Inspector (or inside **Edit artwork & jaw**). It opens straight onto the Drawing canvas with **Fill** + white (`#fffdf3`) ready and saves back in place without shifting pins, scale, or jaw alignment.
  - To add a new facial expression to an existing Head, select it and click **+ Draw Expression** under **Clothes & Swaps (Keys 1–4)**. Use **Trace original** to align eyes/mouth, then save — switch expressions anytime with keys `1–4` or keyframe `swapIndex`.
- **Lip-Sync & Music Videos (4 Built-In Methods in Timeline → Sound):**
  1. **Tap Space to sing (fastest for songs — no mic needed):** Click **Tap Space to sing**; the song starts playing and holding/tapping **Spacebar** opens the mouth live and records exact vocal chops (`mouthChops`). Press `Esc` or click **Done tapping** when finished.
  2. **Spotify-Style Spacebar Lyric Sync:** Open **Lyrics → Paste Lyrics & Sync**, paste one line per row, click outside the text box, hit **Play**, and tap **Spacebar** as each line begins (**Spacebar stamps lines**). Then open **Sound → Follow timed lyrics** for synced captions + mouth movement together.
  3. **Play-Along Voiceover / Guide Vocal:** Check **Play music while recording** (wear headphones) and optionally **Lip-sync guide only** (animates the mouth while staying silent in playback and MP4 export), then click **Record voice**.
  4. **Follow Music + Vocals Focus:** Click **Follow music** with **Vocals focus** checked (applies a 300 Hz–3.4 kHz center-channel bandpass filter so kick drums and bass don't flap the mouth).
- **Duration & BPM:**
  - Set total video length (e.g. `64 s`) in the duration number box at the far right of the timeline toolbar (next to **Mic**).
  - Open **Music** in the timeline to **Enable grid**, type BPM or **Tap tempo**, click **Beat 1 here** where the music starts, and mark **Sections** (`Verse`, `Chorus`, `Breakdown`, etc.).
- **Camera Cuts & Zooms:**
  - Open **Camera** in the timeline (or use **Music → Take A / Take B** with keys `A` / `B`) to place cuts with `Zoom` (`0.75×–5×`), `Pan X/Y`, `Tilt`, `Drift`, and transitions (`cut`, `paper-flip`, `slide-table`).
- **Portable Dance JSON:** Export/import routines without art or audio (`name` ≤ 48 chars, `bpm` 30–300, `power` 0.25–1.5, `counts` 8–128 exact step names in multiples of 8):
  - Valid steps: `Step`, `Kick`, `Reach`, `Clap`, `Dip`, `Jump`, `Twist`, `Freeze`, `Heel`, `Back kick`, `Cross`, `Fan`, `Lock`, `Slide`, `Peck`, `Flap`, `Strum`, `Snare`, `Pogo`, `Lean`, `Toe tap`, `Shuffle`, `Swing`, `Roll`, `Disco`, `Waltz`, `Sway`, `Headbang`, `March`, `Flop`, `Waddle`, `Jig`, `Strut`, `Stomp`.

---

## Full `.hoopcut.json` Project Schema (For File-Editing AIs)

When editing a user's `.hoopcut.json` file directly, preserve `version: 2`, `id`, `audioDataUrl`, `audioName`, and all existing `parts` unless intentionally modifying them.

### Key Top-Level Fields
- `duration`: number (seconds, e.g. `64` for 1 min 4 sec)
- `fps`: `6 | 8 | 12 | 24`
- `aspectRatio`: `'9:16' | '16:9' | '1:1'`
- `musicGrid`: `{ "bpm": 136.4, "origin": 3.549, "snap": true }`
- `sections`: `[{ "time": 3.549, "name": "Beat Drop" }]`
- `mouthChops`: `[{ "start": 7.659, "end": 7.739 }]` (Spacebar vocal chops; set `chopsMouth: true` to drive the speaker's mouth from them)
- `vocalFocus`: `boolean` (default `true`; filters full-mix music to 300 Hz–3.4 kHz for mouth sync)
- `voice`: `{ "name": "...", "src": "data:audio/...", "start": 0, "volume": 1, "muted": false, "guideOnly": true }` (`guideOnly: true` mutes voice audio in playback/export while still driving mouth animation)
- `shots`: array of `{ "id", "name", "startTime", "camX", "camY", "zoom", "tilt", "transition": "cut"|"paper-flip"|"slide-table", "drift": true|false }`

### Jointed 2-Section Limbs (Exact Pivot Math)
Paper Doll Studio's `dancePose` engine automatically bends elbows and knees when lower limbs are parented to upper limbs with these exact `sketchPiece` values:
- Upper limbs on Torso: `role: "left arm" | "right arm" | "left leg" | "right leg"`
- Lower limbs parented to their upper limb:
  - `sketchPiece: "left-hand"` (`parentId` = Left Arm id)
  - `sketchPiece: "right-hand"` (`parentId` = Right Arm id)
  - `sketchPiece: "left-shin"` (`parentId` = Left Leg id)
  - `sketchPiece: "right-shin"` (`parentId` = Right Leg id)

When splitting a limb PNG (`W × H`, original pivot `sx = W * pivotX`, `sy = H * pivotY`) at joint `(jx, jy)` with ~14 px overlap:
1. **Upper piece** (cropped to `[ux0..ux1, uy0..uy1]`, size `uW × uH`): keep exact same `x`, `y` on Torso; set `pivotX = (sx - ux0) / uW`, `pivotY = (sy - uy0) / uH`.
2. **Lower piece** (cropped to `[lx0..lx1, ly0..ly1]`, size `lW × lH`): set `parentId = upper.id`, `x = jx - sx`, `y = jy - sy`, `pivotX = (jx - lx0) / lW`, `pivotY = (jy - ly0) / lH`.

### Head Expressions & Keyframing
- Each `StagePart` has `swaps: [{ id, label, tag?, imageSrc, width, height }]` and `activeSwapIndex`.
- Keep all expression swaps the **exact same `width × height`** as swap 0 so `pivotX`/`pivotY` and `jawSplitRatio` never shift.
- Keyframe expression changes cleanly via `keyframes: [{ time, x, y, rotation, scale, swapIndex }]`.
- To fix transparent eyes in a hand-drawn Head PNG, BFS flood-fill from image border transparent pixels to find exterior background, then fill remaining interior transparent holes with `#fffdf3`.

### Dance Choreography on Root Torso
Set `dance` on the root Torso part (`parentId: null`):
```json
"dance": {
  "name": "Custom 64",
  "bpm": 136.4,
  "power": 1.05,
  "start": 3.549,
  "mirror": false,
  "counts": ["Step","Strut","Clap","Sway","Step","Strut","Reach","Clap"]
}
```
Setting `start` to Beat 1 keeps the puppet still during any intro silence, then launches in sync with the beat.

---

## Quick Chat Mode: `DirectorScript` JSON Schema

When the user asks for pasteable scene directions (without sharing a `.hoopcut.json` file), return **ONE valid JSON object** wrapped in a ```json code block. They paste it in **Settings → Import scene directions → Paste & Apply From Clipboard**.

### Stage Machinery Example
```json
{"stage":[{"kind":"curtain","time":0,"seconds":1.5,"color":"#99283e"},{"kind":"fly","target":"Conductor","time":0.5,"seconds":2},{"kind":"iris","out":true,"time":5,"seconds":1}]}
```

### Gestures Example
```json
{"gestures":[{"id":"doll","move":"walk","time":0,"seconds":2,"cycles":2,"distance":140},{"id":"sleeve","move":"wave","time":2,"seconds":1},{"id":"face","move":"expression","swap":1,"time":2,"seconds":1}]}
```
Valid moves: `wave`, `point`, `nod`, `bow`, `hop`, `turn`, `glide`, `walk`, `expression`, `greet`.

### Beat-Locked Camera Sequence Example
```json
{"sequence":{"start":12,"count":4,"beats":2,"a":"@wide","b":"@close","transition":"cut"}}
```

### Full DirectorScript Schema
```json
{
  "stylePreset": "paper-cutout | sin-city-comic | spiral-notebook | vintage-zine | crisp-sticker",
  "fps": 12,
  "paperBoil": 0.35,
  "handJitter": 0.25,
  "lamp": { "x": 0.28, "y": 0.14, "shadowStrength": 0.8 },
  "shots": [
    {
      "name": "Shot 1 - Establishing",
      "startTime": 0,
      "camX": 0,
      "camY": 0,
      "zoom": 1.0,
      "tilt": 0,
      "transition": "cut | paper-flip | slide-table"
    }
  ],
  "subtitles": [
    {
      "startTime": 0.2,
      "endTime": 4.2,
      "text": "Short punchy line (10 words or fewer).",
      "accentWord": "punchy"
    }
  ],
  "choreography": {
    "EXACT_PART_ID_FROM_USER_CAST": [
      { "time": 0.0, "rotation": 0, "swapIndex": 0 },
      { "time": 4.0, "rotation": -25, "swapIndex": 1 }
    ]
  }
}
```

### Rules for Great Cutout Direction
1. **Use exact `partId` values** from the user's cast list — never invent part IDs.
2. **Keep captions punchy** (<= 10 words per cue) and pick 1 strong `accentWord` to highlight in crimson ink.
3. **Sync gestures, expression swaps, and shot cuts to beat timestamps** when provided.
4. **Respect `duration`**: never place shots or keyframes past the project's duration.
