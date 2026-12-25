# Android: an alarm that rings on time

Read 2026-12-24/25: https://developer.android.com/develop/background-work/services/alarms/schedule
and https://developer.android.com/about/versions/14/changes/schedule-exact-alarms

- `setAndAllowWhileIdle` and the other inexact calls may come "within one hour
  of the supplied trigger time". With the phone locked a 20 minute timer can so
  ring as 40. For a time a person waits for: `setExactAndAllowWhileIdle`.
- Permission: `USE_EXACT_ALARM` (Android 13 and newer; given at install, nothing
  is asked) and `SCHEDULE_EXACT_ALARM` with `maxSdkVersion="32"` for Android 12.
  On Google Play `USE_EXACT_ALARM` is only for apps whose core function needs it
  (calendars, alarm clocks are named).
- Check without waiting: `adb shell dumpsys alarm` shows `window=0
  exactAllowReason=policy_permission` for an exact one (measured, API 34).
- Check by waiting, in deep sleep (Doze): on an emulator `dumpsys deviceidle
  force-idle` answers "Unable to go deep idle; not enabled" and the phone stays
  awake, so a bell on time proves nothing. First `dumpsys deviceidle enable
  all`, then `force-idle deep`, and read `dumpsys deviceidle get deep` before
  and after (IDLE = asleep). Measured so
  2026-12-25: a 5 minute alarm came 2 s after its time on Android 14 and on
  Android 16 (looked for every 2 to 3 s).
- Xiaomi (HyperOS, MIUI) stops apps in the background whatever the alarm type:
  Autostart on, Battery saver "No restrictions" (https://dontkillmyapp.com/xiaomi).
  There is no public way for an app to ask for Autostart. NOT measured on his
  phone.

## Used

Little Kanban 0.7.0-beta2 (`TimerAlarm.set`, PLAN.md 18.3).

## A running timer on the lock screen (not built; for the proposal in PLAN.md 18.5)

Read 2026-12-25: https://developer.android.com/develop/ui/views/notifications/live-update
Android 16 "Live Update": a notification for something ongoing, started by the
user and time-sensitive; it stands at the top of the notification drawer and of
the lock screen and as a chip in the status bar. It needs `setOngoing(true)`, a
title, the standard or `ProgressStyle` look (no `RemoteViews`), a channel above
`IMPORTANCE_MIN`, `setRequestPromotedOngoing(true)` and the permission
`POST_PROMOTED_NOTIFICATIONS` (given at install). A ticking time in the chip:
`setUsesChronometer(true)` with `setChronometerCountDown(true)` and `setWhen`.
Do not post it again when the user has swiped it away.
