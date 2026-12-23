# docs/tech — facts read from the web, kept so no session fetches them again

One file per library or API: the call, the version, the trap, where it was read
and when. Newest facts at the top of each file.

| file | what | used by |
|---|---|---|
| [whisper-onnx.md](whisper-onnx.md) | Whisper tiny/base as int8 ONNX in a web page, by hand: files, inputs, mel, BPE, cross-attention word times; measured on the PC | QuickFilm 0.29 (Whisper step 0) |
| [android-facedetector.md](android-facedetector.md) | `android.media.FaceDetector`: faces in a photo with no library | QuickFilm 0.31 (photo focus) |
| [opencv-find-focus.md](opencv-find-focus.md) | the desktop's `find_focus` (grey, Laplacian ksize 3, Gaussian kernel size, percentile) redone in Java, checked to 6 decimals | QuickFilm 0.31 (photo focus) |
| [gemini-embedding.md](gemini-embedding.md) | Gemini embeddings: price (free tier lets Google use the text), limits, the call, the cut-offs measured on news | Stash Reader 1.24 (search by meaning) |
