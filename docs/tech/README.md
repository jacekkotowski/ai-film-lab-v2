# docs/tech — facts read from the web, kept so no session fetches them again

One file per library or API: the call, the version, the trap, where it was read
and when. Newest facts at the top of each file.

| file | what | used by |
|---|---|---|
| [code-templates.md](code-templates.md) | one idea in R, SQL, Excel, DAX, Python and JavaScript: how names are quoted, what Excel stores, what DAX asks for; how the templates are run for real | QuickFilm 0.63 (the library's code) |
| [android-gallery.md](android-gallery.md) | when Android's gallery does not take a finished film: 32 files of one name, a file that is gone but still on its list, a full phone | QuickFilm 0.62 (a finished film is never lost) |
| [android-webview.md](android-webview.md) | why an app with a WebView vanishes without a crash: the emoji font of Google Play Services (WebView 113, not 158), the page's process taken for memory; in an emulator: what to switch off, a notification that takes the taps, why the emulator program died (`-gpu`), asking the page itself, its old browser on the PC | QuickFilm 0.59-0.62 (their emulator tests) |
| [android-microphone.md](android-microphone.md) | `AudioRecord` starts with zeros or a fade-in: what that does to a chain that learns the room, and how QuickFilm passes over it; which microphone Android takes when a USB one is plugged in | QuickFilm 0.61 (reading in one go) |
| [youtube-text.md](youtube-text.md) | YouTube's limits for a title and a description, its hashtag rules, and that links under a Short are not clickable | QuickFilm 0.75 (☢️ YouTube text) |
| [gemini-api.md](gemini-api.md) | Gemini generateContent with a schema: "too many states" (400), 503 high demand, models compared on his paste and on six topics; the "latest" names; the live test tool | QuickFilm 0.45-0.49 (Write, Cut, Slides) |
| [whisper-onnx.md](whisper-onnx.md) | Whisper tiny/base as int8 ONNX in a web page, by hand: files, inputs, mel, BPE, cross-attention word times; measured on the PC | QuickFilm 0.29 (Whisper step 0) |
| [android-facedetector.md](android-facedetector.md) | `android.media.FaceDetector`: faces in a photo with no library | QuickFilm 0.31 (photo focus) |
| [opencv-find-focus.md](opencv-find-focus.md) | the desktop's `find_focus` (grey, Laplacian ksize 3, Gaussian kernel size, percentile) redone in Java, checked to 6 decimals | QuickFilm 0.31 (photo focus) |
