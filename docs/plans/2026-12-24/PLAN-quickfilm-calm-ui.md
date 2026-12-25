# QuickFilm: a calmer app, and what is missing to say a thing fast (2026-12-24)

His ask: "Please spend more thought on improving UI. Legibility, use under stress, usefulness, leanness. What
other features are missing that would facilitate quick and successful expression."
His yes (2026-12-25): "Yes, build the seven repairs as 0.60, then 0.61". Section 1 is built as 0.60, section 3.1 with the
drawn Reading screen as 0.61 (docs/OPEN.md says what is released). The rest is a PROPOSAL: his word decides.

Drawing to tap through (private artifact, at true size on a phone, Today / New on every screen):
https://claude.ai/artifact/QYEqRVrZARMPWvVEFymMTV . Its slides are drawn by the app's own `slides.js`; the
number slides WITH a unit are what fault 5 below would give.

How it was measured: the real pages of 0.59 (f22ccdd) in Chromium at 393 x 780 with a stand-in for the phone
bridge, one script for the app and for the drawing (words, text size, contrast, things to tap). Sample film:
`tests/live/texts/coin.txt`, 6 sections. NOT measured on his phone: anything.

## 1. Faults found in today's app

1. **The length meter is wrong for him.** It counts 1.47 words/s (`film.js` RATE). His six finished films (speed 1.2
   three times, 1.25 three times; pauses cut): 1.88 to 2.40, together 2.14 words/s. All six fit 3:00; the app would
   call every one too long (8, 38, 59, 61, 69, 105 s). It also turns ONE section red ("Over the budget from here")
   in a film that fits (coin.txt: 53.1 of 60 s). 0.59's Cut button leans on this meter, so it nags wrongly.
   Not measured: the length of a film made on the phone (it copies the same speed and pause cutting).
2. **Make film answers out of sight.** Tapped from the top of a six-section film, "Share film" is 691 px below the
   screen; an error at the top is unseen when he is at the last card.
3. **A made film cannot be found again in the app.** After leaving its page there is no player and no Share film
   (checked on the page); it is only in the gallery.
4. **Text changed after its take is not noticed** (checked: "take 1" and Make film stay as they were): old voice, new
   captions. The same after accepting ☢️ Cut or ☢️ Write (read in the code).
5. **Automatic number slides drop what they count**: "50 percent" -> "50", "3 metres" -> "3", "$300,000" -> "300,000",
   "one in 1,024" -> "1,024" (`autoSlide`). All 8 number slides of the 3 sample texts (14 middle sections).
6. **Nothing keeps the phone awake while a film is made** (read in the code: the only KEEP_SCREEN_ON is the
   recorder's). What his phone does then: not measured.
7. (Found 2026-12-25 in the emulator, never reported from his phone.) **The app can close without a word while it makes
   the film**: Android may take the page's process for its memory, and QuickFilm does not handle that
   (docs/tech/android-webview.md, 2). 3 of the 11 emulator tries that got to Make film ended with the app gone; the reason was
   not logged. The repair: open the page again and say what happened; the takes and the text are already saved.

## 2. Screens, today -> drawn (words / things to tap)

| screen | today | drawn |
|---|---|---|
| New film | 105 / 19 | 38 / 7 |
| Write | 131 / 12 | 67 / 12 |
| Reading | 46 / 7 | 24 / 3 |
| Making | 133 / 12 | 27 / 1 |
| Finished | 133 / 12 | 13 / 4 |

Smallest text 13 px -> 17 px (reading easily needs an x-height of about 0.2 degrees: Legge & Bigelow 2011,
https://pmc.ncbi.nlm.nih.gov/articles/PMC3428264 ; 17 px = 1.42 mm = 0.20 degrees at 40 cm, 13 px = 0.16; reckoned from
160 px an inch). Things to tap: 28 px high (4.4 mm) -> 48 px or more, the main one 62 (thumbs want 9.2 mm = 58 px:
Parhi et al. 2006, https://www.nngroup.com/articles/touch-target-size/). Contrast was never a fault (all over 4.5).
Taps from New film to Share film, a pasted text of 6 sections: 24 today (counted by the script that taps), 13 drawn, 6
when he talks instead.

Rules behind the drawing: one large button in the same place on every screen, and it is the next step; messages, Undo
and errors right above it; no number unless it asks for something; "Good sound" instead of dB; everything else behind
"⋯".

## 3. What is missing, in the order I would build it

1. **Read the film in one go**: a 3-2-1, then "Next part" stops one take and starts the next by itself; "Again" for this
   part only. The recorder stays as it is (one take a section).
2. **Talk instead of typing**: he says it, the app writes it down and cuts it into sections, his voice is already the
   take. Whisper's transcribe mode is in `whisper.js` (English only). UNKNOWN: its time on his phone and how many of his
   words it gets wrong; one take on his phone answers both, first. (Speech was 3 times as fast as typing on a phone,
   153 against 52 words a minute, 32 people, a lab: Ruan et al., https://arxiv.org/abs/1608.07323.)
3. **Questions instead of an empty page**: four questions, he answers out loud, each answer is a section.
4. **Share into QuickFilm**: a text from the Claude app or a photo from the gallery starts a film (today the app takes
   nothing from other apps: only the launcher intent).
5. **Fix from the film**: watch it, tap Fix when something is wrong, redo that section only.
6. **Quick look**: voice, slides and captions played on the page before Make film (the original plan's "Look" screen).
Smaller: title and text copied when sharing; a film copied for a shorter version; "Carry on" on Films; Undo instead of
"are you sure?".
Not proposed: Whisper moving the prompter live ("no need for now", his word), a free timeline, YouTube upload.

## 4. Recommended order

0.60 = the faults of §1 (seven since 2026-12-25). 0.61 = the one-go reading with the calm Record screen. Then Talk, after its phone test.
