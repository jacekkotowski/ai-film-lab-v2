# android.media.FaceDetector

Read 2026-12-17 from the Android API reference
(https://developer.android.com/reference/android/media/FaceDetector, via the
developer.android.com API index): added in API level 1, **not deprecated**
(deprecated_in_api_level: none, 0 deprecated members). So it exists on
QuickFilm's minSdk 29 .. target 36 with nothing added to the APK.

## The call

```java
FaceDetector fd = new FaceDetector(width, height, maxFaces);
FaceDetector.Face[] faces = new FaceDetector.Face[maxFaces];
int n = fd.findFaces(bitmap, faces);   // faces[0..n-1]
// each Face: getMidPoint(PointF) = between the eyes, eyesDistance(), confidence()
```

## Traps (from the reference and common use; NOT yet measured on his phone)

- The bitmap must be `Bitmap.Config.RGB_565`; another config finds nothing.
- The width should be even.
- It finds frontal faces only, and returns eyes, not a box. The desktop
  (`film/ffilm/ingest.py` `find_focus`) aims at the face box's upper third,
  which is about the eye line, so the eye midpoint is the same focus.
- Run it on a small copy (the desktop resizes to 900 px wide) off the UI thread.

## Used (2026-12-18)

QuickFilm 0.31 (apk-quickfilm d9d298d, `Maker.focusOf`): the photo scaled to
at most 900 wide with the width made even (`Bitmap.createScaledBitmap`, then
`copy(RGB_565)`), `new FaceDetector(w, h, 8)`; the face with the largest
`eyesDistance()` wins, its `getMidPoint` is the focus (`Focus.fromFaces`). No
face -> the desktop's detail energy (`Focus.detail`, see opencv-find-focus.md).
Compiled by CI; NOT run on a phone yet (no face found or wrong point would show
only in his films and in logcat `QF focus`).
