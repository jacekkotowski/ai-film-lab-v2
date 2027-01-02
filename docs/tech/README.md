# docs/tech — facts read from the web, kept so no session fetches them again

One file per library or API: the call, the version, the trap, where it was read
and when. Newest facts at the top of each file.

| file | what | used by |
|---|---|---|
| [map-data.md](map-data.md) | the world as data without a key: heights as tiles (Mapterhorn), buildings and ways (Overpass), places by name (Nominatim); their rules and credits; what photo-and-compass apps do | QuickSolid 0.12 |
| [phone-as-scanner.md](phone-as-scanner.md) | a phone without lidar measuring a room and its furniture: tilt and a typed wall, networks that name things (D-FINE, YOLO) and see depth, boxes from one photo; the measured errors | QuickSolid 0.16, 0.17 (2027-01-02) |
| [map-grids.md](map-grids.md) | one place in MGRS, UTM, System 1942, PL-1992 and the radio locator: the numbers of each, the datum shifts, the traps, checked against PROJ; where bearings meet and how sure that is | QuickSolid 0.15 |
| [skyline-matching.md](skyline-matching.md) | finding the map's skyline in a camera's picture, to put a compass right: how, the traps, measured on drawn and real pictures; closer, and by the roofs where houses hide it | QuickSolid 0.14, 0.18 |
| [android-camera-behind.md](android-camera-behind.md) | the camera's live picture behind a drawing in a WebView: permission, which camera, its angle of view, the lean | QuickSolid 0.13 |
| [height-files.md](height-files.md) | free heights of Poland: where, the .asc format and its two headers, coordinates, errors | QuickSolid 0.5 |
| [shooting-stage.md](shooting-stage.md) | sizes of IPSC targets, zones, poppers, plates, walls and fault lines, with the rule each comes from; what is reasoned | QuickSolid 0.4 |
| [touch-3d.md](touch-3d.md) | drawing in 3D with a finger (rings, loupe, handles), how exact a length from one photo is, a step file rebuilt in Blender | plan 2027-01-01 (quick 3D), nothing built |
| [manifold-3d.md](manifold-3d.md) | solids in a web page (extrude, drill, join): sizes, times, traps; which 3D apps Android has; free elevation of Poland; language models that run on a phone | plan 2027-01-01 (quick 3D), nothing built |
| [code-templates.md](code-templates.md) | one idea in R, SQL, Excel, DAX, Python and JavaScript: how names are quoted, what Excel stores, what DAX asks for; how the templates are run for real | QuickFilm 0.63 (the library's code) |
| [android-gallery.md](android-gallery.md) | when Android's gallery does not take a finished film: 32 files of one name, a file that is gone but still on its list, a full phone | QuickFilm 0.62 (a finished film is never lost) |
| [android-webview.md](android-webview.md) | why an app with a WebView vanishes without a crash: the emoji font of Google Play Services (WebView 113, not 158), the page's process taken for memory; in an emulator: what to switch off, a notification that takes the taps, why the emulator program died (`-gpu`), asking the page itself, its old browser on the PC | QuickFilm 0.59-0.62 (their emulator tests) |
| [android-microphone.md](android-microphone.md) | `AudioRecord` starts with zeros or a fade-in: what that does to a chain that learns the room, and how QuickFilm passes over it | QuickFilm 0.61 (reading in one go) |
| [gemini-api.md](gemini-api.md) | Gemini generateContent with a schema: "too many states" (400), 503 high demand, models compared on his paste; the live test tool | QuickFilm 0.45-0.49 (Write, Cut, Slides) |
| [whisper-onnx.md](whisper-onnx.md) | Whisper tiny/base as int8 ONNX in a web page, by hand: files, inputs, mel, BPE, cross-attention word times; measured on the PC | QuickFilm 0.29 (Whisper step 0) |
| [android-facedetector.md](android-facedetector.md) | `android.media.FaceDetector`: faces in a photo with no library | QuickFilm 0.31 (photo focus) |
| [opencv-find-focus.md](opencv-find-focus.md) | the desktop's `find_focus` (grey, Laplacian ksize 3, Gaussian kernel size, percentile) redone in Java, checked to 6 decimals | QuickFilm 0.31 (photo focus) |
