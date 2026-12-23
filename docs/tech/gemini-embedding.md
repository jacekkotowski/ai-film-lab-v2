# Gemini embeddings (gemini-embedding-2): price, limits, data use

Read 2026-12-23 from aistudio.google.com/docs/pricing and /docs/rate-limits
(ai.google.dev redirects there). Call details were read 2026-12-19 from
/docs/embeddings and are used in Stash Reader v1.24 (`Meaning.java`).

## The key in apk-signing-keys/apk-news-reader/gemini.env is FREE tier
Measured 2026-12-23: a 1-word request to gemini-3.1-pro-preview (no free
tier) answered 429 with quota `GenerateRequestsPerDayPerProjectPerModel-FreeTier`,
limit 0. So everything Stash Reader sends (titles, article text, highlights,
his notes in Ask) may be used by Google.

## Price (text input; there is no output)
| tier | price per 1M tokens | your text used to improve Google's products |
|---|---|---|
| Free | free of charge | **yes** |
| Paid | $0.20 (gemini-embedding-001: $0.15) | no |
- Paid = billing set up in AI Studio (Tier 1: usually a $5 prepay).
- Reasoned, not billed: this repo's md + py text is about 2.5 MB, about
  0.6M tokens, so about $0.13 to embed all of it once on the paid tier.

## Limits
- Per project, not per key; requests per day reset at midnight Pacific.
- The embedding model's per-minute and per-day numbers are not on the
  page: only in the AI Studio dashboard (aistudio.google.com/rate-limit).
- A limit hit answers 429 RESOURCE_EXHAUSTED.
- Batch API: 500,000 enqueued tokens for Gemini Embedding (Tier 1).

## The call (2026-12-19, measured in Stash Reader)
- POST .../v1beta/models/gemini-embedding-2:batchEmbedContents, header
  `x-goog-api-key`, up to 100 texts a request, `outputDimensionality` 768;
  vectors come back with length 1.
- No `task_type` field: put the task in the text. Documents
  `title: X | text: Y`, questions `task: search result | query: Q`.
- Not comparable with gemini-embedding-001 vectors.
- Stored as one byte per number (768 B a passage), cosine kept to 2 decimals.
- Measured cut-offs on news text (18 pairs, 6 questions): question to the
  right passage 0.72-0.82, best wrong passage at most 0.59. Not measured on
  code or film notes.

## Local alternative already on the laptop
qmd embeds with embeddinggemma-300M (~300 MB, local). `vsearch` was right
on the hiss question in 15.2 s from the shell, about 1.3 s through the MCP
server; only the reranker in `qmd query` crashes (`film/docs/tech/qmd.md`).
