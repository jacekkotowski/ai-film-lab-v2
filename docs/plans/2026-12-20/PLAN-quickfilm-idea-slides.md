# QuickFilm: slides that show the idea he talks about (plan, 2026-12-20)

His ask (2026-12-20): learn from how slides were made on the desktop (Manim,
3Blue1Brown style, the skills) and use it on the phone to present the ideas he
talks about. Simple slides without AI; AI (Gemini) for the detailed, Manim-like
graphics. Nothing here is built or measured; numbers marked "reasoned" are guesses.

## What the desktop did (read in this repo, slides/)

- **One slide = one idea, said in his words.** `scenes/<name>/spec.md`: Problem (his
  words) → One idea (one sentence) → Data (every number computed, with its source)
  → Steps, each on a cue word of his narration → Status. 46 scenes.
- **A kit of drawings**, not free drawing: `aimanim/kit.py` — text, headline, wrap,
  fits; dots / people in a grid (`layout.pitch_for`, `kit.grid_points`), box, ring,
  strike, chain, card (table), keys, code, man, compass, map grid…
- **Recipes by kind of idea** (`docs/patterns/tasks.md`): T02 a share "k of n",
  T03 a 2×2 table grown from a population, T04 read a row as a rate, T05 two values
  side by side, T06 a sweep (one thing changes, one does not), T07 a calculation in
  steps, T08 a formula with its numbers, T09 a drawing to scale, T10 a sequence in
  time, T11 a common answer vs the truth, T12 a count becomes people, T13 choosing
  cue words, T14 a board wider than the frame.
- **Frame rules** (`aimanim/frame.py`): 9×16 units, MIN_FONT 56, TITLE_FONT 80,
  top 1 unit clear, the bottom quarter for captions; colours BACKGROUND, INK,
  ACCENT (the thing explained), SECOND (what it is compared with), SICK / HEALTHY
  (population pictures), DIM.
- **Checks before he sees it:** `kit.check` (overlaps), `kit fits` (label widths),
  `look still/draft` notes, `film check` (PROBLEM lines). Known faults and fixes:
  `docs/patterns/issues.md`. At most 3 things move in a step.
- **Steps on his words:** `beats.starts_by_words` puts each step on its cue word.
- **Who did the thinking:** the AI (Claude, at the desk with him) read his words,
  found the one idea, computed the numbers, picked the recipe and the cue words.
  The kit and the checks did the rest.

## The phone version: the same split

