# Gemini API (generateContent with a response schema) — measured 2026-12-22

Measured from a cloud session with the key in `apk-signing-keys/apk-news-reader/gemini.env`
(`GEMINI_API_KEY`, sent in the `x-goog-api-key` header). The QuickFilm tool that does this:
`apk-quickfilm/tests/live/ask.sh <write|cut|scene> <paste.txt> <60|180> [intro] [outro]`
(`MODEL=` picks the model; everything kept in `tests/live/out/`).

## Traps

- **Free limit (HTTP 429, RESOURCE_EXHAUSTED): 20 requests a day per model per project.**
  The refusal's body says it (2026-12-22, his key, gemini-3.5-flash): `quotaId`
  `GenerateRequestsPerDayPerProjectPerModel-FreeTier`, `quotaValue` 20, `retryDelay` 39568s
  (asked 21:00 UTC; again 2026-12-23 06:11 UTC, retry 6508 s: both point at 08:00 UTC =
  midnight Pacific, so the count resets then).
  Its `quotaDimensions.model` read `gemini-3.6-flash` for a request to gemini-3.5-flash
  (an alias: the one full answer kept from a request to gemini-3.5-flash, 2026-12-23 19:10 UTC, has
  `modelVersion` `gemini-3.6-flash`; flash-lite's 12 say `gemini-3.5-flash-lite`). Some requests still answered between 429s the same minute
  (3 of 9 answered, interleaved). Each model has its own count; flash-lite still answered.
  QuickFilm shows "Gemini's free limit is reached for now".
- **A second free limit: 5 requests a minute per model** (429, 2026-12-23 08:04 UTC): `quotaId`
  `GenerateRequestsPerMinutePerProjectPerModel-FreeTier`, `quotaValue` 5, `retryDelay` 30s.
  The refusal came after 9 requests in 55 s, all answered 503, so 503s seem to count towards it
  (reasoned). Whether they count towards the 20 a day: not known. Read `quotaId` before
  calling a 429 the daily limit; for live runs ask once, 15 s apart, and stop at a 503.

- **"The specified schema produces a constraint that has too many states for serving"
  (HTTP 400).** A schema that repeats a big object once per key: QuickFilm's Slides schema
  (one ~26-field spec per section id) failed from 8 sections up, answered with 7 (models
  3.5-flash-lite and 3.5-flash). Fix: one `ARRAY` of the object with an `id` field; the
  schema's size then no longer grows with the number of sections (QuickFilm 0.49).
- **HTTP 503 "This model is currently experiencing high demand"** (status `UNAVAILABLE`):
  about 7 of 30 requests on 2026-12-22 (both 3.5-flash and 3.5-flash-lite), sometimes three in
  a row. Repeating soon brought nothing on 2026-12-23 (9 of 9), so since 0.57 QuickFilm asks
  gemini-3.5-flash-lite once instead (also after 120 s of silence or a 429).
  2026-12-23, 3.5-flash: 12 of 13 answered 503 (08:03-11:10 UTC; the other a 429);
  3.5-flash-lite 7 of 14 (16:00-16:10 UTC), the 7 others answered.
- Schema keys are obeyed: with the section ids as the only required keys Gemini cannot add a
  section, whatever the prompt asks (QuickFilm's Write before 0.46).
- How long an answer takes (request to reply, 2026-12-23): 3.5-flash 55.5 s for a short Cut (2,074
  thinking tokens, 130 of answer; one answer only), twice none in 240 s; 3.5-flash-lite 1.2-13.7 s
  (12 answers, no thinking tokens).
- `gemini-3.8-flash` gave no answer within 180 s to a 3 KB Write request (once, not retried).

## Prompt advice (Google's guide, aistudio.google.com/docs/prompting-strategies, read 2026-12-23)

- Always give examples, all in exactly the answer's format; few and varied (too many: it copies them).
  Critical rules at the very beginning; short and direct; one kind of delimiter. No "plan first": it thinks itself.
- `temperature`, `top_p`, `top_k` are ignored by 3.5 Flash, 3.5 Flash-Lite, 3.6-3.8 Flash and Gemini 4: leave them out.
- Measured on QuickFilm's Slides (3.5-flash-lite): whole examples instead of prose rules took coffee from
  0 of 7 to 4 of 7 acceptable. A rule in words was missed ("a cue from this section": 2 of 2 times after it was
  written); changing the task so the mistake cannot arise is the better fix (that one not yet measured).

## Models compared on his 326-word paste (QuickFilm Write / Cut / Slides)

| | 3.5-flash-lite (app default to 0.49) | 3.5-flash (default from 0.50) |
|---|---|---|
| Write, paste as one block | no split (1 section), invented "Hello and welcome…" | 18 sections, his words kept (5 of 326 changed) |
| Write, old prompt | shrank to 206 words, listed 1 of its cuts | 112 words, 23 not his |
| Cut 1 min, old prompt | texts moved between sections | 85 words, 23 changes listed, in place |
| Slides, numbers script | 3 of 5 acceptable (too few steps) | 4 of 5 (5 of 5 after the T02 fix) |

2026-12-23, 3.5-flash-lite on the invented texts (QuickFilm 0.53 prompts; flood with 0.54's):

| | coffee | coin | flood (0.54) |
|---|---|---|---|
| Write, his words kept | 76 of 76, 2 not his | 78 of 78 | 65 of 65 |
| Cut, 88 allowed | not asked | 78 -> 56 words | not asked |
| Slides that could be accepted | 0 of 7 | 4 of 6 (2 of them wrong) | 0 of 7 (all "none") |

The model is a setting on the phone (Settings, model field).

## Filling one picture's blanks from his text (2026-12-26, 5 requests, none busy)

`apk-quickfilm/tests/live/fill.sh <case>` (in the app since 0.65, `prompts/fill.md`); one picture's blanks as the schema, about 400-570 prompt tokens. Asked for
gemini-3.5-flash, answered by gemini-3.6-flash.

| no. | text -> picture | model | time | blanks right | title |
|---|---|---|---|---|---|
| 1 | coffee -> Bars | flash | 66 s | 4 of 4 rows ("four" -> 4; the doctor's 4 left out) | empty |
| 2 | bags -> Four outcomes | flash | 28 s | 6 of 6, the number he does not say left empty | "A scanner checks" (cut-off sentence) |
| 3 | jar -> How far off | flash | 117 s | 4 of 4 rows, the truth repeated | "sweets" |
| 4 | scouts -> Compass | flash-lite | 2 s | 4 of 4 | "Compass bearing": "bearing" not his, thrown out by the rule |
| 5 | bags -> Four outcomes | flash-lite | 2 s | 4 of 6: the missing number left empty; the two group names too | "Bags at airport" |

What helped: "an empty blank is good; a guessed one is a mistake", one whole example, the title "copied from TEXT, never from
PICTURE". Each text was asked once (bags twice), so this shows what happens, not how often. Not asked: the case `orders` (code names).

## The list of models

`GET https://generativelanguage.googleapis.com/v1beta/models?pageSize=200` with the key
lists them; on 2026-12-22 it had gemini-3.5-flash, gemini-3.5-flash-lite, gemini-3.6/3.7/3.8-flash,
gemini-3.1-pro-preview, gemini-2.5-pro/flash/flash-lite and others.

## The key for live tests (his word, 2027-01-01: "Always use it you are allowed")

Attach `jacekkotowski/apk-signing-keys` (`add_repo`, read) and read `GEMINI_API_KEY` from
`apk-news-reader/gemini.env` into `GEMINI_KEY` for `apk-quickfilm/tests/live/*.sh`. Never print it, never commit it.
No need to ask him again. (The session's credential form cannot save the header `x-goog-api-key`.)

## Slides with pictures of things (QuickFilm 0.73, 2027-01-01)

His how-to script without numbers (5 middle sections), sections that could be accepted:

| prompt | 3.5-flash | 3.5-flash-lite |
|---|---|---|
| 0.72 (his phone) | none of those on his screenshot | not asked |
| 0.73, first try | 3 of 5 (217 s) | 4 of 5 (5 s) |
| 0.73, count beside its thing, each field described in the schema | 5 of 5 (35 s) | 5, 4 of 5 |
| 0.73, as released | 5 of 5 (91 s) | 5, 4 of 5 (3-6 s) |

Number scripts with the second version, lite, once each: coffee 4 of 7, coin 3 of 6, flood 1 of 7.
**Learned:** an optional field far from its group in a flat schema is left out (T23's count in both first answers, its
holder in one). Moved next to its group, with a schema `description` that says where it is needed: in all 6 later answers.

## Slides on other topics, and the "latest" names (2027-01-01, the 0.73 prompt as released)

Six invented scripts, one request each; sections that could be accepted (by the app's rules, not by whether the drawing fits):

| script | 3.5-flash | 3.5-flash-lite | gemini-flash-latest |
|---|---|---|---|
| bread | 5 of 5 | 5 of 5 | no answer in 240 s |
| post riders (history) | 4 of 4 | 3 of 4 | no answer in 240 s |
| sleep | 4 of 4 | 3 of 4 | 3 of 4 |
| unpivot (Power Query) | 3 of 4 | 4 of 4 | 3 of 4 |
| a dog's fear (story) | 3 of 4 | 3 of 4 | 1 of 4 |
| promises (opinion) | 1 of 4 | 0 of 4 | 0 of 4 |
| all | 20 of 25, 47-135 s | 18 of 25, 3-6 s | 7 of 16 answered, 41-188 s |

Steps and things work on any topic; opinions get no picture. Weak: the 29 drawings are about phones and networks, so
Gemini takes the nearest (a key for "Lid off", a heart for "Crust soft", a map pin for "Sunday").

**General names:** `gemini-flash-latest` and `gemini-flash-lite-latest` exist; Google moves them to each new release with two
weeks' notice by email (aistudio.google.com/docs/models). On this day they answered as gemini-3.8-flash and gemini-3.5-flash-lite;
`gemini-3.5-flash` was answered by gemini-3.6-flash in 6 of 6. The app takes any name in Settings, Model name. A name Google
no longer knows is an error there: `askBoth` goes to Lite only when busy, silent or at the free limit.

**0.74, 64 drawings (35 new, everyday ones; the longer list in the schema is accepted), same six scripts, same day:**
3.5-flash 24 of 25, 3.5-flash-lite 14 of 25; then the app adds the opening step Gemini leaves out and the prompt says "table
(furniture)": 3.5-flash 18 of 18 answered (three scripts refused, 429: the free tier gives this model 5 requests a minute and 20 a day, and the
tests had used them; his app may share that count, so at most one round of 3.5-flash a day), lite 19 and 18 of 25. His film: 5 of 5 and 5 of 5; lite 5, 5, 3.
The drawings fit far better (a pot for the lid, moon, bed, calendar). Lite still puts things into a bed or a pot (refused).
