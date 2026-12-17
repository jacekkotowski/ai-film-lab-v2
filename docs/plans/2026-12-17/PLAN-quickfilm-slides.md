# QuickFilm slides: plan (2026-12-17)

What exists (read in apk-quickfilm at c13a748): six slide kinds (title, points,
number, code, chart, diagram), drawn in the WebView as one 1080x1920 PNG per step
(`js/core/slides.js`), each step fading in (`Slides.java`), its time shared by
letters (`Captions.java`). manim-web draws first, Canvas 2D when it fails. On the
Write page each section has a "Slide:" dropdown and its fields inline. Not tested
on his phone.

His answers (2026-12-17): Canvas 2D only; the slide chosen automatically; steps
timed by Whisper; code in two columns with a pan.

## 1. Lighter Write page (0.28)

- One row per section: Record · Camera · a small slide preview. No inline fields.
- Tap the preview: a separate page `slide.html?id=<film>&key=<section>` (as
  `record.html`) with the kind, its fields and every step's picture.
- The kind is picked from HIS WRITTEN TEXT by plain rules in JS. No Whisper and no
  Gemini for this: the text exists before he records.
  - a line "A -> B" -> diagram
  - lines that look like code (`=`, `(`, `<-`, `|>`, `{`, indented) -> code
  - lines "label: number" -> chart
  - a short section with one number (`95%`, `1 in 700`) -> number
  - two or more lines -> points, one point per line
  - the first section, one short line -> title
  - otherwise -> no slide (the text card)
- The slide shows his words as written. Nothing is shortened; a long point gets
  a smaller font. If he wants fewer words on the slide, he types them on the slide
  page.
- Canvas 2D only: manim-web removed (3.4 MB, and its rows in THIRD_PARTY.md). The
  pictures should stay the same, because the layout code is shared already.
  To check: one PNG per kind before and after, pixel difference.

## 2. Whisper: step timing + captions from his speech (0.29)

One model does both: each step starts on its word, and captions show what he
said (his decision of 2026-12-08, saved for later).

- Step 0, measured on his phone before anything is built: Whisper tiny and base
  (int8 ONNX) on the onnxruntime-web 1.31.1 already in the APK (wasm, 1 thread,
  as depth). Measure seconds per minute of speech, and the word times against
  the desktop's Whisper on the same take. Download sizes are reasoned, not
  measured: tiny ~40 MB, base ~75 MB; downloaded once by Java, as the depth model.
- Word times: transformers.js (one vendored JS file; a new dependency, his word
  of 2026-12-08) runs Whisper on onnxruntime-web and gives word timestamps.
  Writing the decoding ourselves is the other option: more code, no dependency.
  Decided by step 0.
- Each step's first words (from his text) are found in Whisper's words. Not
  found -> letters, as now, and the made film says which step.
- Runs once per take, after recording (like depth: once per photo).

## 3. Code in two columns, panned (0.30)

- Board 2160x1920: A on the left, B on the right, each column the frame's shape.
- The desktop's `columns` move (moves.py): hold 0.375 of the shot on each column,
  4 % tighter than a whole column, pan 2.0 s centred on the cross word.
- The cross word = the first word of B's part of his text, its time from Whisper.
- A and B = his text split at the empty line (or the slide page's two fields).

## 4. Photos: face and detail focus (0.31)

- Faces: `android.media.FaceDetector`, built into Android since API 1 and not
  deprecated (API reference read 2026-12-17). No library. It returns the midpoint
  between the eyes and the eye distance; it needs an RGB_565 bitmap of even width.
  Focus = the largest face's eye midpoint (the desktop: the face box's upper third,
  about the same point).
- No face: the desktop's "detail energy" (`ingest.find_focus`: Laplacian, blur,
  top 12 %, centroid pulled 20 % toward the middle), about 15 lines of Java.
- `Moves.java` takes the focus instead of the middle.
- Tall photos: `rise` is already on the phone, BOTTOM to TOP over the whole
  height, as on the desktop (moves.py:243). Unchanged.
- No object recognition. The desktop never had it either (faces, then detail).

## Not used, and why

- OpenCV (Android SDK, or OpenCV.js ~8-10 MB), MediaPipe, ML Kit: each adds
  megabytes or needs Gradle/Play services; the built-in detector and 15 lines
  cover what the desktop did. Sizes reasoned, not measured.
- D3: binds data to SVG; our charts are bars, Canvas draws them. Vue: a UI
  framework, it draws nothing; the app is plain JS.
- Python: does not run on the phone. Drawing in JS (WebView), pictures and sound
  in Java.

## Every step

A test named as a sentence first, `bash tests/run.sh` green, push to main, CI
green, release, then his phone test. Nothing called working before the CI run of
that exact commit is green.
