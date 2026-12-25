# Android WebView: when the app dies with something else

Read 2026-12-24/25: Chromium's source (chromium.googlesource.com) at tags 113.0.5672.136 and 158.0.8127.125, Android's
guide "Manage WebView objects", WebView's `commandline-flags.md`. His phone had WebView 158 on 2026-12-06 (step 0).
Newest stable for Android on 2026-12-24: 160.0.8195.60 (chromiumdash).

## 1. An emoji on the page ties the app to Google Play Services (old WebViews)

- A page that shows an emoji (our ☢️) gets the font "Noto Color Emoji Compat" from Google Play Services, through its
  FontsProvider, when the phone's own emoji font is Noto (`font_cache_android.cc`, feature `GMSCoreEmoji`, on by default;
  another maker's emoji font is left alone).
- **Trap:** WebView 113 never closes the file it got (`AndroidFontLookupImpl.java`, `tryFetchFont`). Android ends every
  app that still holds a file of a provider whose process ends. Play Services restarts itself (an update; a fresh
  emulator a minute after its start), and the app is gone: no crash report, only this in the events log:
  `am_kill : [0,3502,pl.quickfilm,0,depends on provider com.google.android.gms/.fonts.provider.FontsProvider in dying proc
  com.google.android.gms.persistent ...]`. Another Chromium app had the same line: https://github.com/bromite/bromite/issues/2156
- WebView 158 copies the file and closes the original ("Duplicate the ParcelFileDescriptor and close the original"), so by
  its source his phone is not affected. Not looked up: the version between 113 and 158 that began it.
- In a test, on an emulator only (userdebug), WebView can be given flags before the app starts:
  `adb shell "echo '_ --disable-features=GMSCoreEmoji' > /data/local/tmp/webview-command-line"` (the first word is ignored).
  **This one did not help**: with it both tries of QuickFilm 0.59's run still held the font file (WebView 113, API 34 image).
- What helps there: Play Services turned off, `adb shell pm disable-user --user 0 com.google.android.gms` (an app that needs
  nothing of it). **Trap (measured 2026-12-25, runs 51739296659 and 51739906898):** Android then shows a notification that
  pops up over the top of the screen and takes every tap there (window `NotificationShade`, `[16,0][304,169]` of 320 x 640);
  the page gets no touch at all. So first: `adb shell settings put global heads_up_notifications_enabled 0`.
- What an app holds: `adb shell dumpsys activity providers`, the lines `-> <pid>:<package>` under a ContentProviderRecord.

## 2. The page's own process can be taken, and by default the app goes with it

- The page runs in a process of its own. Android may end it for its memory, or it crashes. Unless the app's `WebViewClient`
  overrides `onRenderProcessGone()` (API 26) and returns true, Android ends the app too, without a word to the user
  (https://developer.android.com/develop/ui/views/layout/webapps/managing-webview#termination-handle).
- The app must then drop that WebView, make a new one and load its page again. To test: `loadUrl("chrome://crash")`.
- `setRendererPriorityPolicy`: by default the page's process is as important as the app's own.
- QuickFilm overrides it from 0.60 on (MainActivity's `Client`; `pageLost()` tells the page opened again, once). Until
  0.59, 3 of the 11 emulator tries that got to Make film ended with the app gone while Whisper timed the words (0.47 twice,
  0.56 once). The reason was not logged then: memory, or part 1. From 0.59 smoke.sh prints it.
- Seen with its reason (2026-12-25, run 51747764985, try 2; emulator with 2560 MB, Android's own video decoder): "Android took
  it for its memory, while words ..." as Whisper timed the words; the app stayed and the page came back and said so. A
  test that waits for the film must tap Make film again then, as the page asks him to. Emulator memory: `ram-size: 4096M`
  in the action `reactivecircus/android-emulator-runner` (it writes `hw.ramSize`).

## 3. Finding out what a page does in the emulator (2026-12-25)

- **Ask the page itself** over the WebView's DevTools: `tests/page.py PORT js "<JavaScript>"` in `apk-quickfilm` (needs
  `WebView.setWebContentsDebuggingEnabled(true)`, `adb forward tcp:9333 localabstract:webview_devtools_remote_<pid>`,
  Python's standard library only). `document.hasFocus()` is false there although taps work.
- **uiautomator's list is not the page**: a line of text can be on the page and not in its dump ("No films yet" never was;
  a new text field was missing in 6 of 19 tries). Something missing in the dump proves nothing about the page.
- **A tap that does nothing**: `adb shell dumpsys input`, the list "Windows:" under "Input Dispatcher State". It is in order
  from the top; what stands above the app's window with a `touchableRegion` takes the taps there. smoke.sh's `over` prints it.
- **The emulator program itself died while a video played: the cause was `-gpu swiftshader_indirect`** (15 of 108 tries from
  2026-12-08 to 0.61; version 37.3.10): "adb: device 'emulator-5554' not found", nothing in Android's log, no crash report.
  Trial of 2026-12-25 (run 51755239580, six settings, three emulators each, the whole test up to three times in each):
  `swiftshader_indirect` 7 of 9 emulators died, mostly as the second take's video began; `software`, `swangle`, `lavapipe`
  none of 9 in 27 rounds. Again with `-gpu software` alone (run 51781342782): 6 emulators, 12 rounds, none died. So **`-gpu software`**
  (from 0.62). `swiftshader_indirect` is outdated since emulator 36.4.9
  (https://developer.android.com/studio/run/emulator-acceleration, https://developer.android.com/studio/releases/emulator).
  Not the cause: the emulator's own H.264 decoder (3 of 3 died with it, 4 of 6 without it, `-feature -HardwareDecoder`: 0.61's
  cure was none).
- **ffmpeg: "non monotonically increasing dts"** while it decodes a take is only its rounding of a camera's uneven times to
  whole frames. `-enc_time_base -1` keeps the file's own clock, and the line is gone.
- **adb hangs when the emulator is gone**: `adb logcat -d` prints "- waiting for device -" and waits for ever; `adb shell`
  fails at once. So: a time limit on every call, and ask whether the emulator is still there when the limit was reached.
- **The emulator's old browser on the PC**: the API 34 image has WebView 113. Chrome for Testing 113.0.5672.63 runs the same
  page tests here: https://storage.googleapis.com/chrome-for-testing-public/113.0.5672.63/linux64/chrome-linux64.zip , then
  `CHROME=<its chrome> node tests/js/<test>.js` (it needs `--no-first-run`). A failure in the emulator that does not come in
  this browser is not the page's.
