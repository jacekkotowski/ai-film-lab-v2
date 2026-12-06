# PLAN — a thin Android app for quick films (online with AI, offline without)

**Status: PLAN, 2026-12-06.** Written on Jacek's "go" after a Q&A in one
session. Nothing is built. Every number below says whether it was
**measured** (a file, a test, a `wc`) or **reasoned**.

**Not checked by anyone yet**, and checked first (step 0): whether
manim-web's text is sharp enough at 1080×1920; whether the WebView can
encode H.264 itself; how fast a 1080×1920 frame renders on his phone;
how long depth takes per photo on the phone. Most of what we reuse from
FlatRaster was **tested on a computer, never on a phone** (its own notes).

---

## 0. What was decided (the Q&A)

| # | question | decided |
|---|---|---|
| 1 | which "desktop app" | The desktop app is what exists (FILM.bat / SLIDES.bat). We build the **Android app**. Its web page also opens in Chrome on the PC for writing and preview. |
| 2 | Manim on a phone | **manim-web** (TypeScript Manim; 3D through three.js), copied into the APK. If its text fails step 0: our own small kit on three.js / Canvas, ported from `slides/aimanim/kit.py`. Real Manim stays in `slides/`. |
| 3 | what AI does | **Text only**: a dense, unambiguous script that fits the length, split into sections; a digest of a public YouTube video. All rendering on the phone. |
| 4 | a typical film | Face intro → 3–6 slides with his voice over them → face outro. A photo or a clip can stand in for any slide. |
| 5 | teleprompter | Intro and outro: front camera, text near the lens. Voice-over: full screen, one paragraph per section. Scrolls only while he speaks (as the desktop booth). |
| 6 | length limits | 1 min / 3 min / none. A live word budget per section. No-AI mode only marks what is over and **never changes his words**. |
| 7 | output | 1080×1920, 24 fps, **H.264** MP4 to the phone; H.265 as a setting. YouTube through the share sheet, no login in the app. |
| 8 | thin | No Gradle, no libraries except those named here; Android's own encoder, camera and muxer. Target APK under ~30 MB. |
| 9 | faces | Keep his face framed in camera takes; pan to faces in photos. |
| 10 | 2.5D | **In v1**, on photos, as an optional download (runtime + model) the first time it is switched on. |
| 11 | editing | No timeline. A film is a list of sections (intro, 1..n, outro); each has its text, its take, its picture. Drag to reorder, re-take one. |
| 12 | code slides | Paste code → split into two columns A \| B → `columns` pan, crossing on a word he taps. Lines over 18 characters are flagged. |
| 13 | sound | The voice chain from Codec2 Recorder (in FlatRaster) at 48 kHz, plus what the desktop has and it lacks; one music track ducked; −14 LUFS. Desktop `audio.py` untouched. |
| 14 | captions | From his script (he reads it word for word), placed on the pauses in his take. Offline, no speech model. |
| 15 | AI provider | **Gemini, free key, for everything**, the Stash Reader way. Claude takes the same prompts. Price, recorded: on the free tier Google uses what is sent (his scripts, his voice) to improve its products. |
| 16 | desktop ↔ phone | The phone exports a folder with the desktop's file names, so FILM.bat can finish a phone film. |
| 17 | language | English interface; scripts in any language; Polish letters tested from step 1. |
| 18 | v1 is done when | On the phone, offline: a 1-minute film (face intro, 3 slides, outro), typing → MP4, in under 15 minutes. |
| — | vendored code | OK: manim-web + three.js in the APK; MediaPipe as FlatRaster builds it; onnxruntime-web + depth model as an optional download. |
| — | the phone | Android, "good params", H.264 and H.265. Assumed 64-bit ARM (MediaPipe needs it); the self-test prints what it really is. |

## 1. What we copy, from where, and has it run on a phone

