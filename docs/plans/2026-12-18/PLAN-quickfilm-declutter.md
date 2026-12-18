# QuickFilm 0.35: declutter for a stressed producer (2026-12-18)

His ask: "You are an ui designer... declutter... easier to use by a stressed producer on
the run", and "if I edit a section it should not scroll away from me but stay there"
("I edit a section and then I have to scroll back to it after closing it").
His answer to the proposal below: "Build all of it as 0.35".

Mockup: `declutter-mockup.png` (drawn in HTML, `declutter-mockup.html`, against the app's
`css/screens.css`; not the app). Before: screenshots of v0.34 at 412x915 were taken in the
session (Write page 1240 px tall; 4 equal top buttons, 3 rows of settings before the first
section; Record: "Start take" small, top-left of the control band, 4 rows of controls).

## 1. The edited section stays put

MEASURED (`keyboard-jump.js`, Playwright, 393 px wide, the keyboard simulated by
resizing the viewport 800 -> 470 -> 800, as MainActivity pads the WebView by the IME
inset since step 0): typing never moves the page (0 px, Enter and new lines included).
Closing the keyboard while editing the OUTRO pulled the page 178 px (scrollY 893 -> 715,
the field's top 445 -> 623): the page is not tall enough below it, so the scroll clamps.
READ FROM THE CODE, not measured: "Slide N" opens a tall panel (fields + every step's
picture); its only toggle is "Slide N" at the top; when it collapses, scrollY stays and
the view lands on later sections.

- Bottom space after the last card (at least the keyboard's height, e.g. 60vh, which the
  fixed Make film button needs anyway), so closing the keyboard never clamps.
- A "Done N" button at the bottom of the slide panel (unique text for smoke): closes it
  and scrolls so the section's header is where it was (or right under the top bar).
- `scroll-margin-top` on fields = the top bar's height: a focused field is never under it.
- Test: the keyboard-jump measurement as a screens_test check (scroll and field position
  before/after the viewport resize; after Done, the card header's top unchanged).

## 2. Write: one main button

- Make film: a big button fixed at the bottom, saying how many sections are not recorded
  ("3 sections not recorded"; on the phone from takeList, on the PC nothing).
- No Save button: save by itself after every change (debounced ~1 s, and before leaving
  the page / opening Record / Make film); the top shows "Saved ✓" / "Saving…".
  Slides are still drawn when Make film runs (drawSlides) - check that nothing relied on
  Save to draw them.
- Export and All films: "‹ Films" at the top left; Export moves into the settings sheet.
- Length (1 min / 3 min / No limit), music, cover, ☢️ Write, ☢️ Cut, Paste and split, Export:
  folded into one line "1 min · No music · No cover · ☢️ AI ›" that opens them (a details
  block or a sheet). When the film has no words yet, Paste and ☢️ Write are shown open.
- The top: "‹ Films", the title (still editable), "Saved ✓"; under it "31 / 60 s", a bar,
  "2 of 5 recorded".

## 3. Each section shows what is left

- Card: "⠇ N" header with words "15 / 16", the text, one row: Record (red until a take
  exists, then dark), "✓ take 2" / "not recorded", and on the right the slide's last step
  small with its kind ("Title", "Points", "No slide"); tapping the thumbnail opens the
  panel (keep a button whose text is "Slide N" for smoke, or update smoke.sh in the same
  commit).
- Camera choice: only on the Record screen (it is on both now; same stored key
  `P.cameraKey`). Smoke uses "Camera: None" on the Record screen, unaffected.
- The over-budget red text and the red border stay.

## 4. Record: no going back between sections

- A big round button in the middle of the bottom band, its label "Start take" / "Stop take"
  under it (smoke taps these texts).
- "Next ›": the next section's prompter (record.html?id=&key=next), "⟲ Again" beside it.
  On the last section, Next goes back to Write.
- Small chips around the edges: "‹ Write" (was "Back to writing"), "Section 2 of 3",
  "Camera: None", speed "− 105 wpm +" (was Slower / Faster), "Words to the start" as a
  small chip or a tap on the prompter.
- Takes list and "Use takeN" stay (smoke taps "Use take1", "Play take1", "Close player").

## 5. Films

- Tap a film's card to open it; swipe it right to delete (neon red, asks), as sections
  (0.32 `fingers`). No "Delete 1" next to "Open 1". Keep a unique text for smoke if it
  opens a film by text ("Open 1" is used? check tests/smoke.sh).

## Rules

Tests named as sentences first (screens_test, record_test), whole PC suite green
(`bash tests/run.sh`), smoke.sh updated in the same commit for every renamed button,
push to main, release only from green CI (versionCode 38 / 0.35, release-notes.md
rewritten), OPEN.md updated. Not on a phone until he says so.
