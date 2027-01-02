# The camera's live picture behind a drawing (Android WebView)

Used by QuickSolid 0.13 (`apk-quicksolid`: `through()` in app.js, `Lens.java`). Read 2027-01-02.

- **In the page:** `<video muted playsinline>` + `getUserMedia({video: {facingMode: {ideal: 'environment'}}})` under a WebGL
  canvas with `alpha: true`. The app needs the CAMERA permission AND must answer `WebChromeClient.onPermissionRequest`;
  grant only `RESOURCE_VIDEO_CAPTURE`, never `getResources()` as a whole (Android's own page: "This is wrong!!!").
- **Which camera:** ask about the lens AFTER the stream is open, by the number in its track's label (`camera2 0, facing back`):
  the first back camera in Java's list was 1 in the emulator while the page showed 0 (run 53289631497). That number is an id of `getCameraIdList` or, when there is none such, the place
  in that list: in run 53290768454 the page said 0 and the list held only "1".
- **Angle of view:** 2 atan(sensor width / 2 f) from `SENSOR_INFO_PHYSICAL_SIZE` and `LENS_INFO_AVAILABLE_FOCAL_LENGTHS`, the
  width times active array / pixel array (Eddy Talvala, stackoverflow 39965408). Right for a 4:3 picture; 16:9 loses
  height, not width. A phone that stabilises its video crops more: not measured.
- **Lean:** from the rotation matrix, atan2(r[6], r[7]), less `screen.orientation.angle`.
- **Blending:** `blendFuncSeparate(SRC_ALPHA, ONE_MINUS_SRC_ALPHA, ONE, ONE_MINUS_SRC_ALPHA)`, else the page's alpha is wrong;
  depth first without colour, else hills show through hills.
- **Tests:** Chrome `--use-fake-device-for-media-stream --use-fake-ui-for-media-stream`; emulator `-camera-back emulated`.