| need | source | on a phone? |
|---|---|---|
| Build without Gradle (aapt2, javac, d8, zipalign, apksigner), CI with emulator smoke test, GitHub Release with a stable link | `apk-news-reader` (Stash Reader) `build.sh`, `.github/workflows/android.yml` | yes (his daily app) |
| WebView UI + small `@JavascriptInterface` bridge; all network in Java on background threads | Stash Reader `MainActivity`, its CLAUDE.md rules | yes |
| Gemini call: own key in `x-goog-api-key` header, JSON answer by `responseSchema`, 429 = "free limit reached" | Stash Reader `Gemini.java` (243 lines, no Android imports, tested on a PC) | yes |
| Camera2 frames, NDK C filters with the 16 KB page flag | `apk-codec2flatraster` (FlatRaster) `CameraSource.java`, `build.sh` | camera yes; filters partly |
| Face follow without the tremble: the camera's face box trembles ~3 px, so it measures the face's motion itself to a fraction of a pixel | FlatRaster `flat_track` in `jni/flat.c`, `tests/hold_test.py` | **no** (computer only, 0.17) |
| Face points (eyes, mouth): MediaPipe Tasks 1.2.3, pinned, SHA-256, Google's statistics logger removed, arm64 only | FlatRaster `Landmarks.java`, `third_party/mediapipe/get.sh` | **no** (0.19: "never run on a phone") |
| Voice: low cut, denoise (Wiener, measured room), treble lift, level, limiter, voice detection | FlatRaster `src/pl/dyktafon/` = Codec2 Recorder 2.7 | yes, in Codec2 Recorder, at 8/16 kHz |
| MP4 out: phone's encoder + `MediaMuxer` + AAC | FlatRaster `Mp4Export.java`, `VideoEncoder` | not stated |
| Move sizes, columns pan, pause cutting, prompter that waits | this repo, `film/ffilm/moves.py`, `tighten.py`, `booth.py` | desktop only |
| Word budget | `.claude/skills/write-to-fit` (2 films measured) | — |

FlatRaster's APK with MediaPipe: `dist/FlatRaster-0.29.apk` = 24,581,473 bytes (measured, `wc -c`). That is the size class to expect.

## 2. The app, as the producer sees it (five screens, no more)

1. **Films** — a list. "New film": title + length (1 min / 3 min / none) + AI on/off.
2. **Write** — the sections as cards (intro, 1..n, outro). Each card: its text, its picture
   (slide template / photo / clip / code), its budget bar (words used / words allowed,
   red when over). AI button per card and for the whole film: "write", "cut to fit",
   "from YouTube link". Every AI change shows **what it cut or changed first**; he accepts or not.
3. **Record** — the prompter. Intro/outro: front camera, text in a narrow band under the
   lens. Voice-over: one card at a time, full screen, the slide shown small above.
   Re-take one card without touching the others.
4. **Look** — a quick preview (small size), the film plays with its pans, captions, music.
   Per card: move (push / pan / drift / columns / 2.5D), hold longer/shorter.
5. **Export** — MP4 (H.264, 1080×1920, 24 fps) to the phone, share sheet; and "for the
   desktop" (the folder of §6).

Stressed-producer rules: one main button per screen; nothing asks a question that has a
sensible default; the length is always on screen; the app never loses a take (every take
is kept; the newest is used).

## 3. How it is built (the split)

- **Java** (as Stash Reader / FlatRaster): camera, microphone, voice chain, face tracking,
  MediaPipe, network (Gemini), files, the final MP4 (`MediaMuxer`).
- **WebView page** (`assets/index.html` + vendored JS): the five screens, the prompter text,
  slide templates (manim-web), the picture of every frame (three.js: crop window = camera,
  2.5D = photo on a plane bent by its depth map), captions.
- **Encoding, route A (to test first):** the page draws each frame on a canvas; the
  WebView's own `VideoEncoder` (WebCodecs) encodes H.264 in hardware; the encoded chunks
  (small: ~1–1.5 MB/s at 8–12 Mbit/s, reasoned) go over the bridge to Java's `MediaMuxer`
  with the AAC voice+music track made in Java.
  **Route B (fallback):** Java draws with OpenGL ES straight into `MediaCodec`'s input
  surface; slides come in as frames rendered by the page. More Java, no WebCodecs.
- **On the PC:** the same `index.html` in Chrome (no camera chain, no MediaPipe): write,
  AI, preview of slides. Not a second app.

