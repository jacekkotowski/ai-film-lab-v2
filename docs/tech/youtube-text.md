# YouTube: the title and the description, limits and hashtags

Looked up 2027-01-02 for QuickFilm 0.75 ("☢️ YouTube text").

| what | limit | where it says so |
|---|---|---|
| title | 100 characters | YouTube Data API, `videos` resource, `snippet.title` |
| description | 5,000 characters (the API page said 5,000 bytes until December 2026) | the same page, `snippet.description` |
| both | any UTF-8 characters except `<` and `>` | the same page |
| hashtags | more than 60 on one video: all are ignored; no spaces inside one | support.google.com/youtube/answer/6390658 |

- Hashtags in the title and in the description are links. Up to three of the description's are shown by the title.
- Not allowed: misleading hashtags, and a list of plain keywords or repeated sentences in the description. Too many
  can get a video removed.
- **A link in a Short's description is not clickable** (since 31 August 2023, support.google.com/youtube/answer/13748639).
  It is clickable under a longer video on a channel with advanced features. Sources under a Short are to read and copy.
- QuickFilm counts JavaScript's `length`: an emoji counts as 2, so the count is never too low.
- The desktop's own: `film/ffilm/cover.py` `upload_notes` writes `out/upload.txt`.

Gemini, measured on one article of 370 words with 16 sources (2027-01-02): gemini-3.5-flash 90 s, lite 2-3 s. Lite turned
"three times as many did it" into "did it three times better"; a rule for it stands in `prompts/notes.md` now, and the
app asks the better model first. Two later requests to flash failed (one cut off by our own limit, one HTTP 503), so the
final wording of that prompt was measured on Lite only.