| part | who | how |
|---|---|---|
| title, points, number, chart, diagram, code (today's six kinds) | rules (no AI) | as now: `film.js` picks the kind from the shape of his text |
| read a section, find the one idea, pick the recipe, fill it, pick cue words | **Gemini** | one call per film (☢️ Slides), answer = a scene spec in a closed JSON vocabulary |
| the numbers | rules | Gemini names the formula and its inputs (from his text); the app computes |
| drawing and animating | rules | a JS Canvas kit with the desktop's names, frame rules and recipes |
| steps on his words | Whisper (local) | the cue words found in his words, as code slides do now |
| checking Gemini's answer | rules | below; Accept is closed until it passes |
| his narration | nobody | never changed: a slide is its own on-screen text |

### 1. The Canvas kit (no AI)
- `js/core/kit.js` ports the desktop vocabulary: text / headline / fits / wrap,
  dots and people in a grid (pitch_for, grid_points), box, ring, strike, arrow,
  chain, card (table), axes with bars or a curve, a counting number, code.
- Animations a recipe needs: fade in, grow, move (dots regroup), count up,
  highlight, strike, shrink — each about 1 s (desktop run_time), then held.
- `js/core/recipes.js`: T02, T03, T05, T06, T07, T08, T10, T11, T12 as functions
  (params → steps → shapes and moves), with the desktop's numbers.
- Frame rules copied from `frame.py` (units, fonts, colours, clear zones).
  Metric only on screen (CLAUDE.md rule 10).

### 2. Gemini writes a scene spec, never code
- A new prompt `prompts/scene.md`: the spec.md form, tasks.md condensed (when to
  use which recipe, with one example each), the frame rules, "one idea", "at most
  3 things move", "cue words copied exactly from his narration, in order", "no
  number that is not in his text or computed from it".
- Answer (added to `answer.schema.json`): per section `{idea, recipe, params,
  steps: [{cue, show}], numbers: [{name, formula, inputs}]}` — names from a closed
  list. Gemini writing JavaScript is not used: it cannot be checked and would run
  in the app.

### 3. Checks (rules), shown to him in words
- every cue word is in his narration, in order; every input number is in his text;
  the app recomputes each result;
- every label fits at MIN_FONT inside 8 units (`fits`), nothing overlaps
  (`check`), at most 3 moving things a step;
- a failure names the step and the rule; that section keeps its simple slide.
- He sees, per section: the idea in one sentence, the steps with their cue words,
  and the stills; Accept or Reject (as ☢️ Write, ☢️ Code).

### 4. Animation in the film (to decide by measurement)
Today a slide is one PNG per step, faded in by Maker. Moving dots or a counter need
frames between steps. Two ways:
- **A:** the page renders each step's ~1 s move as frames (24 PNG 1080×1920) next
  to the take; Maker plays them, then holds the last. Reasoned size 100–300 KB a
  frame, so 2–7 MB a step. One drawing code (JS) for preview and film.
- **B:** Maker draws the shapes itself (Java Canvas, per frame). No files, but the
  kit twice (JS for preview, Java for the film).
A first; step 0 measures render time and size on the emulator (and his phone).

## 5. Pasted code (his question, 2026-12-20)

**What the desktop did** (read: skill `evidence-short` §5, `two-column-boards`,
`slides/boards/pan_kit.py code()`, `aimanim/kit.py code()`):
- **Simplified, and run:** at most 18 characters a line (measured: 18 Consolas
  characters fill 8.0 units at MIN_FONT 56); one verb a line, the pipe ends a line,
  arguments on their own lines, numbers right-aligned in a sum; 3–6 lines a slide;
  plain-English names; tidyverse where it reads better, base R where shorter; no
  package a viewer must look up. Run on toy data before it went on a slide.
- **Two columns:** a 2160×1920 board, A left (the problem, the old way), B right
  (the fix), the camera holds, pans 2.0 s on the cross word, holds (`columns`).
- **The line he talks about highlighted:** `pan_kit.code(lines, hl=)` draws an amber
  bar and tint behind the named lines; line numbers in grey; dark card.
- **Each line appears on the word that names it**; what a line MEANS is a muted
  line under the code, not a code comment.
- Not found in the desktop code: colouring by token (keywords, strings, numbers).
  `kit.code` and `pan_kit.code` draw every line in one colour (grep, 2026-12-20).

**The phone today (0.30, 0.20):** a code slide is the 2160×1920 board, A and B in
one colour, panned on the cross word; ☢️ Code asks Gemini (prompts/columns.md) for A,
B (3–6 lines, ≤ 18 characters) and the cross word; Accept is closed while a line is
too long or the cross word is not in his text. Code is never taken from his section
text automatically (0.34: that text is what he reads aloud).

**Proposed:**
- **Paste code** in a section's slide panel (a code box), not in the narration.
- **No AI when it already fits:** every line ≤ 18 characters and ≤ 6 lines a
  column → A and B split at his empty line, as now.
- **Gemini when it does not fit** (the columns prompt, extended): simplify to the
  desktop rules above, keeping his names and numbers; every change listed in
  `changed`; plus, per line, its cue word (copied from his narration) and a
  meaning line of at most 6 words. Checks as now, plus: cue words in his text, in
  order. The toy-data run is not possible on the phone: the slide says nothing
  about running it.
- **Rules draw it:** the line on its cue word fades in and gets the amber bar
  (Whisper's word time, else letters); the meaning line muted under the card;
  line numbers grey. Token colours (keywords, strings, numbers, comments) by a
  small rule tokenizer for R, Python, Power Query M and Excel formulas — new, not
  on the desktop. **HIS YES (2026-12-20): "Yes colour the code".**

## Order (each a version, each on his yes)
- **Step 0:** kit.js + frame rules + three recipes (T02 share, T05 A vs B, T07
  calculation in steps) from hand-written specs; stills next to the desktop's
  scr-accuracy / scr-cost; measure frames (way A) on the emulator.
- **Then:** `prompts/scene.md` + schema + the checks + ☢️ Slides on Write.
- **Then:** more recipes, in the order his films need them.

## Not used, and why
- manim-web: removed in 0.28 (3.4 MB); his answer of 2026-12-17 was Canvas only.
- Manim itself: Python with LaTeX and Cairo, not on a phone.
- Gemini-written code: not checkable, runs inside the app.
