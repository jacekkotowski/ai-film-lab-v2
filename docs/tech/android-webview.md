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
- In a test, on an emulator only (userdebug), before the app starts:
  `adb shell "echo '_ --disable-features=GMSCoreEmoji' > /data/local/tmp/webview-command-line"` (the first word is ignored).
- What an app holds: `adb shell dumpsys activity providers`, the lines `-> <pid>:<package>` under a ContentProviderRecord.

## 2. The page's own process can be taken, and by default the app goes with it

- The page runs in a process of its own. Android may end it for its memory, or it crashes. Unless the app's `WebViewClient`
  overrides `onRenderProcessGone()` (API 26) and returns true, Android ends the app too, without a word to the user
  (https://developer.android.com/develop/ui/views/layout/webapps/managing-webview#termination-handle).
- The app must then drop that WebView, make a new one and load its page again. To test: `loadUrl("chrome://crash")`.
- `setRendererPriorityPolicy`: by default the page's process is as important as the app's own.
- **QuickFilm does not override it** (MainActivity's `Client`, 0.59). Seen in the emulator: 3 of the 11 tries that got to
  Make film ended with the app gone while Whisper timed the words (0.47 twice, 0.56 once). The reason was not logged
  then: memory, or part 1. From 0.59 smoke.sh prints it.