## 4. The picture: our desktop experience, ported as numbers

From `film/ffilm/moves.py` (measured taste, kept as constants in one JS file):

| constant | value | meaning |
|---|---|---|
| BASE | 1.06 | a photo never sits at full size: room to move, hides edges |
| PUSH | 0.16 | scale change of a push in / pull out |
| PAN | 0.13 | fraction of the width a pan travels |
| DRIFT | 0.045 | barely moving, not dead |
| ROLL | 0.5° | added to lateral moves |
| SETTLE | 0.85 | show this fraction of a move, then cut |
| SUBJECT_LEAD / VIDEO_BASE | 1.0 / 1.0 | a talking head is framed and left alone; no extra zoom on video |
| PARALLAX, PARALLAX_TRAVEL | 1.0, 0.1 | 2.5D strength; at most 10% of the window's width counts |
| COLUMNS_HOLD, COLUMNS_BREATH | 0.375, 0.04 | two-column pan: hold each column 37.5% of the shot, holds 4% tighter |
| COLUMNS_PAN | 2.0 s | with a crossing word: the pan takes 2 s centred on it (fixed 2026-10-10 after the camera left column A while A was still being said) |

- The phone records **vertical 1080×1920** itself, so the desktop's 16:9 → 9:16 crop
  (which kept 32% of the width) is gone.
- Face in a take: MediaPipe gives the face; the window follows it the FlatRaster way (its
  own sub-pixel measure, not the trembling box). Face in a photo: the move drifts toward it
  (`SUBJECT_LEAD` for stills is a third of the way, as the desktop does).
- 2.5D: Depth Anything V2 **Small** int8, 27,258,801 bytes (measured, `film/models/README.md`;
  Apache-2.0 — Base and Large are non-commercial), run by onnxruntime-web in the page,
  once per photo, kept. Off → the photo is flat, exactly as without it.
- Background blur behind him: MediaPipe's selfie segmentation (from memory; not in either
  repo yet) — optional, off by default.
- Looks (grain etc.): not in v1 (on the desktop they are off by default too).

## 5. The sound

- Start from FlatRaster's `pl.dyktafon` chain (low cut, denoise, treble, level, limiter,
  voice detection). Its own header: at another sample rate every filter keeps its
  frequency and time constant → run it at **48 kHz** (reasoned from the comment; test it).
- Add what the desktop has and it lacks: **+2.5 dB at 110 Hz** (warmth), the **second gate**
  after the evener, **−14 LUFS** at the end. Desktop numbers from `film/WHAT_IT_DOES.md`.
- Pauses: over **0.6 s** become **0.4 s**, 5 ms fades at each join (`tighten.py`: OVER, KEEP, FADE).
- Music: one track (his, chosen once), cut or looped to length, faded, ducked under the voice.
- Check: one take of his through the phone chain and through `film` on the desktop;
  compare loudness (LUFS) and the room level. Same within 1 dB = done (a target, to agree).

## 6. Text, length and the AI

- **Budget:** plan with **1.47 words/s** (the slowest of the measured films, write-to-fit):
  1 min ≈ **88 words**, 3:00 ≈ **265**. The app keeps his real rate per finished film and
  shows it next to the budget (re-measure, as the skill says). Measured rates so far:
  1.47, 1.83, 1.875; 2.0–2.4 on finals with `speed: 1.25`.
- **The prompts pack** — one plain text file per task, the same words for Gemini and
  Claude, each asking for the same JSON (sections → text, words, seconds; and a list
  "changed or cut, and why"):
  1. `write` — notes/topic → dense script in sections, inside the budget (from `write-to-fit`, `evidence-dense-short-presentation`)
  2. `cut` — over budget → drop whole sentences that say something twice (from `fit-to-length`)
  3. `evidence` — a topic → 2–3 keys, each as code or a free photo with its licence (from `evidence-short`)
  4. `columns` — code or a formula → A and B columns, lines ≤ 18 characters (from `two-column-boards`, `pan-boards-canvas`)
  5. `youtube` — a public YouTube link → a timed digest to write from (Gemini only)
  Every prompt carries his rule: **his words are his**; anything cut or changed is listed first.
