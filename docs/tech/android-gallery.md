# Android's gallery (`MediaStore`): when it does not take a finished film

Measured 2026-12-25 for QuickFilm 0.62, in the emulator (API 34, run 51784158856) and on the PC. Not on his phone (Android 16).

- **How a film gets there:** `insert` with `IS_PENDING = 1`, write the file, then `update` to `IS_PENDING = 0`. Only that last
  step gives the file its real name, so it is the last step that fails, after minutes of work.
- **At most 32 files of one name in a folder.** Android adds " (1)", " (2)" ... itself, and gives up after 32:
  `java.lang.IllegalStateException: Failed to build unique file: ...`. Every film without a title had the same name,
  "Untitled film.mp4". 0.61's app said "The film was not made" then, although it was; 0.62 asks again under the title with the
  day and time, and the gallery took all three films of the proof.
- **A file deleted past the gallery** (as root, or by a file manager that does not tell it) leaves its row in the gallery's
  list. A new film of that name then fails with `UNIQUE constraint failed: files._data`.
- **A pending copy that failed stays**, unseen, until Android clears it (about a week): delete it at once (`resolver.delete`).
- **A full phone:** `write failed: ENOSPC (No space left on device)`; in SQLite "database or disk is full". The app must say it in
  words and keep what it has: another name makes no room.
- So: first remember the film as finished (its own copy, its facts), then ask the gallery (`Made.publish` in `apk-quickfilm`).
