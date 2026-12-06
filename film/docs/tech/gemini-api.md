# Gemini API — for the thin app's online mode

Read 2026-12-06 from web searches only (Google's docs as snippets, several
cached versions mixed; nothing called, no key). Re-check prices and limits
before building on them.

## YouTube as input
- A public YouTube URL can be passed as video input
  (docs: ai.google.dev/gemini-api/docs/video-understanding).
- **Public videos only**: not private, not unlisted (so not his own
  unlisted drafts).
- Free tier: at most **8 hours of YouTube video per day**. Paid: no
  length limit.
- Gemini 2.5 and later: up to 10 videos per request (earlier: 1).
- Terms for commercial use of YouTube URLs: unclear (forum thread
  discuss.ai.google.dev/t/.../189597), not read.

## Free tier
- Free of charge on Gemini 2.5 Flash (input, output, thinking), lower
  rate limits; exact RPM/RPD not in the snippets (AI Studio shows them).
- **Trap: free tier = "Used to improve our products: Yes"**; paid = No.
  His scripts and voice sent on a free key are Google's training data.
- Paid 2.5 Flash (one snapshot): $0.30 / 1M text-image-video input,
  $1.00 / 1M audio input, $2.50 / 1M output. Newer 3.x models exist.
- Grounding with Google Search: free 500 requests/day.

## Transcripts and word timing
- `gemini-3.5-transcribe`: word-level timestamps, `audio_transcription.words`
  with `start_offset` / `end_offset` per word.
- **Trap: Google's own docs say word timestamps may lower transcription
  accuracy.** Marked Experimental in one Cloud table, Preview in another.
  A forum thread "Transcription word-level BUG" (Nov 2026), unresolved.
- Up to 1 h of audio per request, 30 min with word timestamps.
- No published accuracy figure for the timings. Our own measure would be:
  one of his takes, Gemini's word starts vs the desktop's placements
  (fix-captions: loudness every 0.1 s + whisper small).