- **Gemini:** the Stash Reader class, model name in one place (Stash uses
  `gemini-3.5-flash-lite`; the YouTube task may need a non-lite model — step 4 measures).
  Public YouTube videos only; free tier 8 h of YouTube a day (`film/docs/tech/gemini-api.md`).
- **Offline:** everything except the AI buttons works; they say "needs internet".

## 7. Captions

His script is known word for word. The app splits it into caption lines and places them
on his speech: the voice detection of the chain marks speech and pauses; lines are laid on
the speech runs in order, words spread by their length. No speech model on the phone.
The weak spot: a sentence he skipped or changed — the app shows a line that found no speech.
Gemini word timestamps (`gemini-3.5-transcribe`) only as a second opinion, after step 5
measures them against the desktop's placement on one take (Google's own docs: word
timestamps can lower accuracy; marked experimental).

## 8. Steps — each ends with green CI on the exact commit and a GitHub Release (his APK rule)

- **Step 0 — measure, build nothing else.** A throwaway APK (Stash's build + FlatRaster's
  camera) with a self-test page that prints and saves:
  (a) processor, Android version, every H.264/H.265 encoder and its profiles;
  (b) WebCodecs `VideoEncoder` H.264 1080×1920 @ 24: supported? frames per second encoded;
  (c) a three.js 1080×1920 frame with a photo in a moving window: frames per second;
  (d) one of his slides rebuilt in manim-web (`sr-likes`, The Social Reckoning) next to its
  Manim still — he judges the text sharpness by eye;
  (e) depth of one photo with onnxruntime-web: seconds.
  **Decides:** route A or B (§3); manim-web or our own kit (§0.2); whether 2.5D is
  practical in v1. He sees the numbers before step 1.
- **Step 1 — skeleton.** Films / Write screens, sections, word budget, Polish letters, the
  prompts pack (§6) as files, export of the text files to the desktop folder (§6/§16).
  PC tests for the budget and the split. No camera yet.
- **Step 2 — record.** Camera takes (vertical), the prompter that scrolls while he speaks
  (desktop booth: moves only when he is ≥ 12 dB above the room, keeps moving 0.8 s after),
  the voice chain at 48 kHz, keep every take.
- **Step 3 — picture and MP4.** Slide templates (title, bullets, number card, code columns),
  photo moves with the constants of §4, face follow, captions (§7), music, H.264 export.
  **v1 test (§0.18):** a 1-minute film on the phone, offline, under 15 minutes.
- **Step 4 — AI.** Gemini with his key, the five prompts, "changed or cut" shown first; YouTube digest.
- **Step 5 — 2.5D and blur** as the optional download; the caption check against Gemini's timestamps.

Each step: what ran on the phone and what did not, said in the first line of its report.

## 9. Not in v1

16:9; YouTube upload inside the app; a free timeline; looks/grain; on-device speech
recognition (Whisper); Blender flights (`fly/` reads the desktop's `final.timeline.json`,
not the phone's — later, if the export carries one); slide templates beyond the four of step 3.

## 10. Questions for Jacek before step 0 — answered 2026-12-06 ("yes yes, prompts pack both")

Done the same day: private repo `jacekkotowski/apk-quickfilm` (first commit
9af4b34: README + `prompts/`); key `apk-signing-keys/apk-quickfilm/`
(`quickfilm.keystore`, alias `quickfilm`, RSA 2048, 10000 days; commit 5b5bbc2);
prompts pack in `ai-film-lab-v2/prompts/` and copied identical to the app
(`diff -r`: no difference). NOT done: the Actions secrets `KEYSTORE_B64` and
`KS_PASS` on the app repo (the session's permission check refused it; he sets
them). The prompts have not been sent to either API yet.

The questions as asked:

1. **The repository:** a new private repo in his account, like his other APKs —
   name `apk-quickfilm`, package `pl.quickfilm`? (Creating it needs his yes.)
2. **Signing key:** a new folder `apk-quickfilm/` in his private `apk-signing-keys`, as for the others?
3. **The prompts pack:** kept in the app's repo, or in this repo (so desktop Claude sessions
   use the same files)?
