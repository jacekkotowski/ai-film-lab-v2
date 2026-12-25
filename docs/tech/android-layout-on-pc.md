# Android layouts drawn on the PC (Robolectric, native graphics)

Measured 2026-12-25 in a cloud session with no Android SDK and no emulator:
the real `widget_next.xml` of Little Kanban, through its own
`NextWidget.views` and `RemoteViews.apply`, inflated, measured, laid out and
saved as PNG by Android 15's own code with Roboto. 54 pictures take 12 s; the
pictures and a sweep of 4,200 sizes together 42 s. It shows what a drawing in
HTML only guesses: cut lines, how many letters of a title are seen, fallback
fonts.

## What it needs (no Gradle, nothing in the app's repository)

- `org.robolectric:robolectric:4.16` + `junit:junit:4.13.2` with
  `mvn dependency:copy-dependencies` (36 files, 189 MB).
- `android-all-instrumented-15-robolectric-13954326-i7.jar` (200 MB) in a
  folder of its own; run with `-Drobolectric.offline=true
  -Drobolectric.dependency.dir=<folder>` and `@Config(sdk = 35)`.
- aapt2 without the SDK: `com/android/tools/build/aapt2/8.13.2-14304508/`
  `aapt2-8.13.2-14304508-linux.jar` on dl.google.com/dl/android/maven2 (the
  binary is inside the jar). `aapt2 compile --dir app/res`, then `aapt2 link -I
  android-all.jar --manifest ... --target-sdk-version 35`.
- On the classpath a file `com/android/tools/test_config.properties` with
  `android_merged_manifest`, `android_resource_apk` (the linked apk) and
  `android_custom_package`.
- The test class: `@RunWith(RobolectricTestRunner.class)
  @GraphicsMode(GraphicsMode.Mode.NATIVE)`; light, dark and font size through
  `createConfigurationContext` (`uiMode`, `fontScale`); then
  `measure(EXACTLY)`, `layout`, `draw(new Canvas(bitmap))`, `bitmap.compress`.

## Traps

- Maven Central answered 404 with one byte and `retry-after: 59455` to every
  request (a limit on the address, not a missing file). Google's public mirror
  has the same files:
  `https://maven-central.storage-download.googleapis.com/maven2`.
- Two dependencies are `.aar` files (androidx.test monitor,
  espresso-idling-resource): take `classes.jar` out of them, or it stops with
  `NoClassDefFoundError: androidx/test/platform/app/InstrumentationRegistry`.
- `android-all.jar` must be last on the classpath, or JUnit cannot load a class
  that names an Android type.
- "→" and emoji come from a fallback font and make their line higher (22 dp
  instead of 19 at 16 sp): `android:fallbackLineSpacing="false"` (API 28).
- `Chronometer` breaks "14:48" into two lines when it is too wide; `maxLines="1"`
  then shows only the first part.
- It is not a launcher: which size a real one reports
  (`OPTION_APPWIDGET_MIN_WIDTH`, `OPTION_APPWIDGET_MAX_HEIGHT` for an upright
  phone) is not tested by this.

## Used

Little Kanban 0.7.0-beta2 (`WidgetModel.fit`, PLAN.md 18.8): texts cut in 4,200
layouts 1,315 -> 0.
