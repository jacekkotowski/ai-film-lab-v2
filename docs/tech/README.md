# docs/tech — facts read from the web, kept so no session fetches them again

One file per library or API: the call, the version, the trap, where it was read
and when. Newest facts at the top of each file.

| file | what | used by |
|---|---|---|
| [whisper-onnx.md](whisper-onnx.md) | Whisper tiny/base as int8 ONNX in a web page, by hand: files, inputs, mel, BPE, cross-attention word times; measured on the PC | QuickFilm 0.29 (Whisper step 0) |
| [android-facedetector.md](android-facedetector.md) | `android.media.FaceDetector`: faces in a photo with no library | QuickFilm 0.31 (photo focus) |
| [opencv-find-focus.md](opencv-find-focus.md) | the desktop's `find_focus` (grey, Laplacian ksize 3, Gaussian kernel size, percentile) redone in Java, checked to 6 decimals | QuickFilm 0.31 (photo focus) |
| [android-layout-on-pc.md](android-layout-on-pc.md) | a real Android layout (a widget) drawn and measured on the PC: Robolectric with native graphics, without Gradle, SDK or emulator; versions and traps | Little Kanban 0.7 (widget) |
| [android-exact-alarm.md](android-exact-alarm.md) | an alarm that rings on time: the call, the permissions, how to check it, Xiaomi's settings; a running timer on the Android 16 lock screen (Live Update) | Little Kanban 0.7 (timer) |
