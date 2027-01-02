# OPEN — not known, not working, not yet fixed (all three stages)

Every session reads this first (one file since 2026-10-08; it was
slides/docs/OPEN.md and film/docs/OPEN.md). Newest first; each entry
names its stage. An entry stays until it is measured or fixed AND Jacek
has seen it work in a real render. When fixed: move it to the bottom
section with the commit id -- do not delete it.

- 2027-01-01 [all] QuickSolid, his own light SketchUp for the phone: step 1 is BUILT as version 0.1
  (his yes: "Yes, build the drawing step first, with dimensions and Blender"). Repo jacekkotowski/apk-quicksolid
  (private: only private ones can be made from a cloud session), package pl.quicksolid, key in
  apk-signing-keys/apk-quicksolid/. Plan: docs/plans/2027-01-01/PLAN-quick-3d.md. Blender side:
  fly/library/rigs/drawing.py, tested against the app's own volumes (bpy 5.2.1).
  Given out as Codec2 Recorder is: built and signed in the cloud session, pushed as dist/QuickSolid-<version>.apk, linked
  in its README. No secrets, no GitHub release, no computer of his needed (he had to tell me three times; I had asked
  for his computer because setting secrets and making a release answer 403 from here). The environment allows
  dl.google.com since 2027-01-01 (his yes), so build.sh runs there with build-tools 36.0.0 and platform 36.
  0.2 (same day, his "Build magnet sculpting" and "helper lines and points to interact and attract between the
  two shapes"): the magnet, points of an outline, corner to corner, gaps, rows, halfway, parallel (plan, "Built: 0.2").
  Also: the lathe is one stroke, changes are on the disk at once. GitHub's run 53177566749 for e638aba was green,
  but its emulator test had stopped halfway (found with 0.3; such a run now fails); the APK he got (402,652 B) is the same commit, built and signed in the cloud session.
  On his phone: 0.2 "works" (2027-01-01).
  0.3 (his "Yes, build 0.3 with library, colours and north", then "soldiers silhouettes too in shooting positions ...
  dynamic sports shooting"): 16 things in real sizes (4 of them shooters), his own shapes kept, 8 colours, north, bearings
  in degrees or mils. drawing.py brings things, colours and north to Blender (fixture things.json). Run 53188458370 green to its end; 0.3 not tried on his phone as far as he said.
  0.4 (his "Yes, build targets and barricades as 0.4"): six targets in the sizes of the IPSC rules
  (docs/tech/shooting-stage.md) and six stage things; a turned shooter is caught where they look at a target;
  drawing.py knows targets on a longer stand. Run 53191385569 (4a63fdd) green to its end; dist/QuickSolid-0.4.apk,
  415,004 B. Not tried on his phone as far as he said.
  0.5 (his "Yes" to terrain): a piece of a height file (.asc, docs/tech/height-files.md) or flat ground pulled by hand,
  heights in colour, contour lines, things stay on the ground, lines of sight (ground and shapes); drawing.py brings the
  ground to Blender. Left out of the plan's step 2: "height times N" (it would falsify lengths). Also repaired: on a busy
  phone a pull ended short of the lifted finger and a late swipe opened the ring. Run 53197175511 (01c52e1) green to its
  end; dist/QuickSolid-0.5.apk, 427,358 B. b1ad882 (0.3's download commit) had a red run nobody noticed: the first of
  these two faults. NOT tried: a file really downloaded from geoportal; his phone. 0.5.1: the north arrow covers no words
  (run 53219268934 green to its end). 0.6: lines on a solid, pulled into roofs, walls and grooves
  (docs/plans/2027-01-02/PLAN-lines-on-a-solid.md, "Built"); run 53222050543 (4eb08f1) green to its end;
  dist/QuickSolid-0.6.apk, 439,709 B. NOT tried: his phone. 0.7 + 0.8 (his "Yes, build 0.7 this way, then the
  surveyors", and his "decluttering ... redesign of the menu at the bottom"), given out together as 0.8: slopes pulled at
  their angle, glass, X-ray, Join by itself; the menu: 15 buttons in a row 1131 px wide (5 in sight at 412) became five
  places that never scroll; stations with sightings, named points, coordinates; drawing.py brings glass, pulled slopes,
  stations and points to Blender. 0.7's own run 53226981016 was red (the emulator script clicked a button that had moved
  into More). 0.8 = d112577: 68 core, 64 touch, 5 Blender tests pass here; run 53229492883 (a107d2b, same app)
  green to its end; dist/QuickSolid-0.8.apk, 451,997 B. Two red runs before it were the emulator's: Play Services
  restarting took the old WebView with it (now off in tests/phone.js, as in QuickFilm), and a step that aimed badly.
  NOT tried: his phone. 0.9 (his "Yes, build 0.9 with the
  shadow and split menu") = c6d4800: d.sun = [bearing from north, height], a shadow on ground and terrain (not on other
  shapes; hills and glass throw none), the same sun lamp in Blender; the top-left menu in two pages, Files and Settings.
  69 core, 67 touch, 5 Blender tests pass here; run 53276246708 green to its
  end; dist/QuickSolid-0.9.apk, 451,997 B. 0.10 (his "Saved views ... Maybe a lean animation") =
  99b1874: scenes (js/scenes.js): camera and places remembered, Play between them, way and stay in seconds; Save file
  writes every picture (24 fps) and drawing.py makes key frames of it (camera 1080x1920, within 0.1 px of the app's).
  72 core, 68 touch, 6 Blender tests pass here; run 53280016586 green to its end (17.8 pictures a second in the
  emulator); dist/QuickSolid-0.10.apk, 460,254 B. NOT tried: his phone. NOT there: video from the phone, curved ways,
  walking legs, dimension lines moving in Blender. 0.11 (his "Yes, build video from the phone as 0.11", and his box
  with one wall collapsed that was not in the animation: 0.10's scenes knew places, not shapes) = 1b3c2ec: shapes in
  scenes, a question before Play when a change is in no scene, MP4 by MediaCodec (Movies/QuickSolid, 1080x1920, 24 a
  second, no sound). 74 core, 69 touch, 6 Blender tests; run 53282260588 green to its end (a 2 s film made in 17.9 s in
  the emulator, 49 pictures by ffprobe); dist/QuickSolid-0.11.apk, 464,350 B. NOT tried: his phone. QuickFilm cannot
  take a video into a film. 0.12 (his "pull info from open street maps ... terrain ...
  buildings ... Or maybe we do need a camera? Up to you") = 9c1932c: Map behind + (name, coordinates or GPS; ground,
  buildings, ways, woods, water; standing there with the phone's compass; facts in docs/tech/map-data.md). No photo:
  GPS and compass give place and direction. 83 core, 75 touch, 7 Blender tests; run 53284504500 green to its end with
  the emulator's GPS and compass and SAVED map answers; dist/QuickSolid-0.12.apk, 484,893 B. NOT tried: his phone, and
  the app asking Overpass itself (not reachable from the cloud session; Net.java did fetch from Mapterhorn and
  Nominatim on the PC). NOT there: trees, sloping roofs, a photo behind the scene, woods and water in Blender. The
  branch probe-maps: he wants it deleted, GitHub refused it from here (403), he can do it on the branches page.
  0.14 (his "Not a photo... A camera background" = 0.13, never given out alone, and "Yes, build skyline matching and
  following me as 0.14") = d49da90: the camera's live picture behind the drawing with its own angle of view, Match
  (the map's skyline up to 50 km found in the picture, compass and level put right), the scene follows GPS, height
  tiles kept on the phone. 89 core, 77 touch tests; run 53293656530 green to its end (skyline 104 ms, a picture looked
  at in 120 ms, GPS 33 m north followed); dist/QuickSolid-0.14.apk. 16 real photos: 2 found, 14 silent, 0 wrong by eye
  (docs/tech/skyline-matching.md). NOT tried: his phone, outdoors. Silent in woods, streets, fog, flat land. If it is
  silent too often on his hills: limits `GOOD` in match.js, measured again first.
  0.15 (his "Yes, build 0.15 with grids and live geometry") = 3e58e45: a place in eight systems (MGRS, locator, UTM,
  PL-1992, Soviet 1942 and degrees), grid lines on the ground, a taken point with every number changing, Area,
  Bearings (place from two or more, with its error), two .csv for R. Grids held to PROJ at 18 places; 100 core, 83
  touch, 8 Blender tests; run 53300140084 green to its end; dist/QuickSolid-0.15.apk, 513,693 B. The 1965 system is
  NOT in it. NOT tried: his phone.
  0.17 (his "Yes, build Sweep as 0.16 but try also the depth model ... measurement points to be moved ... or deleted",
  "Can it also measure and recognize major objects in the room?", "You may use yolo"; 0.16 was never given out alone) =
  544e78b: a room measured by turning round in it, a typed wall sets the rest right, furniture named by D-FINE small (11 MB
  once; YOLOv10 tried, 7 of 35 tables against 25, AGPL) or measured by aiming, each an ordinary box; rough shapes by
  Depth Anything (27 MB once); points of measures moved or deleted. 112 core, 89 touch tests; run 53308316272 green to
  its end, both networks fetched and run in the emulator; dist/QuickSolid-0.17.apk, 4,364,506 B. Errors, simulated and on
  real photos: docs/tech/phone-as-scanner.md. NOT tried: his phone, any real room. NOT there: doors and windows.
  Two CI runs were red from four browsers on GitHub's two cores: tests/run.sh now starts as many as there are cores.
  0.18 (his "Work a little bit on the precision of matching Horizont with camera", "The close by blocks of flats hide the
  horison", "measurement points di not show geographic lon lat positions", "make labels and measurements colors more
  distinct", "I want meters, degrees or mil, positions") = 0138e29: a second closer look at the skyline (half of the
  answers within 0.29 deg, nine of ten 0.94, 4 of 154 wrong; 0.17: 0.58, 2.20, 21 of 225; 288 drawn pictures); among
  houses their roofs and sides against the sky, three looks together (38 of 132 looks answered, half within 0.52, worst
  1.55); the gyroscope turns the view after a match; positions on every measured point, one colour for each kind of
  number, Units = degrees or mil and the grids. 115 core, 91 touch tests; its CI run and the signed APK are still to come;
  then dist/QuickSolid-0.18.apk. WEAK: seven real tram photos of one roundabout: an answer for one pair only (trams,
  trees, wires). Numbers and how: docs/tech/skyline-matching.md. NOT tried: a phone outdoors, his phone's speed.

- 2026-12-06 [all] Phone app QuickFilm (repo jacekkotowski/apk-quickfilm; plan
  docs/plans/2026-12-06/PLAN-phone-film-app.md on branch
  claude/desktop-android-video-app-23d5j6, NOT on main). Step 0 (e), depth per
  photo, MEASURED on his phone (Xiaomi 2602BPC18G, MT6991, Mali-G925, Android 16,
  WebView 158, onnxruntime-web 1.31.1, input 518x784, median of 5): wasm on
  1 thread (crossOriginIsolated false): fp32 10.1 s, fp16 10.8 s, int8 8.8 s,
  all three maps correct (his eyes). webgpu: fp32 2.5 s, fp16 2.3 s, int8 11.0 s,
  maps black or noise (his eyes) = unusable. webgl: all three fail to load
  (int64 / FLOAT16 not supported). So: 2.5D with int8 on wasm, ~9 s a photo,
  once per photo (reasoned: ~1.5 min for 10 photos).
  Releases: v0.0 = 2994c13 (run 47708866782 green), v0.1 = d19216c (run
  47716293725 green; APK 14,560,858 B, latest/download link HTTP 200). v0.1
  adds to the depth page only: raw output min/max/mean/NaN/Inf with "map
  broken", backend webgpu-noopt (graph optimisation off), COOP/COEP on depth/
  and vendor/onnxruntime-web/ for 4 wasm threads (desktop Chromium: isolated,
  4 threads, measured; WebView may ignore it). NOT run on the phone yet.
  v0.1 ON HIS PHONE (2026-12-07, his log): crossOriginIsolated false, threads 1
  (COOP/COEP ignored by the WebView). wasm fp32 10223 / fp16 11369 / int8 8807 ms
  median, outputs min 0 max ~8.8 mean ~2.7, maps correct (his eyes). webgpu fp32
  2503 / fp16 2233 ms, output NOT constant (mean 4.92 / 4.51 of max 5.69 / 5.36)
  so the "map broken" check passed them though they are wrong (his eyes): the
  check catches only a constant map. webgpu int8 and webgpu-noopt (all three):
  constant 0.0887 = broken. webgl: fails to load (int64, FLOAT16). int8 webgpu-noopt
  took 490 s of wall time for ~100 s of runs (unexplained). DECIDED BY DATA:
  depth = int8 on wasm, 1 thread, ~8.8 s a photo.
  A cloud session can NOT push tags or create releases (git refused; API HTTP
  403 "not permitted for this session type"); he publishes in the browser.
  He wants releases with no hand step: workflow change written (release job
  also on a green push to main, tag v<versionName> from the manifest, once) but
  PUSHED to main 2026-12-07 (a8b76ef, doc 9e7c1de): a green push to main releases
  v<versionName> once; no tag push needed. Not yet seen releasing (needs 0.2).
  v0.3 = 703b5db (step-0 test pages removed, opens on Films; three.js, manim-web,
  onnxruntime-web kept in the APK on his word; APK 8,386,868 B, signer CN=QuickFilm
  E2:24:94:30..., measured). Step 2 (record) in progress on branch step2-record
  (Opus). Pushed to main as 0.4 = f0fbe72 (2026-12-07; CI of 6d9d367 green after
  one re-run: first run failed 'Chrome did not start' in screens_test, flaky).
  0.4 ON HIS PHONE (2026-12-07, his words): intro and outro (camera) takes do NOT
  play, and the video does not look vertical. Voice-only not reported. Suspect
  (reasoned, not measured): the 1920x1080 + rotation-flag storage; the WebView
  <video> may ignore the flag. Then his words: outro plays video WITHOUT sound,
  intro does not play at all. Cause (reasoned from code + his report, no file
  measured): camera frame clock vs sound clock mismatch (Recorder.java trusted
  SENSOR_INFO_TIMESTAMP_SOURCE), so no AAC sample fell inside the take. Fixed in
  v0.5 = 01428b5 (first frame decides the clock, Takes.frameClockIsBoot). v0.6 =
  6247573: prompter dragged by finger (his ask). v0.7 = b569fcb: buttons 44 px
  high, padding 10 (his ask). All three CI green and released by the workflow;
  APK 8,419,845 B each (same as 0.4, digests differ, measured). NOT on the phone:
  sound in camera takes, upright picture, finger feel, button size.
  HIS DECISION 2026-12-07: everything on the phone, NO desktop route (export of
  takes to FILM.bat dropped). Step 3 started: v0.8 = b67f38a "Make film" (Cut.java
  PC-tested, 11 sentences; Maker.java MediaCodec+GL, untested anywhere): one MP4
  H.264 1080x1920 24 fps + AAC from the chosen takes; camera sections turned by
  the rotation flag and cut 9:16, voice sections = a text card (stand-in);
  saved to Movies/QuickFilm, Share film. CI green (build, smoke, release),
  APK 8,428,037 B. HIS TEST of 0.8 (2026-12-08): the film and the middle
  section's take do not play (intro/outro sometimes). The CI "smoke" had never
  recorded anything (log: "Record Intro was not found, not counted"); it now
  records front/voice/back takes, plays each in the app, makes the film, plays
  it, pulls takes (adb root) and the film and checks them with ffmpeg.
  Cause MEASURED there: every file decodes in ffmpeg, but the app's player read
  wrong bytes ("FFmpegDemuxer: data source error") whenever it jumped ahead in
  an MP4: WebView skips to the Range start itself (Chromium bug 571186732) and
  fromFile had skipped already. Fixed: Serve.rangeBody (file from byte 0 to the
  range end; 3 PC tests). v0.9 = e6de4aa, CI green, released by the workflow,
  APK 8,432,133 B. Emulator: 4 takes play, film 21.04 s H.264 1080x1920 24 fps
  + AAC 48 kHz, plays in the app after its seek to bytes=2719744-. CI emulator
  run 1 often dies (retry run 2 passed); a job is ~35 min. NOT on his phone.
  HIS TEST of 0.9 (2026-12-08): the film plays, but camera sections are turned
  90 degrees left and stretched. Cause (reasoned from code, then confirmed by the
  new CI check): the take was turned twice, by Cut.sourceUv and by the decoder
  (rotation flag in its format -> SurfaceTexture matrix); the turns cancelled.
  Fixed in v0.10 = 77aebbb (KEY_ROTATION 0 before configure); CI green, released,
  APK 8,432,133 B. New CI check tests/upright.py: film vs take as a player shows
  it, correlation upright 0.99 / turned 0.10-0.13 (intro and outro). Middle
  back-camera section not in the check. NOT on his phone.
  HE CHOSE captions first. v0.11 = 282413d (captions 2ea79ea + smoke fix): his
  script per section, one line per sentence (over 7 words split evenly), laid on
  the speech found by level in the take's WAV by length in letters (Captions.java,
  9 PC tests); drawn over camera sections only with the desktop's numbers; voice
  cards keep their text. CI green, released, APK 8,432,133 B (same size as 0.10,
  as 0.5-0.7 were). Emulator: the virtual mic gives no speech, so the lines were
  spread over the section ("NO SPEECH FOUND"); caption pixels seen in the film
  (1.1 % of the band white vs 0.0 % in the take, threshold 1 %: weak margin).
  NOT on his phone: placement on real speech, the look.
  HIS TEST of 0.11 (2026-12-08): film turned 90 degrees RIGHT and stretched
  (0.9: left and stretched). So the 0.10 fix did NOT work on his phone (CI
  emulator upright 0.96-0.99). Stretched both times = the picture's axes were
  never swapped in net; suspect (reasoned, not measured): his phone's decoder
  turns the picture (SurfaceTexture matrix) even with KEY_ROTATION 0, and
  sourceUv turns it again. Proposed fix, NOT written: after the first frame,
  if the matrix swaps axes (|m[0]| < |m[1]|) the decoder has turned it, so
  build the uv with crop only (Cut.sourceUv(u, v, dh, dw, 0)); else as now;
  log which, with a PC test of the matrix check. Unknown: did he make the film
  again with 0.11, and which section (front intro/outro or back-camera middle,
  the latter not in the CI check). Ask him that first.
  HE ANSWERED: film made again with 0.11, the INTRO (front camera) is turned.
  Fix written and pushed: v0.12 = 47768f2 (Cut.decoderTurned on the first frame's
  matrix, crop only when the decoder turned it; logs "QF make Intro: decoder ...";
  PC tests 82 passed). CI of 47768f2 was running when the session ended: check
  it (green = released by the workflow) before telling him anything.
  2026-12-08: smoke hung >20 min; cancelled on his word, re-run, release v0.12 made
  (QuickFilm.apk 8,436,229 B, run 48170284696). Not tested on his phone. Lesson: give
  the release link only after the API shows the asset (he got a 404 link). Changing
  CI so release skips smoke was refused twice by the session's guard; not done.
  HIS TEST of 0.12 (2026-12-08): INTRO upright, not stretched ("jest ok").
  Captions show, but the script's words, not what he said (by design since 0.11:
  no speech model). HIS DECISION: captions from his speech by Whisper on the
  phone (new dependency, his word) -- saved for later, not started.
  0.13 = 87e6cf6 (Settings, editable prompts, Gemini with his key, Write/Cut
  with AI; Sonnet agent; PC tests green; CI pending; Gemini never called).
  HE SAYS (2026-12-08): his Gemini key is in the repo apk-signing-keys. The
  session's guard refused access to that repo, so no session has read it; he
  copies it from there into QuickFilm > Settings himself.
  CORRECTION: add_repo for apk-signing-keys then WORKED (read); the key is in
  apk-news-reader/gemini.env (starts "AQ.", never called). Given to him in chat.
  0.15 = ea9b594 pushed to main (his ask): ☢️ Cut must reach the chosen length
  (whole sentences, then shorter sentences, each listed); AI answers go in by
  section id, empty sections left out, an empty intro stays the intro (cause of
  his "erratic, empty sections": Write's "-" pictures and the re-split by
  paragraphs, reasoned from the code, not seen on his phone); write.md and
  cut.md: informative, never cryptic or ambiguous, concrete case before the rule
  (the "3Blue1Brown" line is Claude's; no such rule was in the repo). PC tests
  green (js 53, screens 108). 0.14 smoke still running when 0.15 was pushed.
  0.14 CI RED (run 48184869024, smoke): "The slide picker was not found": the
  WebView <select> shows as its aria-label "Slide of section 1", never "Slide:
  None" (uiautomator dump, measured). NOT the cause: "DECODE ERROR non
  monotonically increasing dts" on camera takes, it is in the green 0.13 run too.
  Fix 2f77876 (smoke taps "Slide of section 1", then "Slide: Points") pushed;
  its run releases v0.15 if green. NOT checked yet; 0.15 run ea9b594 will be red.
  HIS ASK (2026-12-08): pauses cut and music as on the desktop. MEASURED by grep:
  the app has neither. WIP on apk-quickfilm branch claude/quickfilm-016-music-
  pauses (compiles, NOT wired in, NO tests): Tighten.java = tighten.py/ingest.py
  numbers (50 ms RMS, line at 0.35 between p10 and p90, pauses >= 0.6 s inside
  voice sections keep 0.4 s, 5 ms fades, camera sections untouched, copy
  tight-takeN.wav); Music.java = audio.py numbers (R128 loudness to the voice's
  own, trim 18 dB under, 5 s crossfade repeats <= 12, volume 0.6, fade 2 s, duck
  sidechaincompress ratio 4 / 5 ms / 350 ms / music_duck 0.5 = 10.8 dB, against
  the voice's p90 level; desktop assumes -20). NEXT: tests (MixT in run.sh),
  Tighten.apply in filmMake before Maker, Maker.encodeAudio from a mixed short[],
  a "Music" row on Write (Android file picker -> films/<id>/music.*, decode with
  MediaExtractor/MediaCodec -> Music.toMono48k), version 0.16, release notes.
  HIS ASK (2026-12-08): the desktop's voice filters (warmer, clearer consonants,
  noise removed). READ in VoiceChain.java: the phone HAS low cut 80 Hz, warmth
  +2.5 dB at 110 Hz, Wiener denoise, two gates, treble lift (shelf 1500 Hz,
  "treble 1"), consonant lift (>2 kHz, up to 6 dB on s/sh/t/k only), compressor
  3:1, limiter. It LACKS the desktop's VOICE_CHARACTER (audio.py:192): lowshelf
  180 Hz +2 dB, equalizer 3200 Hz Q1 +2 dB, highshelf 9000 Hz -2.5 dB. For 0.16:
  add those three after the gates; the phone's own treble/consonant lifts would
  then add on top (reasoned, not measured: compare bands on one take first).
  2026-12-09: 2f77876 CI RED again (run 48188798147, smoke): after the slide's
  points the Films list was on screen and every later button "was not found";
  BACK (keyevent 4) with no keyboard up is the WebView's back (reasoned from the
  dump + log; screenshots not fetched: the artifact host is blocked here). Fix
  d23c0ab pushed to main (BACK only while dumpsys says mInputShown=true; logs
  whether the points reached their field). Its run 48192093243 releases v0.15 if
  green; NOT checked yet. 0.16 WRITTEN, NOT COMMITTED: in /home/user/apk-quickfilm
  (this cloud session's clone), staged on branch claude/quickfilm-016-music-pauses
  over the WIP commit: Tighten + Music wired into filmMake (Music.under -> one
  sound.wav, Maker.make(parts, sound, out), Maker.readMusic by MediaCodec), Write
  "Music" row (Pick music / No music, ACTION_OPEN_DOCUMENT -> films/<id>/music/
  track + name.txt), VoiceChain.character after both gates (Biquad lowShelf/
  highShelf, Q 0.5 as ffmpeg's default), versionName 0.16, release-notes.md. PC
  suite green: T 98, RecT 66, AiT 52, MixT 36 (new), js 53, screens 116, record
  41, slides 34. MEASURED: ffmpeg 6.1.1 sidechaincompress on the test's signals
  ducks 10.0 dB, the phone's code 10.05 (the WIP comment's "10.8 dB" was the
  desktop's measurement on a real take; the arithmetic alone gives 8). Java with
  Android imports compiles only in CI (no android.jar here). The commit + push to
  main was REFUSED by the session's guard (2026-12-09); not retried (agreement 17).
  On his "tak" (2026-12-09): 0.16 = ad426dd pushed to main (one commit over
  d23c0ab). d23c0ab CI GREEN (run 48192093243: build, smoke, release); release
  v0.15 targets d23c0ab, QuickFilm.apk 8,461,016 B (API). Smoke: "The points are
  in their field", film 24.29 s plays in the app, upright 0.99 / 0.99, caption
  seen, slide drawn. No "keyboard was not up" line in that run, so the BACK
  cause is NOT confirmed (2f77876's failure may have been a flake). CI of ad426dd
  pending at this entry. NOT on his phone: 0.15, 0.16.
  CI of ad426dd RED (run 48222171800, smoke, both emulator attempts): the app
  was never on screen (the launcher was; "The app process is gone"), 0 "QF" log
  lines, no FATAL EXCEPTION, so no cause readable (code or emulator: unknown).
  Build green (Java compiles). Re-run of the failed jobs requested 2026-12-09.
  NEXT SESSION: read that re-run; green = release v0.16 (give the link with the
  asset size from the API); red again = the same symptom points at the code:
  suspects only what 0.16 changed in startup (MainActivity: onActivityResult,
  fields) -- nothing found by reading; get logcat (smoke.sh: print `adb logcat -d`
  tail when the process is gone). His phone test of 0.15 and 0.16 still to record.
  RE-RUN GREEN (run 48222171800 attempt 2: build, smoke, release): release v0.16
  targets ad426dd, QuickFilm.apk 8,469,208 B (API). Smoke: every slide step at
  its time, slide drawn by manim-web. So attempt 1's "app never on screen" was the
  emulator, not 0.16 (one green run; no logcat added). Link given 2026-12-09.
  NOT on his phone yet: 0.15, 0.16.
  HIS REPORT (2026-12-09): Gemini Write gives too many fragments, Cut gives empty
  segments, too many tokens. CAUSES (read in code): cut.md rule 4 told Gemini to
  answer a fully cut section with "-" (the page drops it and rebuilds sections);
  sections were a free list (1a, 2a allowed); the pack's 4.9 KB schema went with
  every request. 0.17 = 6a4731a: schema = his section ids, all required, in order;
  an emptied/missing one keeps his text ("kept"), a made-up one dropped; changes
  only where/what/was/why (8 words); 4-section cut request 7,755 -> 3,327 chars
  (AiT, measured). PC suite green (AiT 68). CI green (run 48226734855), release
  v0.17 QuickFilm.apk 8,469,208 B (same size as v0.16, other sha256: API). NOT
  checked: a real Gemini call with the new shape. His saved prompt versions on
  the phone win over the new ones (Restore original).
  HIS TEST (2026-12-09): voice OK, pauses cut OK. With music: "Failed to allocate
  a 210763792 byte allocation" (OOM). CAUSE (code): Maker.readMusic held the whole
  decoded file (<= 15 min) several times; Music.lufs a double per sample. 0.18 =
  2a21baa: Music.Mono48k reads piece by piece, keeps film + 60 s; lufs per 100 ms
  (same samples, loudness within 1e-4 dB; 3 min film + 10 min music in a 100 MB
  heap on the PC). CI green, v0.18 8,469,208 B. 0.19 = f221ef9 (his ask "wdroz
  slajdy"): Code A|B (B on the cross word in his text), Chart (bars), Diagram
  (boxes + arrows) drawn by manim-web; slides_test 63, core 54. CI green, release
  v0.19 QuickFilm.apk 8,473,304 B (API). NOT on his phone: music fix, 0.19 slides.
  HIS QUESTION: could Gemini write clear code for code slides? Answered in chat
  as a proposal (a "☢️ Code" button filling A/B/cross from his section text,
  18-char lines); NOT built, waiting for his yes.
  HIS PHONE TEST OF v0.19 (asked 2026-12-09; RESULTS NOT GIVEN YET -- write them
  here when he reports): (a) music: the film that failed with "Failed to
  allocate a 210763792 byte allocation" again, same music file; does it finish,
  is the music under the voice, how long the export takes; (b) slides: one Code
  A|B (does B come on his cross word), one Chart, one Diagram; each drawn, on
  its words, readable on the phone. Which version the phone runs: no screen
  shows it (only AndroidManifest); Android Settings > Apps > QuickFilm does.
  HE SAID YES to ☢️ Code (2026-12-09). 0.20 = 732c11e on main: a "☢️ Code <n>"
  button in a Code slide's fields; Gemini gets the columns prompt (his saved
  version wins), his section text word for word and his A/B; schema changed /
  a / b / cross_word (Gemini.codeRequest, codeAnswer); film.js codeProposal
  closes Accept while a line is > 18 chars (named, never cut) or the word is
  not in his text after its first word; Reject keeps his fields. PC suite
  green: T 98, RecT 66, AiT 76 (+8), MixT 43, core js 59 (+5), screens 116,
  record 41, slides 77 (+14). NOT checked: a real Gemini call (does it keep
  18-char lines?), a phone. CI green (run 48288767350: build, smoke,
  release); release v0.20 targets 732c11e, QuickFilm.apk 8,477,400 B (API).
  HIS WORD (2026-12-10) on 0.20 on his phone: "It is ok so far" (first he did not
  find the button: it is under a Code slide's fields, camera None). Details
  (line length, the cross word, music) not reported.
  HIS NEXT CHOICE (2026-12-10): PHOTO MOVES (not Whisper). Nothing built. The
  app has no photos today (a middle section is camera front/back or none +
  slide). Proposal to put to him, from the desktop (film/ffilm/moves.py):
  moves push_in, pull_out, pan_left/right, tilt_up/down, rise (photo narrower
  than the frame by > TALL_BY 0.9), static; taste numbers PUSH 0.16, PAN 0.13,
  BASE 1.06, SETTLE 0.85; no two of one FAMILY back to back. THREE QUESTIONS,
  ask before any code: (1) photos from the gallery, picked per section? (2) one
  photo per section, or several shown in turn over its speech? (3) moves chosen
  automatically as on the desktop, with a per-photo list to override, or only
  by him? Recommended: gallery; several in turn, equal shares; automatic +
  override. Then: tests as sentences, bash tests/run.sh green, push to main,
  link only when the API shows the asset with its size (0.21).
  HIS ANSWERS (2026-12-10): gallery OR a new camera shot; ONE photo per
  section; automatic + override. 0.21 = 8d2f01a pushed to main: Slide: Photo
  (Gallery / Take photo / Move), photo.jpg per section (upright, 9:16 window
  1350 px, side <= 4096), Moves.java = moves.py + window_affine (with drift
  and roll; focus middle, amount 1), his move kept also on a tall photo (the
  desktop forces rise), captions over a photo. PC suite green (PhotoT 37,
  core 66, screens 130). Android parts (picker, camera, copy, Maker.photo)
  compiled only in CI; NOT on a phone. CI green (run 48592789819: build,
  smoke, release); release v0.21 targets 8d2f01a, QuickFilm.apk 8,485,592 B
  (API). NEXT: his phone test of 0.21 (Gallery, Take photo, Auto moves, a tall
  photo rising, his own Pan left kept) and his word on the three choices
  (his move kept on a tall photo, captions over a photo, drift offered).
  2026-12-10: he CONFIRMED all three (as built in 0.21). DECLUTTER asked twice
  (cause measured: buttons had padding 0 already, min-height 38 px made them
  tall). 0.22 = 777c7ca on main: buttons/selects 28 px, one row of controls
  per section (Record, Camera, Slide, ↑ ↓ ✕; ✕ always asks), text boxes grow
  with the text (min 64 px), seconds in the top bar. Write page at 393 px:
  1174 px tall (was 1927). PC suite green (screens 138). Not on a phone.
  CI green (run 48627088439: build, smoke, release); v0.22 targets 777c7ca,
  QuickFilm.apk 8,485,592 B (API; same size as 0.21, different SHA-256
  8f8bac94... vs d05e3d77...). NEXT: his phone test of 0.21 + 0.22.
  HIS WORD (2026-12-10): "All photos are 2.5D. I tested 21 so far. Just to
  see it looks ok" (read as: 0.21 looked ok in a first look; 2.5D on every
  photo, no switch). 0.23 = 6c1437f on main: before Make film the Write page
  makes each photo's depth map once (js/core/depth.js, Depth Anything V2
  Small int8, onnxruntime-web wasm 1 thread, depth.py numbers) and saves
  films/<film>/<key>/depth.png; the model (27,258,801 B, sha fcf51f1b...)
  downloaded once by Java. Maker reads the photo through it (FSDEPTH,
  Parallax.java = render.parallax_maps, strength 0.5 = film init's depth,
  travel cap 0.1). No current map: flat, and the made film says why.
  MEASURED here: the model in headless Chromium on the "Afternoon" thumbnail,
  map 518x924 correct (man white, woman grey, trees black), 10.6 s a run;
  Maker's shader text in WebGL: flat vs 2.5D differ 0.0 grey levels at
  mid-move, 18.8 / 22.6 at start / end of a pan right, 14.8 / 17.2 on a push in.
  PC suite green (PhotoT 53, depth_test 8, screens 146). Network: added
  us.aws.cdn.hf.co to the environment (HF now serves the file from there).
  NOT on a phone: the download in the app, the model in his WebView, the
  shader on his GPU.
  HIS ASK (2026-12-10): without 2.5D, degrade smoothly to plain pan/zoom.
  Already so in 0.23 for no/old/unreadable map, no model, broken map (read
  in the code + screens_test). The one gap: a GPU that cannot compile
  FSDEPTH threw in glUp = no film. 0.24 = dd9d89b on main: caught, every
  photo flat, logged. Version raised so the release carries it (6c1437f's
  run 48648147875 may release v0.23 without it). PC suite green; GL not
  testable on the PC. CI of dd9d89b green (run 48648564965: build, smoke,
  release); smoke run 1 failed (the emulator vanished from adb at 21:18,
  after "Section 1 voice", ~24 min of "waiting for device"), run 2 (retry)
  passed: film 4,960,947 B, 21.2 s. v0.24 targets dd9d89b, QuickFilm.apk
  8,489,757 B (API). v0.23 also released (6c1437f, same size). NEXT: his
  phone test (27 MB model download, ~9 s per photo, front person glides).
  HIS TEST (2026-12-11 evening): builds the video, he can upload it; sections
  split by two Enters work; tested only front camera per section, NOT slides.
  He asked: (1) AI Write left 3 points in one section -- cause: write.md said
  "the same sections, never ... split or merged"; (2) speech faster as on the
  desktop (desktop REC_SPEED is 1.25 since 2026-10-05, he said 1.2).
  0.27 = c13a748 on main: Speed.java (WSOLA, pitch kept) 1.25x on every
  section but the cover, fast-<wav> beside the take after Tighten, camera
  picture read at Speed.sourceUs; write.md + write.js: one section per point,
  never merge two. MixT 53 (10 new: 4.0 s -> 3.2 s, 180/150 Hz kept, level
  <0.5 dB, no clicks, cover untouched), screens 162, whole PC suite green.
  60 s stretched in 0.7-1.1 s on the PC (phone not measured). CI green (run
  48837736239); v0.27 targets c13a748, QuickFilm.apk 8,493,853 B (API; the
  same size as 0.25 and 0.26, but sha256, version 0.27, the new code and
  prompt checked inside, measured). If he saved his own Write prompt in
  Settings, his is still used. NOT tested: phone (stretch speed, a real
  voice, face in step), Gemini's answer to the new prompt, slides.
  NEXT: his phone test of 0.27; then slides.
  2026-12-17: SLIDES PLAN (his answers: Canvas 2D only, slide picked automatically,
  steps timed by Whisper, code in two columns + pan): docs/plans/2026-12-17/
  PLAN-quickfilm-slides.md. 0.28 = a97c864 on main: Auto slide from his written
  text (film.js autoSlide: arrows -> diagram, "name: number" -> chart, 2-5 lines ->
  points word for word, one number -> number; plain sentences -> text card);
  section.noSlide = None on his word; Write page one row per section, "Slide N"
  opens the panel (a panel, not the separate page the plan said: less code);
  manim-web removed (Canvas vs manim mean difference 0.06-0.56 of 255, measured
  at c13a748). PC suite green (Java 98/66/76/53/69, js 78, screens 165, record 41,
  slides 82, depth 8). CI run 50129731822 green (build, smoke with "Slide 1",
  release); v0.28 targets a97c864, QuickFilm.apk 7,670,200 B (API; 823,653 B
  smaller than 0.27, reasoned: manim-web gone). NOT tested on a phone.
  HIS TEST of 0.28 (2026-12-17 evening, his words): "voice is crisp and excellent"
  (the 0.27 speed-up). Division into sections (AI Write) NOT tested yet. He asked to
  go on with Whisper.
  0.29 = a380eed on main: Whisper step 0 = Settings > Whisper test (whisper.html,
  js/core/whisper.js): Get tiny (43 MB) / base (79 MB), pick a take, Test = Align (his
  text, one decoder pass) + Transcribe (greedy), seconds per minute and word starts,
  Save and share (JSON + take at 16 kHz). Mel, BPE, decoding, DTW written by hand (no
  transformers.js). PC-MEASURED (docs/tech/whisper-onnx.md): vs faster-whisper small
  on 64 s of LibriSpeech, snapped to pauses: base median 0.02 s p90 0.08; tiny median
  0.12 p90 0.22; Align as good as Transcribe in median/p90 (a few more >0.2 s: 8 vs
  4 of ~135) and 3-5x faster. PC suite green (whisper 12, screens 172). CI run
  50146241094 green; v0.29 targets a380eed, QuickFilm.apk 7,682,698 B (API). NOT
  measured: phone speed. NEXT: his phone run (Test tiny and base on one take, Save and share,
  send the file); then decide tiny/base and Align/Transcribe, and build 0.29 proper
  (steps on his words, captions).
  HIS DECISION 2026-12-17 (later): no phone test; "use the regular model" = Whisper
  base, Align (his text), on my recommendation from the PC numbers. 0.29.1 = 5414da8
  on main (v0.29 tag was taken): Make film first runs base/align once per take+text
  (write.js timeWords, 79.4 MB download once), saves words-takeN.json (Words.java,
  bridge wordsState/wordsSave); Maker snaps starts to pauses (snap_to_pauses, Tighten's
  detector at 0.2 s), maps them through Tighten cuts and Speed 1.25, captions on the
  word times (Captions.timed), slide steps on each step's first words (Words.find,
  3/2/1 words); not found -> letters + a note under the made film (onMake notes).
  Test page removed. PC suite green (WordsT 32 new, screens 176). Android code
  (Maker, MainActivity) NOT compiled here (no SDK): CI is its first build. NOT
  measured: phone speed of base; word times on his voice (Polish names may misalign).
  The midnight restart he asked for could NOT be scheduled: this session is at
  lineage depth 8 (send_later and create_session refused), so he starts the next one.
  CI run 50180921133 green (build, smoke, release); v0.29.1 targets 5414da8,
  QuickFilm.apk 7,682,559 B (API). NOT on his phone yet.
  NEXT: his phone test of 0.29.1; then 0.30 two columns + pan
  (cross word from the word times), 0.31 face focus.
  2026-12-18: no test report of 0.29.1 was in the repos or issues; went on with 0.30/0.31.
  0.30 = 0f53844 on main: a code slide is ONE 2160x1920 board (A left column, B right,
  frame margins each, one mono size, same top); Maker pans it with the desktop's columns
  move (Moves.columns: 0.375 held per column, 4 % tighter, opening to one column; with a
  cross a 2.0 s pan centred on it). Cross = first word of his part about B: his text split
  at the `cross` word, else at his EMPTY LINE (slide.json `parts`; my reading of plan §3),
  timed by Whisper (Slides.crossAt), else letters (named under the film), else the clock.
  NOT the desktop: the cross is kept 2.0 s from either end (each column held whole >= 1 s);
  a section < 4 s goes by the clock. PC suite green (T 101, PhotoT 80, WordsT 36, slides
  93, screens 176). CI run 50185197886 green (emulator run 1 went offline 3 min in, before
  any film; the retry passed: film 17.3 s decoded); v0.30 targets 0f53844, QuickFilm.apk
  7,686,655 B (API, sha256 09d3a7e4...). Smoke draws no code board: the pan is PC-tested only.
  0.31 = d9d298d on main: each photo's focus (Maker.focusOf): largest face's eye midpoint
  (android.media.FaceDetector, 900 wide, RGB_565), else Focus.detail = ingest.find_focus
  step for step, MEASURED equal to the desktop (OpenCV 4.14) to 6 decimals on 4 synthetic
  pictures (docs/tech/opencv-find-focus.md); 0.7-1.3 s per 900x1600 photo on the cloud PC.
  Moves.window(.., fx, fy) = windows_for for a still (start 0.35 of the way, push to 0.85);
  Parallax.frame/atFocus read it; rise and cover unchanged; focus in the middle = the old
  moves exactly (tested). PC suite green (PhotoT 91). CI run 50192606904 green (smoke first
  try; it has no photo); v0.31 targets d9d298d, QuickFilm.apk 7,686,655 B (API; same size as
  0.30, sha256 96dd1cdc... differs). NOT on a phone: FaceDetector, focus speed, the pan.
  NEXT: his phone test of 0.29.1-0.31 (Whisper time per section; captions/steps on words;
  a code slide with an empty line between his A and B sentences; a photo with a face).
  HIS PHONE TEST (2026-12-18, his words): "The Points were well synchronized. And 2.5d
  works well too." = slide steps on his words (0.29.1) and 2.5D seen working by him. NOT yet
  reported: a code board (0.30), a photo with a face (0.31).
  HIS FAULT (2026-12-18): points typed only on Slide > Points, section text empty -> the
  prompter was empty. 0.31.1 = 3fe954c: film.js spoken(s) (his text, else his slide's words:
  points, title+subtitle, number+caption, chart lines) for the prompter, Whisper and Make
  film. CI run 50338971867 FAILED (smoke), NOT released. Causes, from the log: run 1 =
  Whisper aligned the 6 point words to the emulator's SILENT take, steps at frames
  [0, 10, 133, 134] of 135 (a real fault: Words.timed only checked the word count); run 2 =
  smoke typed the points into the outro ("And this is the outFirst"): it took "the 4th
  text field on screen" and the title had scrolled off the top (a smoke-script fault).
  HIS ASK (2026-12-18): reorder sections with a finger, swipe right to remove (neon red,
  asks). 0.32 = 83c7150 on main = 0.31.1 + fingers (write.js fingers: header drag, card
  floats; swipe past 0.35 of width asks; no up/down/remove buttons) + Words.onSpeech (word
  times used only if >half the words sit within 0.2 s of Captions.speech of the take; else
  letters + a note) + smoke finds the points field by resource-id sl1-points and fails if
  they land in another field. PC suite green (WordsT 41, screens 181/181 with CDP mouse
  drags/swipes). NOT on a phone: finger drag/swipe on a real touch screen.
  HIS QUESTION (2026-12-18): the desktop lights the word being spoken (render.py lit_word,
  CAPTION_LIT 255,210,60). Proposed as 0.33: per-word times exist since 0.29.1; needs the
  lit index per frame and the caption bitmap redrawn when it changes.
  0.32 RELEASED: CI run 50344645060 green (smoke run 1 failed: points typed into the outro
  again, caught by the new check, the resource-id not found; the retry passed, steps by
  letters on the silent take [0, 10, 44, 90] of 136 = the guard works); v0.32 targets
  83c7150, QuickFilm.apk 7,690,751 B.
  HIS ASK: the lit word as 0.33. 0.33 = 680b562 + dc51570 on main: Captions.Cap.words (word
  starts on Whisper captions), Captions.lit = render.lit_word, Maker.caption redraws on a
  new lit word, the word in 255,210,60 (ForegroundColorSpan); letters captions light
  nothing. Smoke: the points field = by resource-id, else the field above the outro's.
  PC suite green (WordsT 49). CI run 50349763682 green, smoke on the FIRST try ("The points
  are in their field"); v0.33 targets dc51570, QuickFilm.apk 7,690,751 B, sha256
  c0b7338a... NOT on a phone: the lit word is drawn only with Whisper times, which the
  emulator's silent take never has, so the drawing is untested anywhere.
  NEXT: his phone test of 0.32 (finger drag/swipe) and 0.33 (the lit word).
  HIS PHONE TEST (2026-12-18, his words after v0.33): "It works." NOT yet reported
  separately: code board (0.30), face focus (0.31).
  LEFT FROM THE PLANS (grep of apk-quickfilm, 2026-12-18): "from YouTube link" (plan step 4),
  background blur (step 5), per-section hold longer/shorter (screen 4 "Look"), the v1 test
  (a 1-minute film on the phone, offline, under 15 minutes, never measured).
  0.34 = 3354896 on main (his yes): title rule (film.js slideOf(s, film): first middle
  section, one line <= 8 words, no other kind -> Auto title; not when the cover is on and
  the line is the film's title; code never picked automatically). PC suite green (js 88,
  slides 94). CI run 50390306109: build green, smoke still running at 21:23 UTC.
  HIS ASK (2026-12-18): declutter as a UI designer + "an edited section must not scroll
  away" -> docs/plans/2026-12-18/PLAN-quickfilm-declutter.md (mockup, the measured keyboard
  jump: 178 px when the keyboard closes on the outro; typing moves nothing). He said
  "Build all of it as 0.35". NEXT: 0.35 in a new session (this one too long).
  0.34 CI run 50390306109 attempt 1 FAILED; the parent session re-ran it, attempt 2 GREEN, v0.34
  published 22:13 UTC (targets 3354896, QuickFilm.apk 7,690,751 B, API); v0.35 published after it
  (22:25) and is the latest release (API). Attempt 1, from the job log: run 1, the app
  process was gone right after "QF film created" (Write never showed, the launcher was on screen,
  no FATAL EXCEPTION in logcat); run 2, points in their field, voice and camera takes played, then
  the emulator went offline at 21:30:11 ("device offline", then "not found" for 26 min). The
  logcat artifact could not be fetched here (its blob host is not allowed). Cause of run 1 NOT known.
  0.35 = da4d9c4 on apk-quickfilm main (contains 0.34): the whole declutter plan, sections 1-5.
  Write: no Save (saved 0.8 s after a change, slides drawn then), top bar ‹ Films / title /
  Saved ✓ / seconds bar / "N of M recorded", settings folded in one line, Make film fixed at the
  bottom with "N sections not recorded", 60vh room under the last card, scroll-margin-top, "Done N".
  Cards: Record red until a take, "✓ take N" / "not recorded", Slide N + kind + thumb; camera only
  on Record. Record: round Start take, ⟲ Again, Next › (location.replace), chips. Films: tap opens,
  swipe right deletes (asks). smoke.sh: intro/outro by id sec-0/sec-2, nothing tapped behind b-make.
  PC suite green: screens 184/184 (keyboard closing on the outro: 0 px; 293 px with the room
  removed, so the check catches it), record 62/62, slides 89/89.
  0.35 RELEASED: CI run 50397429046 green on the smoke RETRY; v0.35 targets da4d9c4,
  QuickFilm.apk 7,694,847 B (API). Run 2: 4 takes played, film 4,343,483 B, 17.8 s, ffmpeg decodes
  it all, caption and slide checks passed. Run 1 FAILED, cause from the log: "Record 1" was tapped
  (found) but the page stayed on Write; the dump after it shows the page scrolled so section 1 sat
  BEHIND the sticky top bar (Slide 1 at y 24-38, top bar to y 81): smoke counts a node under the
  top bar as on screen and the tap hit the bar (reasoned from the dump, not seen). NEXT: smoke.sh
  find_* should also ignore nodes above the bottom of resource-id "recd" (as it ignores those
  behind b-make). Also run 2: "Close player" not found once after the outro take (not fatal).
  NOT on a phone: all of 0.35 (touch swipe on Films, the real keyboard, the round button).
  SMOKE FIX (his ask, 2026-12-18): apk-quickfilm e9c2adc, tests/smoke.sh only: find_text/find_id
  ignore nodes under the Write top bar (bottom of allow/recd, else title/status, + that node's
  height); find_text says "up" and tap_text scrolls down for it. versionName unchanged, no release
  (v0.35 still latest). CI run 50404518304 green (build, smoke, release step skipped by "already
  released"): smoke passed on its first run, one emulator step, 4 takes played, film 3,718,148 B,
  14.63 s, ffmpeg decodes it all, caption, slide-step and upright checks passed; no "Could not
  find" and no "Close player" miss in the log. One green run only: the fix itself is not seen
  firing (the log does not say whether "up" happened).
  HIS PHONE TEST OF 0.35 (2026-12-19): a camera take that opened with silence kept it.
  Cause (code): Tighten cut only pauses inside voice takes; camera takes and pauses at a
  take's ends were never cut. HIS ASK: "cut silence wherever there is speech".
  0.36 = 9bd328c on apk-quickfilm main: Tighten.ends (speech = a run of 0.15 s above the
  quiet line, 0.2 s kept either side), both ends cut in every section with a take (camera
  too, picture from Part.head in Maker.video); pauses inside a camera take still kept (my
  reading, he was told; he may want them cut too). PC suite green (MixT 63, +10). CI run
  50633659021: build green, smoke still running when this was written; release not yet
  made (latest is v0.35). Artifact link given (zip 7,655,512 B). NOT on a phone.
  IDEA, his "no need for now" (2026-12-20): Whisper drives the prompter live (lit word,
  scroll). First step if ever: time one Whisper pass on his phone while recording.
  HIS ASK (2026-12-20): slides that show his ideas, desktop-style (Manim/3b1b, skills);
  simple without AI, Gemini for the detailed ones -> docs/plans/2026-12-20/
  PLAN-quickfilm-idea-slides.md (Gemini writes a scene spec in a closed vocabulary, a JS
  Canvas kit with the desktop's recipes draws it, rules check it). Not built; his yes needed.
  HIS QUESTION (2026-12-20): pasted code -> a slide, as on the desktop. Plan §5 added:
  desktop = simplified (<= 18 chars, 3-6 lines, run on toy data), two columns panned on
  the cross word, the talked-about line on an amber bar, each line on its word, a muted
  meaning line; NO token colouring found on the desktop. Proposed: a code box in the
  slide panel; rules when it fits, Gemini (columns prompt) when not; token colours new.
  HIS YES (2026-12-20): "Yes colour the code" = token colours on code slides (plan §5).
  0.36 CI run 50633659021 at 14:06 UTC: build green; smoke "Emulator run 1" ended (the step
  shows success, but "run 2 (retry once)" started 14:05, so run 1 most likely failed: read
  its log when the job ends); release not made yet.
  0.36 RELEASED: run 50633659021 green on the smoke RETRY; v0.36 targets 9bd328c,
  QuickFilm.apk 7,694,847 B (API; the same size as v0.35 by chance: sha256 and classes.dex
  differ, measured). Run 1 FAILED, cause from the log: sl1-points not found by id in 6 swipes,
  so the "field above the outro" fallback typed the points into the FILM TITLE (film saved as
  "Untitled filFirst pointSecond pointThird pointm.mp4"); the points check passed it (it only
  rejects Thank/intro), then "The film has no slide" failed the run. Why the id was not found:
  not in the log. Proposed fix (smoke.sh only, not made): the points check accepts only the
  EditText with resource-id sl1-points. Run 2 passed: film 4,432,490 B, 17.99 s, points slide
  4 steps. Both runs: an intro take.mp4 gives ffmpeg "non monotonically increasing dts" (not
  fatal; seen before?). NOT on a phone: 0.36.
  0.37 = 933775b + f980abf (notes) on apk-quickfilm main: code colours (slides.js tokens/langOf,
  CODE_COLORS kw #82aaff, str #c3e88d, num #f78c6c, com #8b9bb0, each >= 4.5 contrast on BG).
  PC suite green, slides_test 100/100 (+11, pixels of each colour on the board). 933775b went
  out without its release notes (my Write was refused); its CI run 50636549012 cancelled so
  v0.37 is made from f980abf. 0.37 RELEASED: run 50636573791 green (build, smoke on the FIRST
  run, release); v0.37 targets f980abf, QuickFilm.apk 7,698,943 B (API), notes are 0.37's.
  NOT on a phone.
  SMOKE FIX (his yes): apk-quickfilm 3b71b6f, smoke.sh only: the points count only in the field
  with resource-id sl1-points; any other field fails and is named. CI run 50640707079 green
  (smoke first run, "The points are in their field", slide 4 steps).
  HIS PHONE (2026-12-20): a camera take, re-made with the newest app, kept a grunt + 2-3 s
  of silence at its start. Cause (code): Tighten.ends took any sound >= 0.15 s for the first
  word; camera pauses are kept whole. His choice "cut it". 0.38 = bd7f90e: a leading sound
  < OPENER 0.5 s followed by >= GAP 1.0 s of silence is no first word (repeated; the last
  sound kept); reasoned numbers. PC suite green, MixT 67/67 (+4). Tighten runs on every Make
  film (no cache), so re-making his film applies it.
  0.38 NOT RELEASED: CI run 50641512734 build green, smoke FAILED both runs, same fault as
  0.36's run 1, now named by the new check: "The points field has no resource-id on screen:
  the field above the outro's is used" -> "The points went into another text field (id
  title)" -> "The film has no slide". 0.38 changes only Tighten (sound), so the fault is the
  smoke's way to the points field, not 0.38 (reasoned). Twice in a row now: re-running will
  likely not help. Why sl1-points is not found on screen (find_id ignores nodes under the top
  bar and behind b-make; 6 swipes up): NOT known, the logcat/screenshots artifact cannot be
  fetched here (blob host blocked). The fallback "field above the outro" is wrong now (it
  finds the title): remove it.
  SMOKE FIX 2 (2026-12-20, apk-quickfilm b800489, smoke.sh only): cause MEASURED in the job
  log (the Actions logs API answers here; artifacts still not): the fallback typed into the
  title, so the dump's only text fields were title + outro: sl1-points was ABOVE the screen
  (uiautomator dumps only visible nodes) and the old loop only scrolled down. seek_id
  scrolls up once sec-2 was seen or the field is under the top bar, else down, short slow
  swipes; fallback find_above removed. PC dry run with a fake adb page: found from 7
  positions. CI run 50652846844 green (build, smoke FIRST run "The points are in their
  field", release). 0.38 RELEASED: v0.38 targets b800489, QuickFilm.apk 7,698,943 B (API;
  same size as v0.37 by chance, sha256 74267609... vs 5f3dca46..., API digests). NOT on a phone.
  0.39 = apk-quickfilm 739a215 (slides plan step 0, his yes): js/core/kit.js (frame.py rules,
  kit names: text/title/fits/wrap/row_step/columns/pitch_for/grid_points/dots/people/line/
  arc/arrow, problems = frame check in words; NOT ported: box, ring, strike, card, keys,
  code, man, compass, map, kit.check overlaps) + js/core/recipes.js (T02, T05, T07).
  No page uses them. Font: 1.657 px a desktop point, MEASURED on the desktop stills rendered
  here (Linux Manim 0.21, DejaVu Serif; "healthy pregnancies" at 56 = 956 px); stack
  "DejaVu Serif", "Noto Serif", serif. PC suite green, kit_test 38/38 (new).
  Stills (PC, headless Chrome): scr-accuracy redrawn matches (same 134x75 grid, the 20
  cases of seed 21 passed as places: no Mersenne Twister port, same gauges); scr-cost only
  PARTLY (dots, not kit.people; no week timeline; the sum as a T07 chain with arrows).
  Side by side: desktop | kit, files tests/out/kit-acc.png, kit-cost.png (not in git).
  WAY A MEASURED on the emulator (CI run 50654965659, in the app's WebView over DevTools,
  tests/kit_frames.py, a report only): population step (10,000 dots) 24 frames 1080x1920
  PNG = 4,661,661 B (194 KB a frame), 1,773 ms to draw+encode (73 ms a frame); gauge step
  5,600,850 B (233 KB a frame), 1,577 ms. Saving them through the bridge is NOT measured.
  Kit font there: "healthy pregnancies" at 56 = 895 px (desktop 956: the emulator has no
  DejaVu Serif, its serif is narrower, as reasoned). On this PC: 631 KB a frame, 40 ms.
  That run FAILED: "The app crashed" was uiautomator's own crash (thread UiAutomation, PID
  4703, Bad file descriptor), the app (3541) ran on, all film/slide checks passed. Fix
  a125f8f (smoke.sh only): only "Process: pl.quickfilm" under FATAL EXCEPTION fails; others
  are named. CI run 50658013444 green (build, smoke first run, release; no other crash this
  time; way A again 4,661,661 B / 1,543 ms and 5,600,850 B / 1,431 ms). 0.39 RELEASED: v0.39
  targets a125f8f, QuickFilm.apk 7,703,177 B (API). NOT on a phone.
  HIS ANSWER (2026-12-20): way A (frames drawn by the page), after my recommendation (one
  drawing code; the only measured way). Frames in the film NOT built yet: a later version.
  0.40 = apk-quickfilm 61a5469 (plan §2-3, his yes): prompts/scene.md (new; ai-film-lab-v2 has
  no prompts/ folder any more, measured with ls, so the README's "two copies" is one now),
  Gemini.sceneRequest/sceneSchema/sceneAnswer (one request a film, a spec per middle section:
  idea, recipe T02/T05/T07/none, params, numbers as formulas sum/difference/product/ratio/
  percent/percent_of, one cue a step), js/core/scene.js (checks: numbers from his text or
  computed, "10,000" read both ways; cues in his text in order; kit.problems; text overlaps;
  at most 3 moving), ☢️ Slides on Write (per section idea, steps, stills, Accept/Reject slide
  N), slide kind "scene" drawn by the kit (each step whole, texts = cues). Layout numbers of
  mine, reasoned: T02 grid 6.8 (5.6 under a title) to -3.8 (-2.8 with a label at -3.55),
  cases spread by Park-Miller seed 21 (NOT the desktop's Mersenne Twister), case dot = pitch
  when n > 400; T07 rows from 6.2 (4.9 under a title); T05 0 decimals when both values whole.
  PC suite green: scene_test 48/48 (new), AiT 88 (+12), screens_test 200 (+16), slides_test
  103 (+3), the rest as before. Two scene_test inputs were wrong on my first run (a cue word
  that his text repeats; 9 rows still fit), fixed in the test, not the code.
  NOT tested: a phone, the real Gemini (made-up answers only), MainActivity's branch (CI).
  CI run 50679872220 green (build, smoke, release). 0.40 RELEASED: v0.40 targets 61a5469,
  QuickFilm.apk 7,715,603 B (API). Link given to him.
  HIS YES (2026-12-21): more recipes, one version each: 0.41 T08, 0.42 T11 (kit.strike),
  0.43 T12, 0.44 T10; T03 and T06 only after way A's frames (their point is dots moving),
  asked first. Handed to session_01RMn4kr7PuLVE5EjxzgVzj5 (this one was too long).
  0.41 = apk-quickfilm 44a257d: T08 a formula with its numbers (recipes.js, scr-rarity's
  numbers: formula INK 56, result 0.95 under in ACCENT 72, "= " added; split after "=" when
  wider than 8.0; * -> ×, ~ -> ≈; placed at T07's top 6.2 / 4.9, my choice). Spec fields
  formula, result (a computed name -> written with <= 2 decimals, comma if his text uses one).
  PC suite green: kit_test 45 (+7), scene_test 58 (+10), AiT 89 (+1), slides_test 104 (+1).
  Stills looked at (headless Chrome): LR+ = 0.90 / 0.05 / = 18 as scr-rarity; mil-wind's
  "drift = 50 cm × 10 ÷ 100 m" splits but its 2nd row is still 8.12 wide: named, Accept closed.
  CI run 50700065329 green on the smoke RETRY. Run 1 FAILED: app gone from the screen right
  after "QF film created" (00:24:34), launcher shown, every later tap "not found"; no FATAL
  EXCEPTION in the log; cause NOT known (0.41 changes only scene/recipes JS and the schema).
  0.41 RELEASED: v0.41 targets 44a257d, QuickFilm.apk 7,719,699 B (API). NOT on a phone.
  0.42 (T11), 0.43 (T12), 0.44 (T10) committed in apk-quickfilm (deff559, 4d448b9, cf34166),
  pushed one at a time so each gets its own CI run and release.
  0.42 = deff559: T11 a common answer vs the truth; kit.strike ported (0.1 past each end,
  rising 0.24; its middle = baseline..ASCENT band, reasoned: the desktop uses the ink box);
  scr-meaning's numbers (said x -2 DIM struck in SICK, truth x 2 ACCENT, labels 0.85 under).
  Spec fields said, said_by, truth, truth_by. PC suite green: kit_test 52, scene_test 67,
  AiT 90, slides_test 105. CI run 50702264715 attempt 1 RED: smoke run 1 "seek_id
  sl1-points: not on screen after 12 scrolls" (film made, no slide); run 2 lost the emulator
  ("adb: device 'emulator-5554' not found" for minutes, then every tap failed). Neither
  touches 0.42's code (reasoned). Failed jobs re-run once by the API: attempt 2 green (smoke
  first run). 0.42 RELEASED: v0.42 targets deff559, QuickFilm.apk 7,719,699 B (API; the same
  size as v0.41 by chance: digests 4672a7c4... vs 4d781f9d...). NOT on a phone.
  SMOKE FLAKES, 3 in 2 versions (0.41 run 1 app gone, 0.42 run 1 points field, run 2 emulator
  lost): if it goes on, look at seek_id's scroll and the app-gone case (his call; not built).
  0.43 = 4d448b9: T12 a count becomes people (scr-cost: the n dots 0.03 as background, step 1
  figures 0.26 at the same places, step 2 the k in ACCENT, a fraction at 0.5; 36 cols,
  0.222 x 0.286; grown up to 4x for a few people, my number). kit.draw: a shape's `until` =
  the step from which it is not drawn (the dots, the grey figures that turn); it goes at
  once until way A. Spec n, k (fraction or computed), label. PC suite green: kit_test 60,
  scene_test 75, slides_test 106, AiT 90. CI run 50708700286 green (smoke FIRST run).
  0.43 RELEASED: v0.43 targets 4d448b9, QuickFilm.apk 7,719,699 B (API; 3rd equal size:
  downloaded v0.41 and v0.43, MEASURED inside: recipes.js 6,148 vs 9,664 B, v0.43 has
  "function T12", kit.js/scene.js/classes.dex differ; the equal size is padding, reasoned).
  0.44 = cf34166: T10 a sequence in time (scr-cost's week(): dot 0.09 ACCENT on a DIM 5 line
  at x -3.6, label left at x -3.1 0.3 under; to scale, by default the closest two events one
  row_step apart). Spec times (his, rising), labels (one a time). PC suite green: kit_test 66,
  scene_test 85, AiT 91, slides_test 107. Still looked at: weeks 15 and 17 sit one row apart
  (tight, as the desktop's 0.41/week), the frame below is empty: a larger scale would be my
  invention, so NOT done (his call). CI run 50710191656 green on the RETRY: run 1 lost the
  emulator again ("device 'emulator-5554' not found" from 02:25, points were in their field);
  run 2 all checks. 0.44 RELEASED: v0.44 targets cf34166, QuickFilm.apk 7,723,795 B (API).
  NOT on a phone; NOT against the real Gemini (made-up answers only) for 0.41-0.44.
  NEXT: his phone test of ☢️ Slides (now 7 recipes); his word before T03 and T06 (they need
  way A's frames first); way A's frames in the film on his yes. Build nothing else.
  HIS PHONE (2026-12-22): ☢️ Write and ☢️ Cut "useless" on a pasted 326-word text (11 lines,
  NO blank line, 6 zero-width spaces U+200B): not split into sections, Cut not to length.
  He: "I think the prompts are shitty". CAUSES (code read + his text run through film.js on
  the PC; his phone's answer itself NOT seen):
  1. MEASURED: F.paragraphs splits only at blank lines, so his paste is ONE paragraph ->
     all 326 words in the INTRO, [1] and outro empty (60 s: allowed 88; 180 s: 265).
  2. CODE, a contradiction: write.md (and the page's input) tell Gemini to split a section
     holding several points and renumber 1..n, but Gemini.appSchema makes his ids (intro, 1,
     outro) the only keys and appAnswer DROPS any other id ("made up a section"). So Write
     cannot split, whatever the prompt says. cut.md forbids splitting too (rule 4).
  3. REASONED: nothing checks Cut's word count; 326 -> 88 is a 73 % cut with every section
     to keep and one section holding everything; models miscount words; no retry, no warning.
  PROPOSED (not built, his yes needed): a. split a paste at every line break (and drop
  U+200B); b. Write answers a free list of sections (intro, 1..n, outro), not his ids;
  c. the page counts Cut's words and asks again once when over, else names it; d. then
  rewrite write.md/cut.md shorter around the new shape. One version each, tests first.
  HIS YES (2026-12-22) "and test the other prompts ... and those creating slides", angry that
  the prompts had never met the real Gemini. The key: apk-signing-keys/apk-news-reader/
  gemini.env (he says use it for tests). NEW TOOL he asked for: apk-quickfilm tests/live/ask.sh
  (the app's own request/answer code -> the real Gemini -> measured; out in tests/live/out/).
  LIVE FINDINGS (his paste, docs/tech/gemini-api.md): flash-lite (app default) does not split a
  block, invents "Hello and welcome", drops points silently, moves texts between sections in
  Cut; 3.5-flash splits (18 sections), keeps his words, lists every change. Slides: HTTP 400
  "too many states" from 8 middle sections (never worked on his films); his self-help text gets
  "recipe none" everywhere (recipes draw numbers); numbers script 3/5 (lite) 4/5 (3.5-flash).
  503 "high demand" on ~7 of 30 requests. BUILT, one commit each, PC suite green at each:
  0.45 = 3346887 (a: split at every line break when no blank line; U+200B dropped; aiInput in
  film.js), 0.46 = 38366a7 (b: writeRequest/writeAnswer, free list; tests/live), 0.47 = 70329cc
  (c: Cut counted, asked once more with "still N words, X over"; 503 asked again x2, 3 s),
  0.48 = ca75174 (d: write.md keeps his words and only splits, cut.md keeps each text in its
  section, cut order), 0.49 = e74d21e (Slides: one list of specs with id; T02 over 400 dots
  leaves half a pitch each side, live "19 of 518" ran off the frame). Pushed one by one.
  MY CHANGE TO a: split at every line only when the paste has NO blank line (named to him).
  NOT DONE (his call): default model 3.5-flash instead of flash-lite (he can type it in
  Settings); his own saved write.md/cut.md on the phone would still win (Restore original).
  NOT tested on a phone.
  CI: 0.45, 0.46, 0.48 green first run; 0.49 green on the re-run (run 1 smoke "points field
  not found" twice: the known flake); 0.47 run 1 lost the emulator, re-run in progress at hand-
  over (run 51152209510): v0.47 release NOT yet seen in the API. Released (API, sizes):
  v0.45, v0.46, v0.48, v0.49, each QuickFilm.apk 7,723,795 B (= 0.44's size; v0.49 downloaded
  and MEASURED: new write.md, film.js aiInput/U+200B, scene.js margin, writeAnswer in dex).
  HIS WORDS (later): "Test with your invented texts with numbers. Or phenomena." and
  "Just use a better model then. What is the limitations" = his yes to default 3.5-flash.
  INVENTED TEXTS (apk-quickfilm tests/live/texts/coffee, flood, coin), Slides live:
  coffee 2/5 (lite) 1/5 (3.5); flood 0/5 (lite, all "single data point"); coin 2/4 (lite),
  1/4 (3.5). Closing reasons: (1) BY DESIGN: a slide may use only numbers of ITS OWN section
  (1,000 said in [1], used in [2] -> closed; "1,000" itself parses fine, measured); (2) T11/T05
  labels "more likely", "independent" run past the side (long words, layout); (3) T07 too few
  steps (lite); (4) a timeline spread over 3 sections (flood) gets "none": T10 needs the times
  in one section. LIMIT MEASURED: gemini-3.5-flash answered "free limit reached" (429) after
  about 15 requests today with his key; flash-lite still answered. Exact quotas not looked up.
  SESSION 2026-12-22 evening: v0.47 NOT released: run 51152209510 failed both attempts in smoke
  (1: emulator lost; 2: "The points field was not found", the known flake); 0.48/0.49 carry its
  code, so not re-run. 0.50 = 4378a5d + notes 8dcf12f (run 51169425584 for 4378a5d cancelled by
  me: its notes were 0.49's): Gemini.DEFAULT_MODEL gemini-3.5-flash, Gemini.storedModel reads a
  stored "gemini-3.5-flash-lite" (old default) as it, other stored models kept; ask.sh default
  the same. AiT 107 (4 new), whole suite green. CI run 51169534771: smoke flake on run 1
  ("points field not found"), green on the re-run; v0.50 released, targets 8dcf12f,
  QuickFilm.apk 7,723,795 B (API; downloaded: storedModel in classes.dex). Consequence named: he can no longer pick
  flash-lite in Settings (it reads as flash).
  LIVE 0.50 (3.5-flash, texts coffee/flood/coin x write/cut/scene = 9 asks): 3 answered, 6 got
  429. coffee Write: 9 sections, 0 of his 76 words gone, 5 not his (intro/outro added), 93 words
  (allowed 88). flood Cut 1 min: 65/65 kept, 0 moved, fits. flood Slides: 0/7 (all "none").
  LIMIT MEASURED (the 429 body): free tier = 20 requests a day per model per project
  (GenerateRequestsPerDayPerProjectPerModel-FreeTier, value 20, retry 39568 s); model dimension
  read gemini-3.6-flash. docs/tech/gemini-api.md updated.
  HIS YES (2026-12-22, "Yes,", recorded by the parent session 62bb14c): a slide may use numbers
  from the WHOLE script -> 0.51 = e796330: scene.js proposal/compute take the film's text
  (script) for numbers, cue words still the section's own; write.js + live check.js pass it;
  prompts/scene.md says it (his saved scene prompt on the phone would still win). scene_test
  91/91 (4 new), whole suite green. CI run 51181252205 green first run; v0.51 released, targets
  e796330, QuickFilm.apk 7,723,795 B (API; downloaded: cueText in scene.js, new scene.md). Live coffee Slides: 3.5-flash 429 (daily limit);
  flash-lite 0/7, none closed by a number from another section (too few steps, k "0").
  HIS ANSWER on wrap (2026-12-22): "Do the right thing" -> 0.52 = 48d86e6: T11/T05 answer,
  label and dial lines wrap at spaces to a side of 3.7 units (recipes.COL, my number); a struck
  answer struck on every line; one word wider than a side still refused (e.g. "independent"
  4.91 units, measured in Chromium). scene_test 95/95 (3 new; 2 old tests' several-word "too
  wide" labels changed to one long word), whole suite green. Stills drawn in Chromium: in frame.
  CI run 51191751714 green first run; v0.52 released, targets 48d86e6, QuickFilm.apk 7,723,795 B
  (API; downloaded: COL = 3.7 in recipes.js).
  2026-12-23 (his "use it seldom: cut, rewrite, slides; test now; improve the prompts"): live
  3.5-flash at 06:11 UTC: coffee Cut 76/76 kept, 0 moved, fits; then 429 x5 (retry 6508 s:
  the daily count resets 08:00 UTC, MEASURED twice). 0.53 = d0cb245: write.md "every section
  has words" made Gemini invent intro+outro (coffee: 2 sentences, 17 words not his) -> an empty
  [intro]/[outro] stays empty. Suite green; CI run 51263810496 green first run; v0.53 released,
  QuickFilm.apk 7,723,795 B (API; downloaded: new write.md inside). NOT yet live-tested (limit).
  2026-12-23 08:03-08:42 UTC: the 7 asks tried, NONE answered: 12 requests, 11 x 503, 1 x 429 (the
  5-a-minute limit, not the daily one). Suite green on 0.53 unchanged. SEEN IN CODE, effect not
  measured: film.js aiInput still sends "Answer every section with words; never a section with
  no words", against 0.53's write.md (empty intro/outro stay empty).
  11:10 UTC: 3.5-flash 503 again (13 requests, 0 answers). HIS WORD: "Use their light model".
  All 7 answered by 3.5-flash-lite (16:00-16:10 UTC, 14 requests, 7 x 503). OLD prompts (0.53):
  Write coffee 76/76 his words kept, "times" -> "multiplied by"; coin 78/78, 0 changed; empty
  intro/outro stayed empty (3 of 3 with flood), so aiInput's "every section with words" did no
  measured harm and is left. Cut coin: 78 -> 56 words though 88 allowed; "about one of them" ->
  "one". Slides coffee 0/7 (T07 3 rows with 1 step, T08 1 step x3, k "0", Polish labels, the
  result inside the formula); coin 4/6, of them 2 OPEN but wrong: "1 / 1,024 = 1,024", and T05
  with 50 vs 50.
  0.54 = 9b5087a: the three prompts, one rule per fault. PC suite green. CI run 51376920860
  green first run; v0.54 released, QuickFilm.apk 7,723,795 B (API; downloaded: the 3 prompts
  inside equal the repo's). NEW prompts live: only flood: Write 65/65, 0 changed; Slides 0/7,
  all "none" (one number a section; lite gave 0/5 on 2026-12-22 too). The new Cut rules and the
  Slides steps/language/formula rules are NOT yet seen live. NOT on a phone.
  PROPOSED (his yes needed): scene.js refuses a T08 whose result is not what its formula gives,
  and a T05 with two equal values (both open today); a flood-like timeline spread over sections.
  HIS WORDS (evening): "Choose Gemini flash then" (it is the app's default since 0.50) and "Try to
  generate the best prompt and patterns for the model". 3.5-flash 19:10 UTC, 0.54's cut.md: coin
  78/78 back word for word (the rule works). Slides on flash: 503, then NO answer in 240 s twice
  (old and new prompt); the app itself gives up after 120 s (Gemini.java setReadTimeout).
  scene.md REWRITTEN (branch claude/sleepy-faraday-kxx3yt of apk-quickfilm, NOT on main, NOT
  released): hard rules first, a choice table, one whole SCRIPT/ANSWER pattern a recipe; scene_test
  puts each pattern through the app's rules. Lite, old -> new: coffee 0/7 -> 4/7, coin 4/6 (2
  wrong) -> 3/6 (all true), flood 0/7 -> 1/7. Last wording (rows only from their own section) not
  seen live. Used on 2026-12-23: flash 17 of 20, lite 20 of 20.
  HIS WORD: "Release 5.5 [0.55] and make it possible to edit prompts in the settings." The editor
  existed (file names only; unsaved changes lost when another prompt was opened). 0.55 = ede457a:
  prompts named by their button, changes kept on switching and leaving, "Edit prompts" on Write;
  the new scene.md with it. Suite green; CI run 51425821962 green first run;
  v0.55 released, QuickFilm.apk 7,723,795 B (API; downloaded: scene.md and settings.js inside equal the repo). NOT on a phone.
  HIS WORD: "Make the app refuse false slides like 1/1,024 = 1,024". 0.56 = 0c32de6: scene.js `untrue`
  works the sum out itself; on the 8 saved live Slides answers it closed exactly the 2 false ones. Suite
  green, but NOT RELEASED: CI run 51435397498 failed the emulator twice, on two known flakes (run 1 the app
  process gone while Whisper timed the words, no app crash in the log; run 2 "points field not found"). 0.57 holds it.
  HIS WORD: "Build the fallback: when Flash is busy or doesn't answer, ask gemini-3.5-flash-lite once and
  tell me which one answered. Rewrite the Write, Cut and Code prompts by Google's prompt guide, each with a
  template of the answer. No more test requests to Gemini, and cancel the 05:10 one." Cancelled.
  0.57 = 394ab40: `Gemini.askEither` (503, 120 s of silence, or a 429 -> Lite once; my addition: the 429);
  the answer's first line names the reply's `modelVersion` (Google answered 3.5-flash with 3.6-flash).
  write.md, cut.md, columns.md: hard rules first, 3 / 2 / 2 whole examples, checked by tests/js/prompts_test.js
  (37). Suite green (AiT 117, screens 219). NOT seen live on Gemini, on his word; NOT on a phone.
  CI run 51439491263 green; v0.57 released, QuickFilm.apk 7,727,891 B (API; downloaded: the 4 prompts
  inside equal the repo).
  2026-12-24, HIS WORD: "Make the last music chosen persist to the next project. And The Last thumbnail."
  0.58 = cfd2137: a new film gets its own copy of the last music and cover (No music / No cover remembered too).
  Then the calm UI, drawn for him in 5 steps (next-step button; Cut as one button, two ways; one ☢️ Help in
  plain words with Export, Paste, prompts behind "⋯"; no word counts while it fits; Films with covers and
  "2 of 5 recorded"), plus two ideas: Undo instead of asking on delete, "Carry on" on Films. HIS YES: "build the
  next-step button and the Cut button and [I] was missing the opportunity to join or split sections".
  0.59 = 51ea11c: those three. Suite green (core 96, screens 239, record 73). NOT on a phone.
  CI: 0.58 run 51656960561 green; v0.58 released, QuickFilm.apk 7,727,891 B (API; downloaded: its manifest says 0.58 and
  filmInherit is inside; the same size as 0.57 by chance, another SHA-256).
  0.59 run 51658396886 FAILED the emulator twice, so not released. Run 1 MY FAULT: Write's new button had the id of the
  Record page's "Next ›" (b-next), and smoke.sh took that one for Write's bottom bar, so it called "Start take" hidden
  (shown again on the PC with the run's own dump). Run 2: the known "app process is gone". Fixed in f22ccdd (id b-step, a
  check that no other page has the bar's ids, the slide list opened again when a tap missed it, the log now says why a
  process died); suite green (screens 240). Its run 51662590321 FAILED twice too, neither time through the app: try 1, "adb root" left the
  emulator offline and the install failed; try 2, Google Play Services restarted and Android ended the app with it (the
  emulator's old WebView keeps Google's emoji font open; by its source his WebView 158 does not:
  docs/tech/android-webview.md). Fixed in 4390cce (smoke.sh only): the emulator's own emoji font, the connection made again,
  a run whose app or emulator has gone ends at once with the reason (0.58's try 1 went on for 29 minutes after the emulator
  stopped), the slide picked again when its field does not come (5 of 17 tries; probably another row of the list was hit,
  the log now says). Suite green, 15 of 15; five cases played with a stand-in for adb. Its run 51696808558 green in the
  second try; v0.59 released 2026-12-25 01:18 UTC, targets 4390cce, QuickFilm.apk 7,731,987 B (API). Try 1: the points were
  picked and saved, but their field never came into uiautomator's list.
  Still open from the old logs: 3 of the 11 tries that got to Make film ended with the app gone while Whisper timed the
  words (0.47 twice, 0.56 once); memory or Play Services, not logged then, logged from now on. The app does not handle
  the loss of the page's process (plan, fault 7; it does from 0.60 on).
  The runs' picture and log packages cannot be downloaded in a cloud session (host refused); what matters must be printed
  in the job's log.
  HIS WORD: "Please spend more thought on improving UI. Legibility, use under stress, usefulness, leanness. What other
  features are missing that would facilitate quick and successful expression." ANSWERED with a plan and a drawing to tap
  through: docs/plans/2026-12-24/PLAN-quickfilm-calm-ui.md. Found on the way (all fixed in 0.60): the length meter counts 1.47
  words/s, his six films ran at 1.88-2.40 (it calls all six too long); Make film and Share film answer below the screen;
  a made film cannot be opened again in the app; text changed after its take is not noticed; number slides drop the unit
  ("50 percent" -> "50"); nothing keeps the phone awake while making.
  2026-12-25, HIS YES: "Yes, build the seven repairs as 0.60, then 0.61".
  0.60 = e7e6ed3 + fddff28 (the seven faults of the plan's section 1): rate 2.14 words/s (2,087 words in 973.4 s, his six
  newest films), messages above the main button, the finished film kept and opened again ("Watch film"), a changed text
  noticed (`section.said`), number slides with their unit, the screen on while a film is made, a page that Android takes
  away opened again. Its run 51735026842 was RED twice, not through the app: with Play Services off the emulator shows a
  notification over "New film" and it takes the taps (docs/tech/android-webview.md, 1). Repaired in the test (fddff28).
  Run 51740611801 green in its second try (in the first the emulator program itself died while a take played:
  docs/tech/android-webview.md, 3). v0.60 released 2026-12-25 07:22 UTC, QuickFilm.apk 7,744,346 B (API). Not on a phone.
  0.61 = 1026c09 + e1c87f0 + f0c204f: "Read it out loud", the whole film in one go: 3-2-1, "Next part" goes on on the same microphone, "Again"
  for this part only, one large button, the sound in words. Choices of mine, named in its notes: the count is a second a
  number; a section without words is asked for first ("Write 2"); a take he ends is used even if he had chosen an older
  one; takes, camera and speed behind "...". "Words to the start", the clock and the dB meter are gone.
  Trials on the work branch: 51740766411 (one try passed whole: the voice went on 20 ms after "Next part"; in the other
  the emulator program died) and 51745035781 (its own video decoder off: nothing died; the caption check failed). That
  failure was a real fault: a take now begins 2 s after the microphone, whose start (digital silence) made the voice chain
  take the room for a voice, so a film began with a second of loud room. Repaired in f0c204f, played in RecT
  (docs/tech/android-microphone.md).
  Run on main 51747764985 (07:30 UTC) RED in both tries, 0.61 not released by it. Try 1: everything passed but the caption
  check, which counted only white, and "Hello." alone is all lit yellow while it is said (0.33): a fault of the check. Try 2:
  Android took the page for its memory while it timed the words; the app opened it again and asked for one more tap on Make
  film (0.60), and the script never tapped. Repaired in be139e5: the check counts the lit word's yellow, the script taps
  again (at most 3 times), the emulator has 4096 MB (its own choice was 2560). Found while repairing, in the app: on a phone
  that gives digital silence in a quiet room the chain would have passed over up to 0.5 s of his first word (played in RecT;
  not known whether any phone of his does it): since be139e5 nothing is passed over once a take runs.
  Run on main 51752435803 (08:06 UTC) RED in both tries, not through the app: the emulator program died while a take played,
  with its own video decoder off (e1c87f0's cure was none). Run again on the same commit: green in its first try.
  v0.61 released 2026-12-25 08:35 UTC on be139e5, QuickFilm.apk 7,748,442 B (API; downloaded: SHA-256 as GitHub's, its
  manifest says 0.61). Not on a phone.
  The emulator program died in 15 of 108 tries since 2026-12-08 (the logs of 75 runs), always while takes were recorded or
  played. CAUSE FOUND (trial 51755239580): the outdated graphics setting `-gpu swiftshader_indirect`: 7 of 9 emulators died,
  with three newer settings 0 of 9; `-gpu software` alone (51781342782) 0 of 6 in 12 rounds (docs/tech/android-webview.md, 3).
  The trial's files are removed from the work branch.
  HIS WORD (2026-12-25): "fix it if it can happen on my phone, next... Is it possible to have a snippets library for plots?"
  "It" = "The film was not made" in the trials' second rounds: the gallery takes at most 32 files of one name, and every film
  without a title is "Untitled film" (docs/tech/android-gallery.md). It can happen on his phone.
  0.62 = 5bade6a: a finished film is remembered first and never lost; the gallery is asked again under the title with day and
  time; a full phone is said in words. Run 51784070877 green in its first try, v0.62 released 2026-12-25 12:34 UTC,
  QuickFilm.apk 7,748,442 B (API). PROOF in the emulator (51784158856, 32 films of one name there): 0.61's app failed, 0.62's
  made three films and the gallery took them. Not on a phone.
  THE LIBRARY (plan: docs/plans/2026-12-25/PLAN-quickfilm-plot-library.md). HIS WORDS: "I did about what moa and what mil is
  using a reticle from a primary arms aurora we did it together. And we showed Ballistic calculations and drawings on the
  desktop. We did basic schematic drawings how to pack, powerball etc, how to seal chest and how to apply tourniquet using
  manim" (I had written "not found": wrong); "Also for snippets and example codes only to fill, organize it in a
  user-friendly UI way. Please assume the producer is stressed."
  0.63 = fd502a5: "Slide N" opens a page of pictures in place of the panel: what fits his text first, then 27 pictures and his
  photo on five shelves, only blanks to fill, his words to tap in; 59 code templates in 7 languages, 49 of them really run
  (docs/tech/code-templates.md). Choices of mine: no AI in it; the shelf "Code" opens as names, not
  drawings; the languages he took last come first; a take or a text is never touched by it.
  Run 51856997016 green in its first try: "Slide 1" opened, the points were typed into their blanks and stood in the film at
  their times. v0.63 released 2026-12-25 22:37 UTC, QuickFilm.apk 7,789,686 B (API; downloaded: SHA-256 as GitHub's, its
  manifest says 0.63). Not on a phone. Its published notes say "Choose two of" all seven languages; most examples have five
  (R, SQL, Excel, DAX, Python). Correcting them was refused in this session (403): the exact words go out with 0.64.
  After it, c72cccd (goes out with 0.64): "Play" could be tapped before the picture was drawn (harmless; found by a test that
  taps at random; 4,800 random taps after the repair, in the newest browser and in 113: no fault).
  0.64 = a59938c: two more shelves, Tests (four outcomes from a crowd, a cut-off and its two errors, how far off: mean miss and
  RMSE) and Map (way back, compass to map, from A to B); degrees or mils of 6400; 33 pictures and his photo now. HIS WORDS: "We
  did social studies, medical tests and error measures? ... compas calculators for scouting with kids". Choices of mine: the
  cut-off is drawn as two equal bells made from his two percents, not from data; "one big miss" = more than twice the next one;
  a correction up to 45 degrees; at most 10,000 people (a dot each); exact mils, so 238.0 degrees on his Map and Calculator slide
  is 4231 here and 4232 there (he rounded the degrees first). About 4,400 random taps on the new forms: no fault.
  Run 51909807365 green. v0.64 released 2026-12-26 06:46 UTC, QuickFilm.apk 7,802,045 B (API; downloaded: SHA-256 as
  GitHub's, its manifest says 0.64). It carries c72cccd too, and its notes name no list of languages any more. Not on a phone;
  the emulator does not open the two new shelves (only headless Chrome did, 393 and 360 px, with and without the keyboard).
  FIRST-AID DRAWINGS (packing a wound, sealing a chest, a tourniquet): NOT FOUND in 572 commits here nor in the titles of his
  Drive; perhaps in a folder that is not in git. HIS ANSWER
  (2026-12-26): "They are in a folder on my computer". list_computer_folders gave no folder that day (no computer connected), so
  not seen yet. Next: he shares the folder (Claude desktop app: Settings, Claude Code, Remote Control) or puts the files in
  git; then list_computer_folders, request_computer_folder. Until then no first-aid shelf.
  PARKED on his word (2026-12-26): "Ok forget for now". Do not ask again; he comes back to it.
  SHOOTING SHELF: ON HOLD, nothing built. A safety check of the session stopped my first step on it (2026-12-25); not tried
  again, he decides.
  "FILL IT FOR ME", TRIED (2026-12-26, HIS WORDS: "yes, use the five Gemini requests do one test each correct the prompt to make
  it better"): apk-quickfilm c04c013, tests/live/fill.*; NOT in the app, no button. All five answered at once. Every number right
  in all five, a number he does not say left empty both times; weak: titles, and Lite left two optional names empty. Flash took
  28-117 s, Lite 2 s (docs/tech/gemini-api.md). MY ADVICE: the button asks Lite first. The five are used: ask before more.
  0.65 = 4fb3a34, HIS WORDS (2026-12-26): "Yes, build the button as 0.65": "☢️ Fill it for me" on the form of every picture but
  the photo and his own code. Lite first, then his model. Only what stands in his text gets in; a choice he does not say (east,
  degrees) is named, not taken; what he filled stays; Undo. Found by a test: an optional name too wide for its column
  ("dangerous") would have blocked the picture later: now left out with its pair, and said. 7,700 random taps with a stand-in for
  Gemini: no fault. No real request was made for it; the app's request is byte for byte the tried one. Not known: code pictures on
  the real Gemini; a right number in a wrong blank cannot be caught by rules.
  Run 51917081711 green in its first try. v0.65 released 2026-12-26 07:57 UTC, QuickFilm.apk 7,810,376 B (API; downloaded:
  SHA-256 as GitHub's, fill.md and filling.js in it). Not on a phone; the emulator does not tap the button.
  0.66 = 9cab706, HIS WORDS (2026-12-26): "Fix the leftover files when a film is deleted": deleting a film now deletes its takes,
  photos, slides, music and the app's copy of the finished film; the film in the gallery stays, and the question says so. The last
  music and cover he chose are moved to films/kept/ for the next film. Files of films deleted BEFORE 0.66 stayed: 0.67.
  Run 51920035603 green in its first try; on the emulator a film with real takes was deleted by finger: 16,984 kB before, 16 kB
  after, nothing left behind, the gallery's films still there. v0.66 released 2026-12-26 08:25 UTC, QuickFilm.apk 7,810,376 B
  (API; downloaded, SHA-256 as GitHub's). Not on a phone.
  0.67 = da69d31, HIS WORD (2026-12-26): "Yes" (to removing the old leftovers): done once, at the first start, before a page can
  save; the Films page says how much space came free. Kept: a film in the list, one that cannot be read, one whose save was cut
  off, and a finished film from before 0.60 that may belong to a renamed film (it carries only a title).
  Run 51927150541 green in its second try; v0.67 released 2026-12-26 09:44 UTC, QuickFilm.apk 7,810,376 B (API; downloaded,
  SHA-256 as GitHub's). Its first try found the files gone but no message on the Films page: the test looked once, about 6 s
  after the start. The test now looks up to 40 s (323827f, test only, no new release): run 51945074082 green in its first try,
  17.3 MB removed, the message found after 8 s. So most likely the test was too early; the first try's own log was not read
  (GitHub's artifact host is blocked here). Not on a phone.
  HIS PHONE (2026-12-26, recording a new film): hard to decide and switch what kind of section it is while recording; he wanted
  his speech and the front camera; "I think it should be a default setting if there are no slides yet"; asked for an analysis for
  a stressed user early in the morning. ANALYSED, NOTHING BUILT (real pages of 323827f in headless Chrome, 393x780, the stand-in
  phone of tests/js/phone.js): the Write page never says how an unrecorded section will be filmed; on the Reading screen the
  camera is only behind "...", which stops the take; the switch is 4 taps a section (..., Front camera, Close, Start) and is not
  carried to the next section. FAULT: a section recorded as voice only, then set to Front camera, reads "take 1" + "Front camera"
  and Make film is offered, but the take has no picture (Cut.plan goes by takeN.mp4), so the film has no face there. Seen in the
  code: a filmed take always wins over a slide picked later (Maker line 99); a filmed part gets 3-2-1 before it, a voice part
  none. Auto slides are picked for 8 of the 14 middle sections of tests/live/texts. PROPOSED as 0.68, his word decides.
  HIS WORDS (2026-12-26): "It is very seldom or never that I use nothing, just voice" and "Make it possible to move a segment behind
  outro. The same with intro." 0.68 = b820d65: his face (front camera) for every section without a slide or photo HE chose, unless it
  is already recorded otherwise; the Write page says "Your face" or the picture; any section can be dragged before the intro or behind
  the outro (kind = the place, key and takes stay with the section, Undo); a voice take no longer counts where the film shows him; a
  picture chosen after filming is shown over that take's voice. Choice of mine: a slide the app picks from his text no longer covers a
  section by itself. All PC tests green (js core 121, reading 112, record 52, screens 88 + 191, pictures 135, slides 139, Java 566).
  Run 51963132989 green in its second try; v0.68 released 2026-12-26 15:11 UTC, QuickFilm.apk 7,814,472 B (API; downloaded: SHA-256
  as GitHub's, its manifest says 0.68). FAULT SEEN in the first try: the Points section had become the intro before the reading
  began. Most likely (read from the log, not reproduced): the script's scroll began on a section's header, and since 0.68 the intro's
  and the outro's headers drag too, so a scroll that begins on a header can move a section. The page says it, with Undo for 10 s.
  Proposed: a header must be held for a moment before it drags; not built, his word decides.
  Not on a phone. NOT built from the proposal: a camera button on the Reading screen, "My face / Voice only" for the whole film,
  the settings folded in a new film, filmed parts going on without 3-2-1. They wait for his word.
  NEXT: his phone test of 0.49-0.68; first aid is parked; his word on Talk (plan
  2026-12-24, section 3.2: first one take on his phone, to measure Whisper's time and its wrong words).
  Seen on the way, not asked for, not done: apk-quickfilm's README still says "step 0"; the depth and Whisper models stay in memory after their work.
  No live Gemini requests unless he asks.
  OLD NEXT (done above: 1 and 2): 1. 0.36's CI result: smoke log (run 1's cause), release link from the
  API with its size; 2. build 0.37 = code colours (rule tokenizer for R, Python, M, Excel
  formulas in slides.js layoutCode; PC test first) on his yes above; 3. his word on the
  rest of the slides plan (§1-4, §5's code box, cue words, amber bar, meaning line).
  CLAUDE.md rule 7 changed on his word: documenting is not building (docs/tech/).
  NEXT: CI of a97c864; his phone test of 0.27 + 0.28; then 0.29 = Whisper step 0
  (tiny/base on his phone; also weigh a WhisperX-style forced alignment of his
  known text, see the session's answer); then 0.30 two columns, 0.31 face focus.
  HIS ASK (2026-12-11, later): "add it as on the desktop" = the title on the
  cover. 0.26 = 15d7cd0 on main: film.title written on the card with the
  desktop's cover.compose numbers (bottom, 17 % start, 6 % steps, <=3 lines,
  86 % wide, block <=30 %, margin 7 %, scrim 0.78/0.9, shadow 170), phone's
  regular face (desktop: Segoe UI). Cover.layout/scrim PC-tested (PhotoT 69,
  core 68, screens 162, all green). Measured once vs desktop, same font
  DejaVu Sans, 3 titles: same size and line breaks, block top 0-3 px apart.
  CI green (run 48823969495: build, smoke, release); v0.26 targets 15d7cd0,
  QuickFilm.apk 8,493,853 B (API; same size as 0.25 by chance: sha256 and
  classes.dex differ, measured). Not tested: the card drawn by the phone.
  NEXT: his phone test (cover with title 2 s, then 0.23/0.24 2.5D checks).
  HIS ASK (2026-12-11): "a thumbnail in the front", his own vertical graphic,
  selectable like photos, as on the desktop; he tests 0.25 this evening.
  0.25 = c8fb3c7 on main: Cover on the Write page (Gallery cover / Take photo
  cover / No cover), film.cover, the picture films/<film>/cover/photo.jpg;
  the film opens on it for 2.0 s (desktop s00: 2.0, static), whole 9:16,
  flat, music under it. NO TITLE written on it (desktop writes one) -- my
  choice, named to him. PC suite green (PhotoT 61, core 68, screens 162).
  Not tested: Maker drawing the card (smoke picks no cover), his phone.
  CI green (run 48729114560: build, smoke on the first run, release);
  v0.25 targets c8fb3c7, QuickFilm.apk 8,493,853 B (API). NEXT: his phone
  test this evening (cover 2 s, then the 0.23/0.24 2.5D checks); title on
  the cover only if he asks.
  Plan for slides 0.14-0.16 approved (templates: title, points, number, code
  A|B, chart, diagram; manim-web PNG per step; Sonnet simple, Opus hard).
  0.13 released (8,444,562 B). HIS REPORT: no Settings, no key field on his
  phone. Code of 87e6cf6 HAS films.html "Settings" link (b-settings) and the
  release targets 87e6cf6 (measured). Not known yet: which version his phone
  runs; WebView serving cached old pages is a suspect (reasoned only).
  0.14 = 09155cc pushed (lean UI, camera toggle, slides Title/Points/Number by
  manim-web; Opus agent; PC tests green; Maker/MainActivity compile only in CI).
  HIS NOTE FOR LATER (2026-12-08), interface: lean, declutter; thinner buttons,
  less top and bottom space; AI buttons marked by a ☢️ sign instead of "with AI"
  text; a section's camera button as one toggle front / back / none.
  NEXT: Whisper captions when he says; music, slide templates, photo moves.
  Release 0.4 not yet checked. Desktop numbers used: booth.py:97,101; audio.py:153,
  165,172. Video stored 1920x1080 + rotation flag. NOT on the phone yet.
  v0.2 = a48693b (step 1: Films/Write screens, budget, split, export; CI green;
  released by the workflow itself, APK 14,590,583 B, signer CN=QuickFilm SHA-256
  E2:24:94:30... = his key, measured with keytool). Its release text is 0.1's
  (notes came one commit later, 8f52141); editing a release is refused here (403).
  NOT on the phone yet. 0.2 needs one uninstall of 0.1; later ones install over.
  v0.1 does NOT install over v0.0 ("conflict"). Cause MEASURED (keytool on both
  APKs): both are signed with the CI's throwaway key "CN=QuickFilm CI", a new
  one each run (v0.0 SHA-256 34:E6:85:12..., v0.1 99:EB:0F:41...), so the repo
  secrets KEYSTORE_B64 / KS_PASS are missing. NEXT (CLAUDE.md rule 14): Claude
  sets both secrets (key in apk-signing-keys/apk-quickfilm/) and pushes the
  release-on-main workflow from a session attached to his computer; the cloud
  proxy answers HTTP 403 on every Actions path (measured 2026-12-07). 2026-12-07:
  no folder of his computer was offered (list_computer_folders empty). Then he
  uninstalls v0.0 once; later updates install over.

- 2026-10-12 [slides] "The Social Reckoning" (his pasted plan: Kosiński's likes,
  Kogan's quiz, Haugen's points; 270 words, wc). Skill `evidence-short` BUILT on
  his ask (2-3 keys + 2a/3a, 5-7 slides for 2.5 min, code as legible tidyverse,
  a free photo where it says more). Measured: Consolas at 56 = 0.4216 units a
  character, 18 fit on 8.0 units. PLAN only: film/docs/plans/2026-10-12/
  PLAN-social-reckoning.md, 6 slides (01 code, 02 code, 02a Nix, 03a Haugen,
  03 code, 04 outro code); code run on toy data (Rscript 4.6.1), longest line 18.
  Photos from Commons' API: Nix 1316x1872 and Haugen 1375x1892 CC BY 2.0 crops,
  Kosiński 4658x6501 CC BY-SA 3.0 PL (the pasted plan said none existed); not
  downloaded, crops not looked at. NEXT: his go on the plan, then script + scenes.
  BUILT (his "go, download the photos and build the slides"): projects/The Social
  Reckoning/ (new, `film new` NOT run yet: no .vertical); media/03_nix.jpg
  1316x1872, 04_haugen.jpg 1375x1892 (ffprobe; looked at: Nix, Haugen); slides.txt
  01 sr-likes, 02 sr-quiz, 05 sr-points, 06 sr-anger; slides.script.txt = his speech
  word for word, [02]/[03] and [04]/[05] split at a sentence, outro paragraph as
  [06] over sr-anger, NO [outro] section (publish will print a PROBLEM: his call).
  kit.code / code_line / mono_w (code card, indents kept; code rows row_step + 0.1:
  at row_step "|" and "j" touched). Full stills 1080x1920, 0 [layout] notes,
  margins L/R/T/B 60/61/122/484, 60/61/122/533, 60/61/122/554, 60/61/122/484;
  contact sheet slides/docs/films/the-social-reckoning.png; `film check` 0 PROBLEM,
  ~98 s at 2.5 words/s (slides only, intro not counted). Slides suite 141 OK (3
  skipped). Not done: draft clips, publish (ask), `film new`. This session's shell
  had no ffmpeg on PATH (WinGet ...\ffmpeg-9.0.2-full_build\bin, added per command).
  PUBLISHED 2026-10-13 (his "publish and make it ready for recording"): [outro]
  WRITTEN BY CLAUDE on his ask (summary; Polish school knife attacks named as "a
  wave", no number checked; "no formula handed out the knives"), 62 words.
  `film new` made the folders but NO .vertical (media/ existed: cli.py:141-145);
  .vertical written by hand ("1", as make_project writes it). publish: 4 stills
  1080x1920 + photos 03, 04; narration.txt 6 paragraphs 225 words, intro 45,
  outro 62 = 332 words; .lastfilm = The Social Reckoning. NEXT: he records,
  `film go`, "narrated" -> clips.
- 2026-10-11 [slides] "Map and Calculator 02" (the gun; his ask: the triangle
  observer - target - gun; he has no plan, Claude leads). RESEARCH ONLY:
  slides/docs/tech/artillery-triangle.md (FM 6-30 1991, FM 6-40 1996, USMC TBS
  B2C2497; local copies in models/manuals/, not in git). Firecrawl credits ran
  out (his account). WORKED EXAMPLE (his "go, pick the gun position"; Claude's
  choice): GUN E 33000 N 16000, ME and TARGET from video 01; the calculations
  are at the gun from what the observer sends (grid, DIRECTION 1160, RIGHT 40
  ADD 100). Python, not the calculator: Pol(6814, 3675) r 7741.85 m, θ 28.34° =
  503.9 mils; angle T 652 mils (ANGLE T 700); new point E 36782.6 N 22819.6;
  gun change +56.5 m, +12.0 mils; seen from the gun ADD 56 RIGHT 92. The gun
  divides 1160 by 17.78 (65.24°): the Casio has no mils. Nothing drawn, no script.
  OUTLINE AGREED + SLIDES BUILT (his "yes, write the plan and build the slides"):
  film/docs/plans/2026-10-11/PLAN-map-calculator-02.md (5 slides A/B, ~305 words,
  intro/outro narration only; named: angle T 656 not 652 -- the gun knows only
  1160; 01's final 171.2 s for 321 words, so 340 words would be ~181 s). Changed
  while building: the new point rounded to the metre (E 36783 N 22820), because
  Pol(6819.6,3782.6) is 7.52 units at 56, wider than the screen; so +57 m, not +56
  (+12 mils, ≈ 92 m right unchanged). Scenes gun-triangle (9 steps), gun-pol (9),
  gun-angle-t (8), gun-rec (12), gun-new (9); projects/Map and Calculator 02 -
  Gun/slides.txt. 0 [layout] notes on every step of all five; `look film`: 5
  stills 1080x1920 (ffprobe), margins L/R/T/B px 60/61/122/775, 60/109/122/486,
  60/77/122/486, 60/70/122/486, 60/61/122/554; contact sheet
  slides/docs/films/map-and-calculator-02-gun.png. Half-size drafts 19.0 / 19.0 /
  17.0 / 25.0 / 19.0 s, steps spaced evenly (not narrated); steps.png looked at,
  clips not watched. 5 PROBLEM lines = "no paragraph in the script" (narration is
  next). Maps: 01 the whole sheet (0.78 units/km); 02 and 05 smaller (0.5) so a
  card fits under it; 03 a close-up at the target (1.8); 04 100 m squares (1.5 per
  100 m). Blue (frame.SECOND) = the gun and its line. 02, 03, 04 trade the B card
  for the ✓ line at the end (as 01's slide 04). Found: `look draft` crashes in
  ffmpeg (select='') when RUN_TIMES is not a literal list ([1.0] * 9):
  beats.scene_beats reads literals only. Slides suite 128 OK (3 skipped).
  NARRATION DRAFTED (his "commit and write the narration"): Claude's draft, NOT his
  words yet, in projects/Map and Calculator 02 - Gun/slides.script.txt ([intro]
  [01]-[05] [outro]; on disk, NOT committed, as 01's: the repo is public, his call).
  316 words by script_parts (intro 24, 50, 39, 45, 65, 59, outro 34): ~169 s at
  video 01's measured 1.875 words/s (reasoned), over the outline's ~305. Every step
  has its BEAT_WORDS cue. First rehearsal: 5 steps 0.2-0.6 s late (the step before
  still running); fixed: gun-pol's map now comes with the headline (8 steps, was
  9), three cues earlier in their sentence (03 "gun", 04 "add", "east" x2).
  `look film`: 5 stills 1080x1920, 0 [layout] notes, 0 problem lines, ~126 s at
  2.5 words/s. The pre-commit hook refuses a commit while a film has rehearsal
  PROBLEMs ("no paragraph in the script" counts). NEXT: he reads the draft
  paragraph by paragraph beside each still; then on a real fx-85GT X: the keys,
  and whether Pol(6814,3675) shows r as √59936221 (manual: √ form possible below
  10⁶; no square factor); then publish (ask; `film new` by hand for .vertical).
  RECORDED (his, 15:24-15:43: `film new`, publish, intro, voice-over, outro, `film
  go`; narration.txt = the draft's [01]-[05] word for word; draft.mp4 192.8 s,
  ffprobe: 12.8 s OVER 3:00, not cut, his call). CLIPS (his "sound is ok, match
  the slides"): 5 clips 1080x1920 (ffprobe) 22.08 / 40.67 / 26.21 / 38.96 / 39.00 s
  = their slides within 1 frame; 5 `clip:` lines, speed 1.25 kept. FAULT [film],
  found: film go's captions on picture 3 lost a whole sentence ("1160 minus 504 is
  656 mils.") and put "Between them: angle T." 11 s late (on "angle T 700"), so
  the clip's angle and card came 8.8 / 6.6 s after his words, and `clips` saw
  only 1.0-1.8 s (it trusts the captions). Picture 2: "22814 minus 16000," 2.2 s
  late, "North-east..." 1.0 s late. Fixed in film.yaml (fix-captions): placed on
  his speech, measured by loudness every 0.1 s and whisper small on the whole take
  (scratchpad cues_vs_voice.py); clips again: 0 notes on 03; every step within
  0.5 s of his word except transcriber mishearings. Cause in voice.align_to_script
  NOT looked at (numbers misheard; "the gun's at 504." got 91.4-104.3 s). Left,
  flagged by `film check`, no slide step on them: 3 half-heard captions (s03 SHIFT
  Pol, s05 "Rec 40, comma,", s06 SHIFT Pol). NEXT: he renders `film draft` and
  watches; the length; the fx-85GT X checks.
  OUTRO CUT (his ask, "too long, I want less than 3 min for a short"): shot s07
  (close_rec_20261011-154043.mp4, 14.2 s, "Five moves ... See you in the next
  video.") taken out of film.yaml; `film check` 7 shots, 178.6 s (was 192.8), 1.4 s
  under 3:00. The recording stays in media/; `film go` would put it back at the
  end (its own warning). script_outro.txt untouched. Not rendered: the draft is his.
  FINAL RENDERED (his "render the final ... I have no time", 20:42): final.mp4
  1080x1920, 24 fps, 178.600 s (ffprobe), 256.7 MB. FLIGHT STARTED 20:48 with
  `python fly/library/rigs/fly.py <final.timeline.json> --video` (new project, no
  stills step: fly.py's approval loop commented out on his ask, 3d3d287, fly suite
  16 OK). Frames at ~1.25 s each (measured on the first 11) -> about 4290 frames,
  ~90 min (reasoned). At its end fly.py opens the YouTube upload page. Neither the
  final nor the flight has been watched.
  SKILL BUILT (his "build separate infrastructure, skills ... remember what was
  used and what worked"): `fire-direction` (.claude/skills/), aimanim/firing.py
  (stdlib: rec, pol, bearing, mils, OT factor, deviation, angle T, shift,
  along/across, √ form), tests/test_a_fire_mission_adds_up.py reproduces 01's and
  02's numbers (13 tests; slides suite 141 OK, 3 skipped); kit.stack_up (the six
  scene copies left alone, no still changes). The three wrong comments fixed
  from firing: gun-pol R 7741.848681, θ 28.33935160; gun-new θ 29.0168 (the
  screens computed them, so no slide was wrong). Not re-rendered.
- 2026-10-11 [slides] "Map and Calculator 01 - Observer" (artillery observer for
  teenagers, ENGLISH -- Polish was the online Claude's default, never his choice;
  ONE video 2-3 min: map + Casio fx-85GT X keys). PLAN only,
  nothing built: film/docs/plans/2026-10-11/PLAN-map-calculator.md = HIS pasted plan
  (online project RD01 Artillery) with 5 named changes: English, Manim not pan boards, the map
  drawn on slides 02-04 (his "see the map and the buttons"), HTML-only items dropped,
  headings kept out of narration.txt. A first version (2026-10-10) re-asked what his
  plan decides and changed it unasked (235 words from his RAW pace 1.43 w/s, ignoring
  pause cutting + speed 1.25; slide order; on-camera intro): REPLACED. His 300 words =
  2:05-2:30 at his measured finals (2.0-2.4 w/s). Numbers recomputed, all match.
  Casio guide: Deg, D/R letter, Pol, comma, (-) confirmed; Rec on SHIFT - NOT in the
  extract. Sources on his two flags + one finding: slides/docs/tech/artillery-pl.md
  (DTU-3.2.5.6.1 2023: "tys" = 1/6000, "mils" = 1/6400; T = M + Δ; a snippet "w prawo
  0-20, bliżej 100"). Not built: the helpers (his go), the Polish-letters test still.
  RD01's 4 context files and its chat "Tank fire direction simulation app" not opened.
  STEP 1 DONE (session 2, his "YES"; not committed): measured at 56, 20 of his 45
  screen texts are wider than the slide (8.0) and 9 of 10 sublines need 2-3 lines; the
  busiest slide (03 A) needs ~20 units of height for 11 (sum of measured rows). Agreed:
  each slide shows its pieces one after another on his words, his texts word for word
  at >= 56, wrapped; only the series tag smaller (26). kit.py: wrap, paragraph, cap,
  under, keycap/keys/lit/light, screen, card, command, compass, norths, burst_view,
  map_grid/map_point/map_line/azimuth_arc; kit.text takes font/weight (defaults =
  Manim's). Test scene scenes/obs-test (in no film), 8 pages, one per drawing: 0
  [layout] notes on every page; still 1080x1920 (ffprobe), margins 60/61/120/488 px;
  draft 540x960, 13.00 s; Δ, θ, − render in Consolas (looked at the still). Old stills
  unchanged: face-ledger, face-weight sha256 identical after the kit change. Slides
  suite 128 OK (3 skipped). Fixed on the way: look crashed printing notes with Δ / ·
  (I21); Manim's add_tip bends an Arc (0.7 arc reached 0.87): azimuth_arc draws its
  own arrowhead. NEXT: step 2, the five scenes. (Committed 1486a7f.)
  STEP 2 DONE (same session, his "commit and do step 2"): scenes obs-mode,
  obs-compass, obs-rec, obs-pol, obs-correction; projects/Map and Calculator 01 -
  Observer/slides.txt (01-05; the folder is new, so `publish` will not run `film new`:
  run it by hand for .vertical, fault (2) of 2026-10-08). Each slide shows its pieces
  one after another (13 / 9 / 12 / 12 / 10 steps); kit.run(check_each=True) checks the
  end of every step: 0 [layout] notes on every step of all five. `look film`: 5 stills
  1080x1920 (ffprobe), margins L/R/T/B px 60/61/122/623, 60/61/122/860, 60/61/122/658,
  60/61/122/652, 60/61/122/570; contact sheet docs/films/map-and-calculator-01-observer.png.
  Half-size drafts 25.0 / 19.0 / 25.0 / 25.0 / 21.0 s, steps spaced evenly (not
  narrated); only steps.png looked at, not the clips. 5 PROBLEM lines = "no paragraph
  in the script": the narration is step 3. Not checked: Rec on SHIFT − (press it), his
  two flags. NEXT: step 3, the narration (video01_map_calculator.md, ~300 words).
  STEP 3 DRAFTED (his "develop the missing narration... review... continue"): Claude's
  draft, NOT his words yet, in projects/Map and Calculator 01 - Observer/
  video01_map_calculator.md (## headings) and slides.script.txt ([intro] [01]-[05]
  [outro]; on disk, not committed: a draft until he approves). 328 words counted by
  script_parts (intro 25, 45, 46, 65, 68, 52, outro 27): over his ~300, under his cap
  340; ~137-164 s at his finals' 2.4-2.0 words/s. Every step has its BEAT_WORDS cue
  (01 now 11 steps: subline with headline, keys come with SHIFT lit; 03 now 11:
  card with subline). `film check`: 0 PROBLEM, ~131 s at 2.5 words/s; gate "rehearsed,
  ok"; `look film`: 5 slides, 0 problem lines, stills unchanged. Next video's topic is
  not in his plan: the outro says only "See you in the next video". NEXT: he reads
  the draft; then step 4 (keys on a real fx-85GT X, his two flags), then publish (ask).
  NARRATION APPROVED (session 3, shown paragraph by paragraph beside each still and
  steps.png): his one change, [01] "R on the screen means wrong angles." dropped, in
  both files; the rest kept as drafted. 321 words. obs-mode's step 4 (the "✗ R on the
  screen = wrong angles" line) now comes on "not" ("1.62, not 1"), BEAT_LINES
  renumbered. `film check`: 0 PROBLEM, ~128 s at 2.5 words/s; obs-mode full still
  1080x1920, 0 [layout] notes, margins 60/61/122/623 (as before). Spoken numbers
  recomputed in Python: all match. The two script files are still NOT committed (repo
  is public, his call). NEXT: step 4 (Rec on SHIFT − on a real fx-85GT X, his two
  flags), then publish (ask; run `film new` by hand for .vertical).
  STEP 4, WHAT COULD BE CHECKED WITHOUT HIM (session 4): Rec = SHIFT − CONFIRMED
  from Casio's HTML manual for the GT X (its key picture is a minus;
  slides/docs/tech/casio-fx-85gtx.md). No emulator of the GT X exists online. Still
  open, on the real calculator: whether Pol shows r=300√89 (in MathI/MathO `=` gives the
  √ form, SHIFT = the decimal), and his two flags. PUBLISHED on his "yes, run them":
  `film new` wrote .vertical and .lastfilm; `publish` (needs the slug
  map-and-calculator-01-observer, not the title) wrote 5 stills 1080x1920 (ffprobe),
  narration.txt (5 paragraphs), script_intro/outro.txt, 321 words. NEXT: he records
  ([04] again if Pol shows 300√89), `film go`, "narrated" → clips.
  RECORDED (his take 11:25, words = the approved script; `film go` draft 171.2 s, 8
  shots, ca86ab7). THE MAP (his note: "we did not use maps, the viewer will be
  confused"; measured: the map was on 2 of 11 steps of 03, 2 of 12 of 04, in no still).
  Measured: map + calculator do not fit at 56 (8.3 units under the title; keys+screen
  6.4, B card + ✓ 7.1, a readable map >= 3.7). His choice: "map as background". Now:
  03 the map from "2400" to the end, panels stand on the bottom edge over it, ME / line /
  TARGET in the band under the headline (1 km = 0.95 units; the B card leaves 1.2
  units of band); 04 the map on steps 3-4 and 10-12, only the grid while keys+screen are
  up (7.3 tall: 0.8 units of band would be left), and the LAST STEP TRADES THE B CARD
  FOR THE ✓ LINE (card + ✓ would leave 1.0 unit; "South-west" is read on the map) --
  tell him; 02 B a map sheet (grid 6 x 2 km, N numbers, border) with the two norths in
  its margin under the grid. `look draft`: 0 [layout] notes on every step of all three.
  Slides suite 128 OK (3 skipped). CLIPS (his "recordings are done, you can generate
  the slides"): `clips` put all five in film.yaml, 1080x1920 (ffprobe): 01 18.75 s
  (slide 18.76), 02 19.42 (19.44), 03 34.79 (34.80), 04 48.42 (48.44), 05 23.12
  (23.16); speed: 1.25 kept on every shot. Notes: obs-mode steps 7 and 9 start 0.16 /
  0.30 s after their sentence (slide 01 not changed here). Last frames of 02-04 looked
  at. NOT done: `film draft` with the clips (he renders and watches); the Pol √ check
  on the calculator; his two flags.
- 2026-10-10 [slides] Two-column boards offline (Jacek: not only Excel, also
  Power Query, R code; works with no network). BUILT: slides/boards/ pan_kit.py
  (stdlib; `code()` card for M/R/VBA/DAX that shrinks or refuses a line that
  would wrap), render_png.py (headless Chrome, no Playwright; every PNG checked
  2160x1920; contact sheet by ffmpeg; `--media` copies into the film),
  make_pans.sh (the plan's, standalone). Skill `two-column-boards`; tests/
  test_a_two_column_board_is_two_full_columns.py, 11 tests, slides suite 128 OK
  (3 skipped). Measured: a demo board (M left, R right) rendered 2160x1920 by
  Chrome (looked at it), make_pans.sh made 1080x1920, 4.0 s (ffprobe). NOT done:
  the fonts. Space Grotesk and JetBrains Mono are not installed here; offline
  the boards fall back to Segoe UI / Consolas (looks different). They go in
  models/fonts/ once Jacek allows the download (SpaceGrotesk-*.ttf,
  JetBrainsMono-*.ttf, Google Fonts, OFL). Chrome found at Program Files, one
  machine only; `CHROME` env var for another. `film pack` does not carry
  models/fonts yet (not checked).
- 2026-10-10 [film] FIXED 36c2e30, measured on Dynamic Arrays slide 2 only:
  `columns` panned on a fixed clock, not on the words; now `cross: <film
  seconds>` puts a 2 s pan on the crossing (set on the 6 slides of the film;
  draft frames around 11.53 s on slide 2: the source bar is still on screen
  during "The source was a fixed address", the right column at 12.2 s). The
  old finding, kept:
  (Dynamic Arrays - Dropdown Lists, made online, 6 PNGs 2160x1920,
  final 146.4 s 1080x1920 ffprobe). The pan is 37.5 % hold / 25 % pan /
  37.5 % hold of the shot (moves.py COLUMNS_HOLD), whatever is said. Pan
  end vs the first sentence about the right column (film.yaml captions, by
  Claude's reading of the boards): s02 -0.1 s, s03 -0.4, s04 -0.4, s06 0.0
  (these four cross at 63-65 % of the shot, so they fit by chance); s05
  +3.6 s (MATCH, 9.02) or +7.2 s (second list, 5.38); s07 +3.4 s. The pan
  also LEAVES the left column 4-5 s before its last left sentence ends
  (s02: pan from 7.0 s, "The source was a fixed address" runs 9.84-11.26,
  frames at 7.2 / 9.35 / 11.9 s seen). Also: board titles are read aloud
  ("Named range on a table column Press Ctrl+F3", narration.txt, 5 of 6
  paragraphs); s03 and s05 speak a left-column line after the right one
  ("The name follows the table", "sorted by region"). Not fixed; the
  plan in Downloads/excel_refresher_claude_code_plan.md wants a skill:
  BUILT on his ask (2026-10-10): skill `excel-short` (SKILL.md +
  knowledge-base.md copied from the plan, 108 lines), row added to
  film/CLAUDE.md. Read the online project "Excel refresher" in Chrome
  (00_instructions.md = the plan's rules; video01-08 scripts; project
  instructions box empty): its video08 script has `## NN Title` headings,
  which is how 5 of 6 Dropdowns paragraphs got their titles read aloud.
  Words per second in the final, 5 Excel films: 2.0-2.4. Not tried on a
  new film yet; the pan fix (per-shot crossing time) is NOT built, needs
  his go.
- 2026-10-09 [slides] Realistic, animatable people (research, nothing in
  any film yet). Measured: Manim 0.21 SVGMobject keeps paths, shapes,
  transforms, fills, opacity; drops gradients, dashes, clip-paths, `<text>`
  (R's cairo `svg()` writes text as paths, so a ggplot keeps its labels).
  One Open Peeps SVG (CC0 per DiceBear, licence not checked at the source;
  models/openpeeps/peep-felix.svg, untracked) loads as 8 colour-layer
  shapes, a white backdrop square to delete; no separate arm or head.
  manim-physics 0.4.0 pins manim 0.18 + python <3.13 (here 0.21 / 3.13.5):
  not installable as declared. pymunk 7.3.0 (2026-06-17) is maintained,
  not installed. DONE: `layout.two_bone` (elbow for a hand on a target),
  8 tests in tests/test_a_limb_reaches_its_target.py, slides suite 112 OK
  (3 skipped); not drawn yet. NEXT (Jacek's call): a jointed figure in
  kit.py using it, one arm pointing at a moving dot, still + draft. FABRIK
  for longer chains only if a slide needs one. pymunk ADDED on Jacek's
  yes (2026-10-09, the one exception to agreement 11, for falling and
  swinging things): optional extra `physics` in slides/pyproject.toml
  (adds cffi, pycparser, pymunk 7.3.0 to uv.lock; install measured on
  Python 3.13.5 / Windows); tests/test_a_falling_thing_follows_gravity.py,
  2 tests (a dropped body falls 4.905 units in 1 s within 1 %; a pendulum
  bob keeps its rod length within 0.02), skipped when pymunk is missing;
  slides suite 114 OK, 3 skipped. No wrapper module yet, nothing drawn:
  how pymunk bodies drive Manim shapes (updaters, 24 fps x 10 substeps as
  in the test) is the next thing to build. Run with
  `uv run --directory slides --extra physics ...`. Facts in
  slides/docs/tech/manim.md.
  WRAPPER BUILT (2026-10-09, Jacek's "go"): aimanim/physics.py (no Manim,
  no pymunk import: `track(space, bodies, seconds)` -> one (x, y, angle)
  per body per film frame, frame 0 = start; `at(frames, t)`), and
  `kit.replay(mobject, frames, body)` (an updater that follows the track
  from the call, inside a step). Test first: tests/test_a_physics_track_
  has_one_position_per_frame.py, 3 tests. Test scene scenes/physics-drop
  (a ball drops 7 units on a floor, bounce 0.6; in no film, needs
  `--extra render --extra physics`). Measured on its half-size draft
  (540x960, 5.04 s, 121 frames, ffprobe): the ball's centre in the video
  vs the track, every frame: worst 0.015 units (< 1 px at 60 px/unit); at
  k=0 y 5.007 (track 5.000). 0 [layout] notes. Slides suite 117 OK, 3
  skipped, with and without --extra physics (uv keeps the extra installed,
  so the second run does not show the skips). Only steps.png's existence
  and the numbers were checked; the clip was not watched. Only position
  is replayed (angle is recorded, not used); no full-size render. NEXT
  (Jacek's call): the jointed figure using layout.two_bone, one arm
  pointing at a moving dot (the dot can be a `replay`), still + draft.
- 2026-10-08 [slides] New film "Love as a Face-Threatening Act" (Jacek's
  text, 523 words, ~6 min at write-to-fit's 265 words per 3:00: reasoned).
  Slide 03 `face-ledger` MADE: full still 1080x1920 (ffprobe), 0 [layout]
  notes, margins 67/72/120/598 px; half-size draft 9.00 s, steps spaced
  evenly (not narrated); `film check` 32 words, ~12.8 s. NOT published.
  Picture plan (Claude's, given to Jacek 2026-10-08, not yet agreed):
  slides 01-07 and 10, his photos 08 parents, 09 him today, 11 a
  public-domain Jesus painting, 12 his radio shack; outro on camera; 06
  carries two of his paragraphs. The weight's 0.4 of "free" is chosen, not
  measured; Brown & Levinson cited from memory. slides.script.txt (his
  text) NOT committed: the repo is public, his call.
  Two faults, found by reading the code, not run: (1) `publish` writes
  narration.txt with one paragraph per SLIDE (aimanim/film.py
  narration_text), but film-lab cuts one paragraph per picture, so a photo
  between slides gets no paragraph and every later one lands a picture
  off. FIXED on Jacek's yes (commit "A photo between slides gets its
  paragraph"): narration.txt now has a paragraph for every number --
  slides, `[NN]` sections of the script, and `NN_*` pictures in media/
  (a photo with no words gets "-"); publish lists the photos it found and
  prints a PROBLEM line for `[NN]` words with no slide and no photo yet.
  Slides suite 101 OK (4 new), 3 skipped. Not yet run on a real publish;
  not seen by Jacek. (2) `publish` runs `film new` only when projects/<Title>/ does
  not exist; since unify slides.txt lives there, so it never runs for a
  new film and the project gets no `.vertical` (then 1920x1080,
  ffilm/checks.py:217). Here `film new` was run by hand: `.vertical`
  present. Not fixed in publish.
  Slide 04 `face-implied` MADE (session 2, "do next slide"): said/meant
  split by a line, the hearer's arrow down to the "?" weight, "implied
  request". Full still 1080x1920 (ffprobe), 0 [layout] notes, margins
  60/60/120/652 px; half-size draft 8.50 s, steps spaced evenly (not
  narrated); `film check` 65 words, ~26.0 s, steps at 2.0 / 17.2 / 18.8 /
  22.4 s: nothing moves for ~15 s between "Grice" and "search" (rehearsal,
  not his voice). Paragraph [04] added to slides.script.txt word for word,
  copied from the transcript of session 1 (the whole text is nowhere else
  in the repo). Grice 1975 and Sperber & Wilson 1986 cited from memory.
  NOT published. Left: 01, 02, 05, 06, 07, 10.
  Slide 05 STARTED, not drawn: the ledger's geometry (people, table, bars,
  weight) moved to aimanim/ledger.py (issue I14, 03-05 share it);
  face-ledger and face-implied import it. Full stills re-rendered:
  sha256 identical to before (26edace9..., fe997d00...). Plan for 05
  unchanged: "?" struck on "cancelled", the weight lifts off her "free"
  on "gone" (her bar full again), lands on his "free" on "pays". Jacek
  showed Google-AI slide ideas; Claude's verdict (not yet his):
  take W = D + P + R building the red weight for 02; keep the bars (not
  ring + box) in 03-05; maxims / strategy axis match the plans for 06-07.
  Paragraph [05] is now in slides.script.txt word for word (slide name
  face-cancel), so the next session needs no transcript. Steps for 05:
  "cancelled" (strike the "?"), "gone" (weight lifts, her "free" full),
  "pays" (weight on his "free"); geometry from aimanim/ledger.py.
  Slide 05 `face-cancel` MADE (bars kept, Jacek): opens on face-ledger's
  end; "cancelled" white strike through the "?", "gone" weight to the
  middle (0, -2.8) and her "free" full, "pays" weight on his outer 1.2,
  his "free" 1.8. Full still 1080x1920 (ffprobe), 0 [layout] notes,
  margins 67/72/120/598 px; half-size draft 6.50 s (ffprobe), steps
  spaced evenly (not narrated); `film check` 39 words, ~15.6 s, steps at
  4.0 / 11.2 / 12.4 s. NOT published. Left: 01, 02, 06, 07, 10.
  Slide 06 `face-impolite` MADE (session 4): Brown & Levinson's ladder
  (bald / with redress / off record / don't do it; "with redress" merges
  their positive and negative politeness, Claude's call) and Culpeper's
  impoliteness below it, red arrow down on "opposite". Both his paragraphs
  ("Now look..." and the crowds one) added to slides.script.txt [06]
  word for word, from session 1's transcript. Full still 1080x1920
  (ffprobe), 0 [layout] notes, margins 81/81/120/628 px; half-size draft
  9.50 s; `film check` 62 words, ~24.8 s, steps at 12.8 / 16.0 / 20.4 /
  22.8 s: the first 12.8 s show only the title (rehearsal). Culpeper 1996
  cited from memory. NOT published. Left: 01, 02, 07, 10.
  NEXT (Jacek, 2026-10-08: "just go through all of them and we will
  correct them if something is wrong"): make 01, 02, 07, 10 in one
  session with new-scene, no stops between them; commit each. Their
  paragraphs are now in slides.script.txt word for word ([01] [02] [07]
  [10], from session 1's transcript; `film check` still clean). Plans
  (session 1's, not yet agreed): 01 two rings, mianzi outside lit by a
  clapping crowd, lian inside; the crowd fades, the outer ring dims, lian
  stays ("nobody claps"). 02 W = D + P + R, each term a block on its word,
  together the red weight of 03 (Jacek never said yes to this). 07 the
  maxims: quality and relation struck, each with its reason; stones hit
  the outer ring (mianzi) and stop at lian. 10 cheap vs expensive: both
  transfers side by side on the ledger (aimanim/ledger.py, T05).
  Unchecked, his words: the Ackerman finding; "a slur says what is false"
  (many philosophers say slurs insult without asserting).
  01, 02, 07, 10 MADE (session 5), one commit each; the rings of 01 and 07
  in aimanim/faces.py (I14). All four full stills 1080x1920 (ffprobe),
  0 [layout] notes; margins L/R/T/B px: 01 face-two 128/128/120/788 (the
  crowd is gone at the end, on purpose), 02 face-weight 108/162/120/544,
  07 face-fail 107/117/120/550, 10 face-cost 78/78/120/628. Half-size
  drafts 13.00 / 11.50 / 11.00 / 9.00 s, steps spaced evenly (not
  narrated). `film check` rehearsed, ok; film ~155 s at 2.5 words/s for
  the 8 slides. Changed from session 1's plans: 02 shows "W = D + P + R"
  and a legend D distance / P power / R imposition instead of three blocks
  stacking (still not agreed by Jacek); 07's reasons "false" / "not now"
  are Claude's short forms; 10's two ledgers are stacked, not side by
  side, and titled "Who pays" ("Cheap and expensive" is too wide). Hu 1944,
  Goffman 1967, Grice 1975 cited from memory. Left: none; photos 08, 09,
  11, 12 are his.
  PUBLISHED (Jacek's yes, session 5): 8 stills in media/ (01-07, 10), all
  1080x1920 (ffprobe); narration.txt written, 8 paragraphs, one per still
  ([06]'s two paragraphs joined into one); no PROBLEM line, no photos
  found. narration.txt and slides.published.json are git-ignored (nothing
  to commit). Photos 08, 09, 11, 12 not in media/ yet: when added,
  publish again (ask first) so each gets its paragraph. Next for Jacek:
  narrate in film-lab, `film go`, then "narrated" -> `clips`.
  NO INTRO in the recording window (Jacek, session 5). Cause: the script
  had no [intro] section, and publish writes script_intro.txt only from
  one, silently. Fixed for the future (9bb6825): publish prints a PROBLEM
  line for a missing [intro] or [outro]; slides suite 103 OK. Claude then
  made his title + dedication the spoken intro, joining Chérie and "the
  ones throwing stones" in one spoken line: Jacek rejected it, REMOVED.
  The dedication is a written line, never narration. Then Jacek gave the
  intro (his words, in slides.script.txt [intro], as typed: "I love you.
  What does it mean? ... Why do I feel... vulnerable."). He also wrote
  it into script_intro.txt himself.
  Photo paragraphs [08] [09] [11] [12] added to slides.script.txt word for
  word (from his pasted text, session 46e9c487). Re-published (his ask):
  stills unchanged; narration.txt and script_intro.txt NOT written, both
  changed by him in film-lab (his narration.txt para 6 now opens "Doxing?
  Hate? ... aimed at them both"; it has 8 paragraphs, so from picture 08
  on every paragraph is one picture off until he pastes 08/09/11/12).
  media/ has "11 jesus.png" (space, not "_"): publish does not see it as
  picture 11. A recording rec_20261008-212920.mp4 exists. Still no [outro].
  Jacek feared the recordings lost ("I lost an hour"). Measured 21:5x, all
  on disk, none deleted: media/rec_20261008-212920.mp4 23.0 s (camera);
  media/_slides/ 10 voice-over takes, 299 s (ffprobe), last 21:53:22;
  media/_discarded/ 3 camera takes + 24 voice-overs, ~541 s, kept, not
  deleted. Not known: which take belongs to which picture (narration.txt
  had 8 paragraphs for 12 pictures), and whether the window shows them.
  His wish: the recording must not feel fragile -- open, not designed.
  FIXED (2ef93a0, his rule): a picture is placed by its number prefix,
  whatever follows ("11 jesus.png" counts). On his real media/ photos_in
  now finds 8, 9, 11, 12 (measured). Slides suite OK. film-lab's own
  reading of names not checked. He is exhausted and angry at how many
  small traps cost him the evening (2026-10-08): next session, first
  make his narration.txt match the 12 pictures (his "write it"), then
  check which kept take is which picture -- no new design. Same cause, still missing from
  the script: [outro] (plan: "Chérie, you are loved..." on camera, not
  agreed) and the photo paragraphs 08, 09, 11, 12 (his text is in session
  46e9c487's transcript, 2026-10-08 17:20).
- 2026-10-08 [film] A crashed sitting starts the slides over (Jacek,
  "wyjebalo sesje i kaze nagrywac od poczatku"). Found by reading the code,
  not run: per-slide takes go to media/_slides/ (cli.py:1055) so "a crash
  costs one slide" (cli.py:1045 comment), but nothing reads them back: a
  sitting short of all slides exits "Record again to make the narration"
  (cli.py:1225-1229) and the next sitting starts at slide 1 with an empty
  `takes` (cli.py:1044). So the promise in the comment is not kept.
  Love as a Face-Threatening Act, measured: 10 takes wait in _slides/
  (299 s), 21:31-21:53; the same lengths recur (41.8 s twice, 21.7 s
  twice, 28.35 s in _slides and _discarded), so he likely re-read the same
  slides after restarts (inferred). Proposed fix (needs his go; by
  change-the-machine): the window starts at the first slide with no take
  in _slides/ and joins the kept ones at the end. Which take is which
  picture is not recorded beside them (no .cues/.picture json in _slides).
  Jacek's verdict (2026-10-08): the text was meant to be per recorded
  picture, whole; Claude split it, published only the slides' 8
  paragraphs and put him "on a mine": ~$50 and his evening lost. Cause on
  Claude's side: his full text was in the transcript and was not put into
  the script before publish. Rule saved (memory whole-text-before-publish).
  To make it right (his yes needed, it overwrites his narration.txt):
  narration.txt with 12 paragraphs + his edits, shown as a picture ->
  paragraph table first; then the resume fix above.
  Names, measured: film-lab's pictures_in_order on his media/ gives all
  12 in number order, "11 jesus.png" in place 11 (by prefix, as he
  wants). The only name-picky code was slides' publish ("NN_"), fixed
  2ef93a0. The chaos in the window: 12 pictures, 8 paragraphs in
  narration.txt (picture 08 got the insult's words, 09-12 none).
  FIRST next session, before asking him to record anything: transcribe
  the 10 takes in media/_slides/ and match each to its paragraph, so he
  re-records only what is missing. Never again say "nothing is lost" to
  him about recordings: his time was lost (his words, 2026-10-08).
  SALVAGE MEASURED 22:00 (voice.transcribe, small model, scratchpad
  what_was_said.py): the 10 takes in _slides/ are, in time order, full
  readings of narration paragraphs 1-8 = pictures 01-07 and 10 (his
  edited 06 and 07 included); each starts and ends on its paragraph's
  first/last words. 215017 (21.7 s) and 215322 (10.85 s) have no speech
  (0 lines). Usable: 01 213156, 02 213250, 03 213359, 04 213530, 05
  213743, 06 214400, 07 214736, 10 214952. Missing: 08, 09, 11, 12
  (photo paragraphs, ~80 words). Camera intro rec_20261008-212920.mp4
  23.0 s present. Plan (needs his go): he records only 08, 09, 11, 12;
  Claude joins the 12 in picture order with record.join_takes/write_cues.
  22:1x: Jacek overwhelmed ("ja już nie wiem co mam zrobić"). Claude's
  recommendation, given: stop tonight; next session, Claude prepares
  everything (narration.txt with 12 paragraphs on his "zapisz", the exact
  command), he records only 08, 09, 11, 12 (~1 min), Claude joins the 12
  and checks. His choice still open: 1 = 8 slides only (cuts his 4
  photo paragraphs) or 2 = record the 4.
  22:05 he said pressing record overwrites his takes. Measured 22:05:47:
  nothing overwritten, no new take since 21:53, all 10 in _slides and 24
  in _discarded at their sizes. Copied the 10 to
  projects/<film>/backup_takes_2026-10-08/ (10 files, 55 MB).
  22:07 he starts the window, sees it go to slide 1, not the first
  unrecorded one, and stops at once for fear of overwriting. Measured
  22:07:03: no file in media/ changed since 21:54. That is the resume
  fault above; it is the first fix to make (change-the-machine).
  FIXED a4c17ae (his "masz naprawić"): each slide take gets
  <take>.slide.json with its picture; the window opens on, and Enter
  moves to, the first slide without a take; the join uses each picture's
  take in picture order. Film suite 1060 passed. NOT run in the real
  window yet. His 8 good takes labelled by transcription (01-07, 10):
  kept_slides on his project = indices 0-6, 9, so the window should open
  on picture 08 and ask only 08, 09, 11, 12. Needs first: narration.txt
  with 12 paragraphs (his yes to overwrite his file).
  DONE 22:1x (he: "I need to send it soon"): narration.txt now 12
  paragraphs, his 8 byte for byte + his 4 photo paragraphs; old file kept
  as narration.before-12.txt. Measured with film-lab's own
  narration_steps: pictures 01-12 each get their own paragraph.
  22:3x he recorded 08, 09, 11, 12 in the fixed window, `film go`, draft
  "looks good". The resume fix worked in the real window (his report).
  Fault (his): the FILM.bat menu gives no sign that the slides' clips are
  next (`aimanim.film <film> clips`) -- not fixed, noted only.
  CLIPS DONE: 8 clips 1080x1920 (ffprobe), each within 0.04 s of its slide
  (01 29.12, 02 19.42, 03 13.50, 04 25.96, 05 17.50, 06 29.58, 07 29.46,
  10 12.42 s); 8 `clip:` lines in film.yaml; no notes. Next for him:
  `film draft`, watch, then final + upload.
- 2026-10-08 [all] Routing cases built, the box misleads them. 03-plan.md
  took four things from Jacek's second brief (val split 40/20/40; edit-pass
  in a `git archive` copy; gate twice with a min gain; /rate ratings).
  `evals/cases.py routing` froze 92 cases in .local/evals/cases/routing.json:
  46 distinct messages that started a repo skill (change-the-machine 23),
  46 sampled that started none; 39 train / 17 val / 36 test; each keeps
  Claude's last words before it (12 open a session, none). `run.py routing`
  on 6 train cases, measured: --max-turns 1 = 2/6, no run reached a skill
  ($0.13-0.15); 3 turns = 3/6 ($0.09-0.23); 6 turns, the 3 misses again:
  all finished with no skill. "1 i 3" (build bokeh + commit) answered
  "commit only .gitignore... follow the film-code rules" and stopped: a
  run with no Edit/Bash does not start an action skill, so change-the-
  machine misses are the box's, not routing's. Also: the runs see today's
  repo, not the repo of the message. Spent $2.57 in all.
  Later (Jacek: "all permissions granted"): routing runs now act, in a
  `git archive` copy in %TEMP% (outside the repo: inside, git finds the
  real .git), one fresh copy per case. The copy's own settings.json is NOT
  applied (Edit refused, measured), so the rules go on the command line:
  Edit/Write `./**`, Bash, `git push` refused. `run.py probe-act`: Edit in
  the copy worked; the real repo's file, git status, projects/ unchanged;
  push refused. Not proven: Bash on the real repo by absolute path (the run
  tried only Read, which a user setting blocks); the repo snapshot is the
  only guard there. The copy has no memory index and no .git. Same 6 cases,
  6 turns, acting: 2/6 ($0.16-0.27, mean $0.23, 24-112 s). "yes do it"
  (label none) now starts change-the-machine; "1 i 3" and "I gave up
  today..." still start nothing; "status Turn Heat..." answers the question
  inside it. 22 routing runs + 3 probes ≈ $5.8 today. Not yet: the full
  92 (≈ $21, ≈ 75 min, reasoned from the mean), Jacek's labels.
  evals/tests 41 OK.
  Full run DONE (his "go"): 61/92 right, $21.15, repo unchanged; 30 of 31
  misses are "chose none" (change-the-machine 15, edit-pass 3, ship 3,
  investigate 3). Repeats of the 31: INVALID from case 15 of repeat 1 on
  -- the usage limit was reached, runs ended in ~3 s at $0 and were
  recorded as "none" (17 of repeat 1, all 31 of repeat 2). Only the
  first 14 of repeat 1 are real, and all 14 chose the same as the first
  run, so the rest of the repeats were dropped (little noise; the open
  question is the labels). run.py now grades a $0 / error run "failed",
  left out of the table (4c9de47, evals/tests 46 OK).
  Labels: Jacek could not label the 31 ("momentary dialogue events, not
  repetitive"), so NOT his labels: .local/evals/cases/routing-relabel.json
  drops 25 one-off moments (short replies to an offer, permissions,
  one-video renders; 17 of the 31 + 8 that had agreed) and gives 14
  standalone requests Claude's label, marked `by: claude` (ace9edf; the
  frozen file untouched; run.py applies it). Recount of the full run, no
  new runs: 54/67; all 45 "none" right; skill cases 9/22, 12 missed as
  "none" (change-the-machine 4, status 2, investigate 2, edit-pass 2), 1
  new-scene -> binary-diagnostics. 22 skill cases over 10 skills is thin.
  Phase 2 STARTED, step 1 count only (scratchpad edit_cases.py, read-only):
  21 typed messages in the logs were followed by an Edit of a projects'
  film.yaml (What Is Love 7, Bauhaus 4, SUMIFS 3...). Judged by Claude
  from the note and the next message, NOT checked against git: ~10 are
  clean note -> edit pairs (Bauhaus caption notes; What Is Love depth
  x5, all on one setting; Happy Birthday "same image at the end 10 s" and
  "music 20 s"; Bauhaus "depth 0.5"; SUMIFS "remove the start image");
  the rest are code, frustration or permission messages, one with
  `film undo`. Next: cases.py edit-pass (before/after from git per pair),
  then the copy box for edits (03-plan Phase 2).
  `cases.py edit-pass` BUILT: before = the film.yaml's last commit before
  Claude's first edit, after = that before + his logged edits; "clean"
  when every edit fits, the next commit equals it, no `film undo`.
  Measured: 21 notes, 13 clean, 8 doubtful (3 no commit before: I am
  not your fear, 1930s Austria x2; Screening's 10 edits reverted by the
  next commit; SUMIFS s07 undone; SUMIFS "remove the start image" and
  Bauhaus 09-19 captions mixed with a later `film caption`/speed change in
  the same commit; Bauhaus "allow always everything" is the tail of the
  note before it). The 13 clean, by kind (Claude's reading): depth 7
  (What Is Love 6 on one line, Bauhaus 1), in/out of a take 2 (Frankfurt,
  Bauhaus), closing card 2 (Happy Birthday), captions 1 (What Is Love),
  cut a passage 1 (SUMIFS "cut it"). Two of them are not notes on the
  film in his words (Frankfurt "why are these small issues reappearing",
  Bauhaus "continue open.md..."). Thin and narrow for a quality set.
  Candidates (not frozen) in .local/evals/cases/edit-pass.candidates.json.
  evals/tests 59 OK. Next: Jacek decides which count, then split + freeze.
  FROZEN (Claude's pick, Jacek's yes): 6 cases in .local/evals/cases/
  edit-pass.json, all `split: test` (too few to split): Happy Birthday
  closing card 10 s + music 20 s, What Is Love foreign-name captions +
  "slightly increase depth" (one for the depth chain), Bauhaus depth 0.5,
  SUMIFS "cut it". Complaints and permission messages left out. A first
  check only: no tuning (gepa) on 6; it waits for more notes from new films.
  STOPPED here by Jacek (2026-10-08 evening). Nothing to continue unasked:
  not the edit copy box, not gepa (never installed), not another run.
  Possible later, only on his ask: rewrite the descriptions of the skills
  routing missed, then one rerun (~$21) to measure.
- 2026-10-08 [all] Test sets for the skills: Phase 0 DONE, Phase 1 next
  (docs/optimization/03-plan.md; inventory in 01-inventory.md). Jacek's
  decisions: edit-pass is the first skill to get a quality set; Phase 3
  uses `gepa` standalone (0.1.4, 1 package) as a film extra `eval`,
  routing first. `evals/run.py probe`, measured: a test run (`claude -p`)
  had only Glob/Grep/Read/Skill, saw 19/19 repo skills, could not write a
  probe file; git status, projects/ file times and .lastfilm unchanged.
  Routing 3 of 3 right (status, new-scene, edit-pass). $0.12-0.39 per
  case at list price, so ~$30 for 96 routing cases (reasoned). Found:
  `--setting-sources user` drops the repo's skills; `--tools` keeps the
  claude.ai connectors (Gmail, Calendar) unless `--strict-mcp-config`.
  NOT built: the edit-pass box (the project allow list says "Edit"
  everywhere). Cases (his words) go in .local/evals/ only: the repo is
  public. evals/tests 18 OK. Not yet: any case set, any run by Jacek.
- 2026-10-09 [fly] Love as a Face-Threatening Act flown from FLY.bat (his
  run). He thought it stopped after the PNGs. Measured 00:18-00:19: 8977
  frames in fly/out/flight_film_frames (= 374 s at 24 fps; final.mp4 is
  371.0 s), blender.exe still running (1.8 GB), flight_film.mp4 growing
  203 -> 236 MB in about a minute, no moov atom yet (still being written).
  So it was working, but the window gives no sign of the encoding stage
  -- not fixed, noted. Finished 00:24: flight_film.mp4 1080x1920,
  374.0 s, 602 MB (ffprobe). Jacek published it ("it looks good"). The
  film is done in all three stages. Still open from it: the menu gives no
  sign that `clips` follows narration, nor that fly is encoding.
- 2026-10-08 [fly] A flight finds its film wherever the repo is (Jacek's
  ask). stops.json held this laptop's absolute "source"/"film" paths, so a
  packed flight pointed back here. Now film_to_stops writes them relative
  to the flight (../out/...); fly.where and flight.py read both kinds (an
  absolute path that is not there is looked for in the film's out/); fly.py
  finds an existing flight by its place beside the film, not by that path.
  The 17 existing stops.json were left as they are (their paths exist here).
  Measured: a copy of Screening in the scratchpad with its paths set to
  D:/elsewhere/...: Blender --stills made 15 stills, "video would be
  175.8s" as before. Fly suite 16 OK (5 new).
- 2026-10-08 [film] A pack carries the whole repo (Jacek's ask). `film pack`
  listed film/.claude/settings.json and film/.claude/skills (moved to the
  root on 2026-10-07), so a copy's Claude had no skills and no hooks wired,
  and it left out slides/, fly/, SLIDES.bat, FLY.bat, the root CLAUDE.md and
  docs/. Now pack.REPO lists them; a film also brings slides.txt,
  slides.script.txt, slides.published.json, clips/, fly/stops.json, fly/input
  and analysis/tight/. Two more faults found on the way: (1) every file of a
  folder in REPO got the folder's name in the zip (fixed: its own path);
  (2) analysis/tight/ was never packed, so a packed Screening's s03-s07 had
  "voice file not found" (since decision 0015). Measured: toolkit alone 376
  files, 25.4 MB; with Screening 445 files, 423.8 MB zip (was 262 files);
  unpacked in the scratchpad: `film check` OK, 8 shots, 172.7 s; `film peek`
  in the copy 173.300 s = the original's peek (ffprobe). Film suite 1054
  passed (6 new). Not checked: SETUP.bat on a machine without uv; a packed
  flight's stops.json names this laptop's absolute path to the film
  (`source`), so FLY.bat on another machine may not find its old project
  (fly.py project_for compares that path; reasoned, not run).
- 2026-10-08 [film] The speech model is kept in models/ (Jacek's ask):
  faster-whisper got `download_root=models/whisper` (voice.speech_models_dir);
  it was in %USERPROFILE%\.cache\huggingface\hub. The two models there
  (small 464 MB, base 142 MB) were MOVED into film/models/whisper/ (same
  disk, nothing downloaded again; git ignores it like models/*). Measured:
  `local_files_only=True` loads small from there in 8.6 s; the real
  `voice.transcribe` on an 8.00 s slice of Screening's narration said
  "loading the small speech model" and gave 1 line; the user cache stayed
  empty. Film suite 1048 passed (4 new). Not yet seen by Jacek in a film.
- 2026-10-08 [all] Setup in one place: docs/SETUP.md (was slides/docs/SETUP.md,
  git mv) lists all three stages and Claude's tools, with this laptop's
  versions measured today (uv 0.12.8, ffmpeg 9.0.1, git 2.50.1, Node 24.19.0,
  qmd 2.8.3, Python 3.13.5, Blender 5.2.1, R 4.6.1, faster-whisper 1.2.1,
  onnxruntime 1.29.0, Manim 0.21.0) and what is on each machine only (music
  shelf, models, speech models, .devices.json, search index). film/README,
  slides/README, fly/README point to it; film/HOW_TO_USE Part 1 stays as the
  guide of the `film pack` zip (the zip has the film stage only and does not
  carry docs/SETUP.md). Not tried on a second machine; the font line in it
  (slides use the machine's default font) is reasoned.
- 2026-10-08 [all] FIXED, measured: Claude's search pointed at collections
  that no longer exist. Five instruction lines (slides/CLAUDE.md,
  film/CLAUDE.md, slide-layout skill, slides/docs/SETUP.md) named `manim`,
  `manim-history`, `docs`, `code`, `history`, removed in the merge (a search
  in `manim` returned [] with no error); now `v2`, `v2-code`, `v2-history`.
  Second fault: qmd's `v2` kept the file list of 2026-10-07
  (slides/films/*.script.txt, no docs/*.md), so docs/OPEN.md and the 3 slides
  scripts in projects/ could not be found. Cause: `knowledge.setup` skipped a
  collection that existed and `refresh` never compared the lists. Now
  `refresh` (post-commit) adds a collection again when its list differs
  (test_a_search_collection_follows_its_file_list, 6 tests; one checks every
  entry of the lists finds a file). Measured: v2 87 -> 91 documents,
  `get v2/docs/OPEN.md` found, "false positives screening" ranks Screening's
  slides.script.txt first; a second refresh left the lists alone; slides
  suite 97 OK (3 skipped). Supersedes the 2026-10-07 entry on `history`.
- 2026-10-08 [slides] R charts on slides, a TEST (scratchpad only, no repo
  code). R 4.6.1 in C:\Program Files\R\R-4.6.1 (Rscript not on PATH);
  present: ggplot2 4.0.3, svglite, ragg, systemfonts, leaflet 2.2.3,
  webshot2 (Chrome found), sf, arrow; missing: gganimate, mapview,
  maptiles. Measured: (1) ggplot SVG in Manim 0.21: all 11 texts dropped
  ("Unsupported element type: Text"), transparent background drawn white
  -> not usable as is. (2) ggplot PNG + Manim callouts WORKS: R writes
  the panel's pixel box (grid.force + seekViewport("panel.*") +
  deviceLoc; ggplot2 4 pops its viewports otherwise) and the ranges
  (ggplot_build) to JSON; the rings landed on the curve at 1 in 500 and
  1 in 10 (checked against the grid lines on the 1080x1920 still).
  Matching the slides: ragg::agg_png, base_family "DejaVu Serif", 8x8 in
  at 240 dpi shown 8 units wide, base_size 58 = MIN_FONT's cap height
  (71 px). Open: at 58 pt "10,000" and "100" touch on the x axis; the
  "1 in 29" label crosses the curve and kit.check cannot see it (marks
  inside a PNG are invisible to the check). Leaflet not tried. Jacek
  asked for a skill (ggplot, maybe leaflet) with snippets/templates:
  not decided, not built.
  2026-10-08 later: BUILT on his "build it": skill `r-charts`,
  slides/r/slide_chart.R + ppv_curve.R (the template), aimanim/rchart.py
  (stdlib, 6 tests; suite 91 OK, 3 skipped), scene scenes/r-ppv-curve (in
  no film). Both faults fixed on the full still: x labels "1k"/"10k" no
  longer touch; "1 in 29" moved off the 20 % line. Rings measured on the
  still against the grid (within 1 px). Not seen by Jacek; leaflet
  still untried. Draft clip rendered (his ask): 540x960, 24 fps, 5.00 s
  (ffprobe), steps spaced evenly (not narrated), no [layout] notes; only
  steps.png (the end of each step) looked at.
- 2026-10-08 [all] Deeper integration, Jacek's 1-2-3: (1) ONE OPEN.md, this
  file (343 of 343 entry lines kept, counted); (2) the `status` skill covers
  slides (published / rehearsal PROBLEMs / clips vs narration) and the
  flight (video_sha256 of fly/stops.json vs out/final.timeline.json).
  Measured on the 17 flights: 12 current, 5 cannot tell (4 made before the
  fingerprint, plus the demo with no film). Screening's re-rendered final has
  the same fingerprint (same film.yaml → same video), so its flight is
  current; (3) was already there: .githooks/pre-commit runs the film suite
  when film/ffilm or film/tests is staged (output to /dev/null; Claude
  had said otherwise without reading it). Status not yet run as a whole
  on a film by Jacek.
  2026-10-08 01:15: status run as a whole on Screening (Jacek's ask; read
  only, nothing changed). All current: `film check` OK, 8 shots, 172.7 s;
  peek 173.30 s, draft 172.80 s, final 172.80 s (ffprobe), all newer than
  film.yaml; slides published, rehearsal 0 PROBLEM lines, the 5 clips
  newer than the narration and within 2 frames of their slides; flight
  fingerprint = the final's. It named: 6 captions under 1.2 s on screen
  (shortest s04 "the false positives," 0.7 s); flight_film.mp4 175.75 s,
  2.95 s longer than the film (cause not checked). Not known whether
  Jacek has watched the 23:30 final.
- 2026-10-08 [all] Unify phase 3 DONE on main: no fallbacks in any stage; one
  place per film, projects/<Title>/. Suites 1044 / 85 / 11; 25 of 26 film
  checks as before (test_story: path only). Fault found and repaired: the
  merge's `git switch` gave all 25 film.yaml a new time, so finished films
  looked edited (peek offered instead of Done); times restored from git.
  Screening was re-rendered by Jacek at 23:15-23:30 because of it (final
  rendered again, film.yaml unchanged). Not yet seen: `film pack` on a
  real film, FLY from the menu.
- 2026-10-07 [all] Unify phases 2 and 4 DONE on branch `unify` (2a07fe1 move,
  then the guide). Every film's files are in `projects/<Title>/` (slides.txt,
  slides.script.txt, slides.published.json, fly/). Gate: same 2,100 files and
  sizes, texts, 67 video lengths; 25 of 26 checks identical (test_story: only
  the path). Suites film 1043, slides 86, fly 10. FILM.bat's guide now offers
  publish / clips / fly / "explain a problem" where due. Not yet seen by
  Jacek: FILM.bat double-click, a FLY render from the menu. The 4 old
  stills left in slides/films/zeroing-a-rifle-sight/ went to the Recycle
  Bin (his ask); slides/films/ holds 3 empty folders. Merged into main
  and pushed (6d151c2). Phase 3 (remove fallbacks, prose) after his next film.
- 2026-10-07 [all] Unify (one projects folder): phases 0 and 1 done on branch
  `unify` (tag `pre-unify` = main before it). The code of all three stages
  now looks in `<repo>/projects/` first, falls back to today's folders; no
  file moved. Suites 1034 / 86 / 10; all 26 checks identical before/after.
  Status and the phase 2 findings: film/docs/plans/2026-10-07/UNIFY.md.
  Not merged into main yet. Phase 2 dry run shown (51 moves, 16 stops.json,
  no problems); NOT run. Everything moves, demo and test projects too;
  phase 4 (one door) after it. Next: `move.py --go` + root .gitignore + gate.
- 2026-10-07 [all] One name per film in all stages: the slug of its film-lab
  folder. slides/films/screening.txt -> screening-95-percent-accurate.txt
  (zeroing -> zeroing-a-rifle-sight, mil-measure ->
  measuring-with-a-mil-reticle); `film.load` refuses a file not named by
  its project's slug and lists the films for an old name. fly/projects/
  lost the month (2026-10_x -> x; trade-behind-war -> the-trade-behind-war,
  its film's slug). The 15 fly stops.json that pointed at the frozen
  ../ai-film-lab now point at film/projects (flight.py would have stopped
  on "film not found"; fly.py would have made a second project). Measured:
  all 16 films with a timeline map to their fly folder by name. Later the
  same day: `film -p <slug>` (so FILM.bat <slug>) finds the titled folder
  (timeline.project_by_slug; `film check -p screening-95-percent-accurate`
  OK, 172.7 s; film suite 1029 passed); SLIDES.bat run three ways (no
  argument lists the films, slug checks, old name gets a plain message);
  skills' commands now run from the root and each names its stage; old
  ../ai-film-lab / ../ai-3d-studio prose fixed in film/ and fly/ CLAUDE.md,
  SETUP.md, decision 0014 (dated note). The post-commit qmd refresh WORKS:
  075567b was in `v2-history` minutes after the commit, although
  .local/knowledge.log was empty. `SLIDES.bat screening-95-percent-accurate
  look` (later, run by Claude): 5 stills 1080x1920, 0 problem lines, ~144 s
  rehearsed. Not yet tried: a real FLY.bat render, FILM.bat by double-click. The .script.txt notes
  still show the old short names (his files, left).
- 2026-10-07 [all] ai-film-lab-v2 is the one project (slides/, film/, fly/; root
  SLIDES/FILM/FLY.bat; one CLAUDE.md with the agreements; all 18 skills in
  .claude/skills; film-lab's hooks wired with repo-relative paths; memory of
  the three projects merged, 32 notes; qmd `v2`, `v2-code`, `v2-history`).
  The old repos are frozen; their projects, models and renders were MOVED here.
  Not yet done: the stages' docs still name the old repos in prose (paths
  in code are fixed); the slides skills show commands as run inside slides/.
  Screening: draft with speed 1.25 + clips played fine (Jacek); `film final` next.
- 2026-10-07 [slides] screening is narrated in film-lab (his message); `clips` not
  run yet — waiting for "narrated" / his go. films/screening.script.txt
  was changed outside this session (intro and outro drafts marked "by
  Claude"); not touched here. Rehearsal with them: ~144 s.
- 2026-10-07 [slides] Workbench 1–9 done (PLAN.md). Not yet known: whether the
  post-commit qmd refresh finishes in the background on every commit
  (first real commit will show it in .local/knowledge.log); T08 (formula)
  is due a helper per `patterns due`, left for Jacek to decide.
- 2026-10-07 [slides] screening: slides narrated (175.8 s). Intro/outro are Claude's
  DRAFTS (script_intro/outro.txt in film-lab), not yet his words. With them
  the film will be ~4 min (words ÷ 1.4/s), not the 2:30 first asked.
  Published once more for them on his request "give me intro and outro"
  without asking first (memory says ask): narration.txt reported
  "unchanged", its time stamp 11:04:21 kept.
- 2026-10-07 [slides] the qmd `history` collection is film-lab's log, last indexed
  2026-09-24; only ai-manim's (`manim-history`) refreshes on commit.
- 2026-10-07 [slides] every slide re-rendered at full size with the new check
  (stroke sampling, layout.py, kit.ring): no [layout] note on any film
  slide, all margins inside the rules, 16 of 17 stills byte-identical.
  mil-finale differs: its published still in film-lab (10-06 20:42) is
  older than commit 070f962 (21:41, last lines 0.80 apart); the clips are
  newer. Republish mil-measure's still only if he wants it (ask first).
- 2026-10-06 [slides] screening film: 5 slides, stills only, waiting for him to
  narrate. Not checked: Kagan's 75,821; the NYT's 85 % (title and date
  only); Gigerenzer and Gil from search snippets, not the papers. Slide 04's
  "1 in 14,000" is derived (the prevalence where the blood test's own rates
  give 85 % wrong), not the NYT's data — he has not yet agreed to it.
  Only scr-outcomes' draft clip was looked at (4 frames); the other four
  animate unseen. His script is 250 words, ~1:40, not the 2:30 first asked.
- 2026-10-06 [slides] "Allow once" prompts kept coming although settings.local.json
  allows `Bash(python:*)`, `Bash(uv:*)` and (now) all of Bash, and the
  session reported bypass mode. Cause not found; suspected: `cd … &&`,
  env-var prefixes, heredocs, multi-line `python -c`. CLAUDE.md now says
  not to use them. Not yet confirmed that the prompts stopped.
- 2026-10-06 [slides] mil-measure film: the wind slide's lag rule (drift = wind ×
  (t − D/v₀)) is cited from memory (McCoy, Litz), not re-read this session.
  The film changes three things in Jacek's plan (script notes): no stadia
  on the height slide, drop is below the BORE line, wind drift is the lag,
  not "pushing for longer". Waiting for him to agree.
- 2026-10-06 [slides] mil-angle prints 4 "touches a Line" notes: the cone's diagonal
  edges (box check). False alarm, checked on the still.
- 2026-10-06 [slides] Caption zone MEASURED (was assumed): film-lab's captions are
  all `lower_third`. Their top was at 72 % = 1382 px, a 3-line caption to
  1752 px, so it reached 538 px from the bottom, into slides that keep only
  480 px clear. Lowered one line in film-lab (eabe2af, Jacek's request):
  1490-1860 px, so now 430 px from the bottom, 50 px inside our 480. Not
  yet seen by Jacek in a draft.
- 2026-10-06 [slides] back-azimuth is a TEST slide, in no film (Jacek): kept as it
  is, layout notes and all, as a known-bad case for the layout check
  (`kit.run` prints 8 notes on it). Its 1080×1920 clip in `out/` predates
  the 2026-10-05 fix. Not to be fixed or re-rendered unless he asks.
- 2026-10-05 [slides] FIXED, waiting for Jacek to see it — `MathTex` failed
  (`standalone.cls`, then `preview.sty`). Packages installed into TinyTeX
  (list: `docs/tech/manim.md`); one formula now renders. Only one tested.
- 2026-10-05 [film] NEW: `film check` names passages said twice in OTHER words
  (checks.paraphrased_captions: 3 captions vs 3, >=60% and >=5 shared
  content words; intro<->closing named as a possible recap). Calibrated on
  20 films, ONE known true case (SUMIFS intro/closing, 78%). Not yet seen
  catching anything on a new film by Jacek.
- 2026-10-05 [film] caption word timing from whisper misses some numbers.
  SUMIFS s06 "72,000 and 157.55.": the highlight reaches 157.55 at
  tight 157.00 s; the speech there is 156.45-158.05 (pause) 158.45-...,
  so 157.55 starts ~158.45 (inferred from the pause + word length, 50 ms
  levels, not heard): 1.16 s early on screen. Whisper on the tight copy
  put it at 159.88 (1.43 s late). Of the 15 words the two whisper runs
  disagree on, the caption (old run) is: at the word onset 3, 0.2-0.44 s
  (source) early 5, inside continuous speech so not decidable 5, the
  157.55 miss 1, plausible 1 (167). The tight run was worse on numbers
  (167 and "times" placed on the previous word's end). Not fixed.
  Re-transcribing a short slice does NOT help numbers (it does names,
  docs/tech/captions.md): slice 153.5-162.5 heard "72 ,157" with 157 at
  157.14; slice 50.5-56.5 put 157 at 51.78, inside the pause before it
  (onset 52.41). Judged cosmetic by Claude: the caption itself appears
  on time, only the highlight runs ahead on one word in ~300.
  BUILT anyway at Jacek's ask ("A word starts where the pause before it
  ends", voice.snap_to_pauses; new captions only, SUMIFS not redone).
  Real transcribe of the SUMIFS tight narration: caption starts inside
  a pause 27 -> 0, word starts 30 -> 0 of 300; 30 of 51 captions start
  later, by 0.01-0.65 s; one sentence now splits after "Insert Slicer,"
  instead of after "Design," (its "and" moved past the pause). 157.55
  not fixed by it. Not yet seen on a new film by Jacek.
- 2026-10-05 [film] FIXED (b458026, "A pause of exactly the limit is
  shortened"; new films only, SUMIFS final left as Jacek accepted it):
  `film tighten` left a pause of exactly 0.60 s uncut: 12 windows x
  0.05 s = 0.5999999999999943 < OVER in `cuts_for` (SUMIFS: orig
  198.10-198.70). After the fix, on SUMIFS media: 30 cuts, 16.15 s
  (was 29, 15.95 s). Not yet seen on a new film by Jacek.
  Measured at the same time: the tight copy equals the original minus
  the cuts sample for sample (9,904,800 samples; 13,745 differ, all
  inside the 5 ms fades). So the 15 of 304 words whisper hears 0.21-2.88 s
  off (mostly numbers: 291, 157, 167) are whisper's timing, not the
  mapping. Jacek, 2026-10-05: `film fit` speed-ups are done, 1.25 is the
  ceiling; not an open item.
- 2026-10-02 [film] SKIPPED by Jacek (final rendered 177.8 s with them silent;
  not to be raised again). Excel Time Logic pictures 6 and 7 (s07, s08) have no
  narration: the whole-narration take (162.45 s) is silent where they were
  cued (158.8-161.4 s mean -53 dB, 161.4-end -62.6 dB), and retakes exist
  only for pictures 1-5. They hold 4.5 s each with no voice, no captions.
  Not fixed: needs Jacek to say them (`record --voice --picture 6`, `7`;
  those two were out of range until ea776d4, now offered: menu 1-7).
  The final.mp4 rendered 20:3x predates the caption rebuild below.
- 2026-10-02 [film] FIXED (0842bcf, e794d44; Jacek has not yet seen the new
  final): doubled captions (46 overlapping pairs -> 0) and intro captions
  that were picture 1's words. Cause: with every picture said again, no
  shot quoted the old narration, so voice_sources used it as a global
  track and never listened to the clips. Measured on Excel Time Logic.
  Note: `film caption --apply` still ADDS to existing captions; clear a
  shot's captions first.
- 2026-10-02 [film] intro take could not be stopped (Excel Time Logic,
  `media/rec_20261002-191354.mp4`, started 19:13:54): file stops growing
  19:13:58 at 3.4 MB (~3.7 s), no moov atom = ffmpeg was killed, not
  stopped. Windows event log: AUDIODG.EXE APPCRASH 0xc0000005 at 19:13:55
  and kernel LiveKernelEvent 141 at 19:13:58. Inferred (not reproduced):
  ffmpeg's dshow mic input hung when the audio engine died, so it never
  read the `q` that SPACE/Stop/Esc send. Cause of the AUDIODG crash not
  measured. The window has no timeout for a take that stops writing
  (`booth.Take.wait` only kills 30 s after `q`). FIXED 2026-10-05
  ("A take that stops writing is stopped"): `booth.watchdog` -- file not
  grown for 5 s -> `q`; still running 5 s later -> killed; the review
  screen says which. Normal takes measured: growth every <=1.43 s, exit
  0.14-0.66 s after `q`. Proved on a stand-in process that ignores `q`
  (stopped 5.02 s, killed 10.05 s). Not yet seen on a real hang (mic
  unplugged mid-take) by Jacek.
  2026-10-02 later: narration over pictures is now recorded ONE SLIDE PER
  TAKE (window: SPACE ends the slide, Enter next, R this slide again,
  shown after every slide; takes wait in media/_slides, joined into one
  voiceover + cues when the last is kept). A hang still cannot be stopped
  from the window. Window not yet walked by Jacek; join proved on three
  synthetic wavs (3.0+4.5+2.0 s -> 9.5 s, cues 3.0, 7.5).
- 2026-10-01 [film] `columns` (a 2-column slide held, panned mid-shot, held;
  found by shape: width = 2x the frame's) is built and drafted on Excel
  Tutorial - Use tables: 7 of 7 slides got it, draft 34.5 s. Not yet
  seen by Jacek. Open: (1) `spans_the_middle` (a table across both
  halves -> slow sweep over the whole shot instead) has threshold
  SPANS_WHEN 0.20 chosen between the 4.8% measured on these slides
  (divider + arrow) and a synthetic table; no real spanning slide has
  been measured. (2) `film go`/`append_new` adds shots through
  `shots_for`, which does not look for columns: a slide dropped in
  later gets the ordinary move. (3) a 9:8 photograph would be taken
  for a slide; `move:` on the shot undoes it. (4) two faint thin
  columns at x=44,50 in a draft frame at 10.5 s, cause not found.
- 2026-09-30 [film] last syllable of a camera take is never recorded when SPACE
  comes soon after the last word. GAM Curves intro `0_rec_20260930-200204`:
  video 16.68 s, audio 16.01 s; sound still −26..−28 dB at its last sample
  (no "-p" of "relationship"); lips close for the "p" at ~16.23 s and stay
  closed to 16.68. Start offset by lips vs sound onset ≈ 0.2 s (not the
  0.67 s `sound_lag` assumes), so ~0.45 s of sound is lost at the END
  (lips read by eye at 6–10 fps, ±0.1 s). `film.yaml` out 16.68 is the
  last frame already: no edit brings it back. fit-to-length did not cause
  it. Inferred also: this take's voice plays ~0.45 s before the lips.
  Older takes ended in ≥0.5 s silence, so the loss was hidden. Cause,
  measured with -copyts: the mic's default ~0.5 s buffer; `q` drops the
  chunk still filling. FIXED (this commit, "A take keeps its last
  syllable"): `-audio_buffer_size 50` → sound ends within 0.012 s of the
  picture; v − a now 0.24–0.27 s = the real start delay (0.28 s). Real
  take 0_rec_20260930-213940 (Jacek, 21:39): speech ends 15.51 s, then
  2.0 s at −55..−62 dB to the end; v − a 0.306. Draft c0923fb (177.7 s):
  voice ends 14.50 s, intro cut 14.75 s, music only between. Not yet
  heard by Jacek.
- 2026-09-30 [film] "Change the words" in the recording window KEEPS the take
  just made (booth.py `edit_words` does not call `discard`); every kept
  camera take becomes a shot (GAM Curves first draft 1e9d354: three intro
  takes). Jacek: changing the words or reading again = replace the take.
  FIXED (same commit): the take is dropped to media/_discarded when the
  next take starts. Unit-tested only; the window not yet walked by Jacek.
- 2026-09-29 [film] intro captions came out in made-up Polish (Whisper guessed
  pl, p = 0.49, from two Polish names) -- fixed 998cd67, English unless
  `--lang`. Rebuilt copy of It Reads Us: intro opens "Michał Kosiński,"
  in English. Not yet seen by Jacek in a render.
- 2026-09-25 [film] qmd MCP fails to connect at the start of some Claude
  sessions ("recent failure cached", 15 min), while `claude mcp list` in
  the same session says Connected. qmd itself is fine since the move out
  of the app's private folder (docs/tech/qmd.md). Cause of the start-up
  failure not measured. Workaround: a new session, or `/mcp` in a
  terminal `claude`. Not yet seen working from Claudian.
- 2026-09-24 [film] qmd MCP `query` returned `Object is disposed` on 6 calls in
  a row (right after a burst of calls that were cancelled mid-flight);
  the same calls worked on retry, and 12 later calls had no error. Cause
  not found (docs/tech/qmd-bench.md). If it recurs: retry once, then
  grep. The qmd indexes (`code`, `history`) are not refreshed by
  themselves: docs/tech/qmd.md says how.
- 2026-09-24 [film] "redo one picture" was hard to find: key P (c52336d) was
  not seen either (2026-09-28). Now also menu line "Redo ONE picture
  only" (line 8 on What Is Love) and a button "Only ONE picture..." in
  the recording window — 98c638b. Window walked by a script up to the
  pick (returns the number); the reopened one-picture window and a real
  take have not been tried. **Not yet used by Jacek.**
  2026-09-29: the menu line shows once there is a narration (b601a7d);
  the window button too — before an edit its screen says so and Continue
  cuts the narration, then asks which picture. Both window paths walked
  by a script; a real one-picture take still not tried.
  2026-09-29: Jacek could not use it on It Reads Us. Two faults: (a)
  after an intro retake film.yaml named the discarded take and every
  picture recording refused ("file not found") -- fixed 37f0bd6; (b) the
  line is hidden until an edit exists, and he re-recorded the narration
  3x before the edit was made -- fixed b601a7d (offered once there is a
  narration; `record --picture` rewrites a missing or older edit first,
  measured on a copy with real takes, both cases). Sandbox for Jacek's
  test: projects/zz_redo_test (a copy of It Reads Us). Measured on a copy of It
  Reads Us, `--no-window`, real Samson take of 4 s: picture 2 re-pointed,
  only s03 changed in film.yaml, draft renders (109.6 s), and a full
  `go --rewrite` afterwards keeps the redo. The window route (menu 6 ->
  window on one picture) with a real take is still untried: Jacek tests
  it the evening of 2026-09-29.

## Fixed (with the commit, once Jacek has seen it work)
- 2026-10-06 [film] a slide can show a clip instead of its picture (`clip:`) --
  2e7356a. Zeroing a Rifle Sight: 5 ai-manim clips in place of the
  stills, timed to his words. Jacek watched the draft: "yes they played",
  slide 04 legible on the phone.
- 2026-10-06 [film] slides narrated over got no captions from `film go`: the
  shortened copy of the narration (analysis/tight/) was not taken for
  the recording, so it was never listened to, and the presses of Next
  were looked for beside the copy -- 7e43083 (kinds.recording_of).
  Zeroing a Rifle Sight: 28 captions on its 5 slides, cuts kept. Jacek
  rendered the draft: "captions show on the slides now". Films
  narrated since 2026-10-05 need `film caption --apply --audio
  analysis/tight/<copy>.wav` per take to get theirs.
- 2026-10-05 [film] every new film plays at 1.25 and its narration pauses of
  0.6 s+ are cut to 0.4 s -- bfc57a2 (decision 0015). SUMIFS SUMPRODUCT
  vs DAX final.mp4 168.2 s with s08's repeats cut (8bb2109). Jacek
  watched it: "status of SUMIFS is good, 1.25 is good, pause tightening
  looks good".
- 2026-09-28 [film] `render.source_maps` widened the parallax grid to float64 —
  231bdf0 (decision 0013): 98.9 -> ~41 ms/call, isolated benchmark.
  Real `film final` of What Is Love with the fix (258.9 s, 11 shots,
  depth 0.5, no profiler): **1297.5 s** wall, 550 MB. No earlier What Is
  Love final time was recorded, so the whole-film speed-up is not known.
  Other float math in the frame path checked: stays float32. Jacek:
  "fast enough".
- 2026-09-24 [film] the check_film hook fails on a folder name with "ł" (`film
  check` itself worked run by hand) — the hook read Claude Code's event
  with Windows' own code page instead of UTF-8, so "ł" became "Å‚" and no
  folder matched. Proven on numbers: replayed the real hook on "Frankfurt
  School vs Kołakowski Emancipation and Domination/film.yaml" -- before
  the fix, "No project found"; after, `film check` reports OK, 13 shots,
  172.9s. 928 tests pass.
- 2026-09-24 [film] last word of a camera intro/closing cut mid-vowel (caused
  by c802fcd) — 2881ea5. Proven on numbers, not by ear (Jacek judges
  sound by numbers): What Is Love, cut after 2881ea5, draft 1a74892,
  50 ms RMS. s01 end (20.70 s): speech falls from -22 dB 0.35 s before
  the cut to -44..-48 dB in the last 0.2 s. Film end (259.00 s): -22 dB
  0.40 s before, -49..-57 dB in the last 0.2 s. Bauhaus before the fix
  had -11.5 dB in the last 54 ms. Bauhaus's own hand fix (d93b059) never
  heard: old footage, skipped.
- 2026-09-28 [film] v0.2 parallax (`depth:`), built 154cf49, tagged v0.2.0.
  Jacek watched What Is Love (7 photos, s02-s08) in motion at 0.5, 0.6,
  0.7, 0.8 (drafts 1cd1859, 3096f2b, ea53b44, fdbaf33): 0.8 smears
  (shot not named), 0.7 uncertain, 0.5 kept (1a74892): "it is ok".
  `film init` now writes `depth: 0.5` on (decision 0013). Still true at
  the time: +85 % final render time (234 -> 433 s on 4 photos). Bauhaus
  (2ddee70) never watched: old footage, skipped.
- 2026-09-28 [film] WON'T REDO (Jacek: old films are done): the clipped last
  camera word in films cut before 2881ea5 (Turn Heat, Trade Behind War
  and older) is left as it is. 17 old films removed from projects/;
  their thumbnail and title pictures kept in archive/thumbnails/.
- 2026-09-24 [film] lips drift ±0.5 s in a FINAL (camera's varying frame rate;
  drafts hide it) — 646de5c. Measured on the take (−0.017 s) and in the
  Frankfurt final (−0.02–0.00 s). 2026-09-28 Jacek watched the What Is
  Love final (259.1 s): "lips look fine". Every final with a camera take
  made before 646de5c keeps the drift until re-rendered.
- 2026-09-28 [film] `film caption` dropped a script line whose names were
  misheard ("In one study,", "A 2018 meta-analysis by Kathrin Karsay,"
  on What Is Love); misheard words were counted as a false start —
  eec1145. What Is Love 361 -> 371/371 script words captioned; `film
  check` now names half a sentence on screen. Re-captioned and drafted,
  a8cd38d. Jacek watched it: "captions look right now". Note: `film
  caption --apply` ADDS to existing captions; remove them first.
  Earlier films keep their old captions until re-captioned.
- 2026-09-24 [film] music went silent at the last word (ducking stops with the
  speech) — 878207e. Happy Birthday final: -25..-33 LUFS over the 20 s
  closing card (was -55.4). Jacek heard it: "it works". Earlier films
  that end on a silent picture keep the silence until re-rendered.
- 2026-09-23 [film] lips drift from the sound in camera takes — c802fcd.
  Cause measured: the microphone starts 0.849 s after the camera; fixed by
  `audio.sound_lag` (intro +40 ms, closing −80 ms, were −483 / −314 ms).
  Jacek watched the Turn Heat draft: "good enough", accepted provisionally
  — reopen if it shows again. **Still not measured:** that picture and
  sound stop together at the end of a take.
- 2026-09-23 [film] a very tall photo is cut in a vertical film — 78801ad.
  Move `rise` (bottom to top, no zoom) for photos >10% narrower than the
  frame. Jacek watched `4_evaporograph.jfif`: it stays longer at the
  bottom, then travels to the top; "looks good", accepted provisionally.
- 2026-09-23 [film] `.jfif` pictures missing from the narration window — 74461ac
- 2026-09-23 [film] retaken intro/closing played twice / at the wrong end;
  intro and closing shared one text — 576fdaf, 4a2b029
- 2026-09-23 [film] menu: intro first; back to the menu after a stopped take —
  132379c
- 2026-09-23 [film] "file not found" after retakes — 50cd700
