# QuickFilm: a library of plots and code (proposal, 2026-12-25)

**Nothing of this is in the app. It waits for his yes.**

His ask (2026-12-25): "Is it possible to have a snippets library for plots? Prompts with snippets just to adjust the
existing code. Based on our earlier films and skills? ... a library manim style of predefined codes for barplots,
histograms, bubbles, etchings in optics, populations etc." And: "Like a skills library we did for movie making on
desktop ... but fine tuned just for this."

**Answer: yes.** Tried on 2026-12-25: 16 samples drawn with the app's own kit (`kit.js` of 0.62 and four more shapes),
the numbers from his films (`samples/sheet.png`; `samples/plots.js`: 2 to 12 long lines a plot, 8 on average). "One big
miss" is a made-up example, and the SQL is new (run once in SQLite). All 16 are inside the app's frame rules; of the
first 12 drawn, 5 were not, and `kit.problems` named each one. Not tried: on a phone, with the AI, animated steps.

## 1. An entry is a small skill

| part | example: histogram |
|---|---|
| name | Histogram |
| use it when | many values of one thing: where most of them sit, and a limit |
| not when | under 10 values (then bars) |
| words that open its shelf | none: the general plots are always open |
| the form | `values`, `limit`, `limit_name`, `title`; the bin size is the app's |
| one example | his text -> the filled form (the prompt's pattern, as in `prompts/scene.md`) |
| the drawing | a function, form -> steps; tested; never changed by the AI |
| the checks | every number is in his text; the count shown = the values given; bars start at zero |

The list of names with "use it when" is made from the entries, as a skill's description is. The checks come from
`kit.problems`, `scene.js` and his fork `dataviz-skills` (Yan Holtz, MIT; 61 known chart faults): bars from zero, bubbles
by area and not radius, the bin size, the sample size shown, round numbers.

## 2. Who does what

| who | what |
|---|---|
| he | taps "Slide 2", picks from small pictures, types the numbers or lets the app read them from his text |
| the AI (☢️ Slides) | picks by "use it when", fills the form, picks the cue words |
| the app | draws, and refuses what is false or does not fit |

**The AI does not change the drawing code.** A filled form can be checked by rules; changed code cannot: it draws a wrong
picture that looks right, and it would run inside the app, next to his films. On the desktop Claude does change the code
(skill `new-scene`), because there a person looks at the still.

**One request, as now** (20 a day for each model). Measured: `prompts/scene.md` is 7,330 B, one pattern 456 B on average.
25 more entries would add about 14 KB (reasoned). To keep the prompt short the app adds a special shelf only when his text
has its words (mil, MOA, azimuth, false alarm), as a skill is opened only when it is needed.

## 3. Code: there the AI does adjust the snippet

A code board is shown, not run, so an adjusted snippet can do no harm. The entry holds the snippet (run for real before it
goes in) and its result; the AI puts his names and numbers in. The app compares the two: only names and numbers may differ,
lines of at most 18 characters. The board's two columns can show one idea twice: A Excel, B DAX; or A R, B SQL.
The app colours R, Python, Power Query M and Excel today; SQL, DAX and JavaScript would be new.

## 4. The shelves

| shelf | in the app now | from his films and skills (numbers checked there) | new, no film yet |
|---|---|---|---|
| plots | bars from "name: number" lines | bars with one marked (The Social Reckoning), curve (`r-ppv-curve`) | histogram, bubbles |
| populations | k of n (T02), people (T12), said against true (T11) | four outcomes grown from a crowd (T03) | |
| tests and errors | two dials (T05), a formula (T08), a calculation in rows (T07) | odds x 18 (skill `binary-diagnostics`) | two groups and a cut-off, ROC, mean miss and RMSE |
| shooting | | reticle to scale (`aurora.py`), range by height and width, clicks, group centre, drop, wind, lead (`shooting-optics`) | .22 LR at long range |
| map and compass | | there and back, compass + correction, distance and bearing from two points (Map and Calculator 01, 02) | |
| order and time | events to scale (T10), rows (T07), diagram | | TCCC steps against the clock, a body with marked places |
| code | code board, two columns | tidyverse, windows, joins (`apk-code-cards`: 20 cards, every result made by running R); Excel against DAX (8 films, boards on claude.ai) | SQL, tidymodels, Python, JavaScript |

**Not found:** TCCC, tidymodels and .22 LR, neither in this repo (text search) nor in the titles of his claude.ai pages.
TCCC slides need his source: a medical number is not written from memory.

## 5. Order (each a version, each on his yes)

1. The small pictures to choose from, and the first shelf: bars with one marked, histogram, bubbles, curve. Without AI:
   "name: number" lines or a list of numbers. With ☢️ Slides: the same forms.
2. Shooting, map and compass: reticle, range, clicks, group, drop, there and back. The numbers are checked already.
3. Tests and errors: four outcomes, cut-off, misses.
4. Code: R, Excel, DAX, SQL; each snippet run first.

## 6. Open

- How well the AI picks among 20 or more entries: not known. It needs real requests, and he stopped those on 2026-12-24.
- The AI finds nothing that fits: it says so (`none` and why, as now); that note shows which entry to add next.
- Steps appear by fading in, as all slides do today; bars that grow need way A's frames (plan 2026-12-20, §4).
