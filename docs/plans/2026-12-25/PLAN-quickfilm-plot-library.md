# QuickFilm: a library of plots and code (2026-12-25)

**Built in 0.63: the screen, and the shelves Plots, Numbers, Words, Code and Photo; in 0.64: Tests and Map (section 0).
Still to come: first aid, and the AI filling a form; shooting is on hold (section 5).**

His ask (2026-12-25): "Is it possible to have a snippets library for plots? Prompts with snippets just to adjust the
existing code. Based on our earlier films and skills? ... a library manim style of predefined codes for barplots,
histograms, bubbles, etchings in optics, populations etc." And: "Like a skills library we did for movie making on
desktop ... but fine tuned just for this."

**Answer: yes.** Tried on 2026-12-25: 16 samples drawn with the app's own kit (`kit.js` of 0.62 and four more shapes),
the numbers from his films (`samples/sheet.png`; `samples/plots.js`: 2 to 12 long lines a plot, 8 on average). "One big
miss" is a made-up example, and the SQL is new (run once in SQLite). All 16 are inside the app's frame rules; of the
first 12 drawn, 5 were not, and `kit.problems` named each one. Not tried: on a phone, with the AI, animated steps.

## 0. What 0.63 and 0.64 have, for a producer under stress

His word (2026-12-25): "Also for snippets and example codes only to fill, organize it in a user-friendly UI way. Please assume
the producer is stressed." So the page that "Slide N" opens keeps these rules (`js/screens/pictures.js`, tests
`pictures_test.js`):

1. **A picture, not a name.** The old list of kinds is gone. First come up to three pictures that fit his text, drawn with his
   own numbers; then seven shelves of small pictures (five in 0.63).
2. **One button that knows what is next:** "Fill 3 blanks", "Use it", "Done".
3. **Only blanks to fill.** The picture stands on top, pale with the tag "Example" until it is whole, and grows while he types.
   What may stay empty (a title, the names of the axes) comes last.
4. **Tap instead of type:** his own words stand under the blanks, a tap puts one in; a number goes to a number's blank.
5. **Looking changes nothing.** A picture not whole yet waits beside the slide the film still shows. Every change has Undo, and
   the page says in one sentence what changed.
6. **Refused in plain words** when it is false or does not fit, never drawn wrong.

![the Write page, the pictures, a filled form, a form half filled by taps, a code sentence](samples/screen-063.png)

| shelf | pictures |
|---|---|
| Plots | bars, many values (histogram with a limit), bubbles, curve |
| Numbers | people (k of n), one number, two dials, a formula, a calculation |
| Tests (0.64) | four outcomes counted from a crowd, a cut-off and its two errors, how far off guesses are (mean miss, RMSE) |
| Map (0.64) | the way back, the compass corrected to the map's north, from A to B (distance and bearing) |
| Words | title, points, arrows, said and true, dates |
| Code | total, count, only some rows, a column from another table, weighted average, share, change, total so far, the top few, a score, a line through points, a yes or no model; and his own code, with ☢️ Code |
| Photo | his photo and how it moves |

![the six pictures of 0.64, each with other numbers too](samples/sheet-064.png)

Code is a sentence with blanks ("The total of [qty] for each [region], from the table [sales].") written in two of R,
Tidymodels, SQL, Excel, DAX, Python and JavaScript: 59 templates, 49 of them really run, DAX not (docs/tech/code-templates.md).
Not tried: on a phone. No AI in it yet.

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
The app colours R, Python, Power Query M and Excel today; SQL, DAX and JavaScript would be new. (0.63: all of them.)

## 4. The shelves

| shelf | in the app now | from his films and skills (numbers checked there) | new, no film yet |
|---|---|---|---|
| plots | bars from "name: number" lines | bars with one marked (The Social Reckoning), curve (`r-ppv-curve`) | histogram, bubbles |
| populations | k of n (T02), people (T12), said against true (T11) | four outcomes grown from a crowd (T03) | |
| tests and errors | two dials (T05), a formula (T08), a calculation in rows (T07) | odds x 18 (skill `binary-diagnostics`) | two groups and a cut-off, ROC, mean miss and RMSE |
| shooting | | reticle to scale (`aurora.py`), range by height and width, clicks, group centre, drop, wind, lead (`shooting-optics`) | .22 LR at long range |
| map and compass | | there and back, compass + correction, distance and bearing from two points (Map and Calculator 01, 02) | |
| order and time | events to scale (T10), rows (T07), diagram | | |
| first aid | | his Manim drawings: packing a wound, sealing a chest, a tourniquet (he made them; not found yet) | steps against the clock, a body with marked places |
| code | code board, two columns | tidyverse, windows, joins (`apk-code-cards`: 20 cards, every result made by running R); Excel against DAX (8 films, boards on claude.ai) | SQL, tidymodels, Python, JavaScript |

**Corrected the same day.** I had written "not found" for TCCC, tidymodels and .22 LR; he answered that MOA and mil and the
first-aid drawings were made with me on the desktop. The first is here: the scenes `zero-*` and `mil-*` and the skill
`shooting-optics`. **The first-aid drawings are not:** nothing in this repo's 572 commits, nor in the titles of his Drive
files (only his course notes); perhaps in a folder that is not in git. He is asked. A medical number is not written from memory.

## 5. Order

1. **Done, 0.63:** the pictures to choose from; plots, numbers, words, code, photo. Without AI.
2. **Done, 0.64:** tests and errors (four outcomes, a cut-off, misses), map and compass (way back, compass, A to B). ROC and
   odds are not built: he did not ask for them.
3. Shooting: **on hold.** On 2026-12-25 a safety check of the session stopped my first step on it. Not tried again; he decides.
4. First aid, when his drawings are found: they are redrawn with the app's kit, the words and numbers are his.
5. "☢️ Fill it for me": the AI fills the chosen form from his text, checked as now. **Tried
   on 2026-12-26 with five real requests, every number right** (docs/tech/gemini-api.md); the button waits for his yes.

## 6. Open

- How well the AI picks among 20 or more entries: not known. It needs real requests, and he stopped those on 2026-12-24.
- The AI finds nothing that fits: it says so (`none` and why, as now); that note shows which entry to add next.
- Steps appear by fading in, as all slides do today; bars that grow need way A's frames (plan 2026-12-20, §4).
