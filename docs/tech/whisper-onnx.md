# Whisper as ONNX in a web page (onnxruntime-web), by hand

Used by QuickFilm 0.29 (`apk-quickfilm/app/assets/js/core/whisper.js`). Read and measured 2026-12-17.

## The files (Hugging Face, onnx-community; sizes and SHA-256 from the HF tree API, `lfs.oid` = SHA-256)

Use the **`*_timestamped`** repos: only they output `cross_attentions.N` from the decoder, which word times need.
The plain `onnx-community/whisper-tiny` has the same sizes but no attentions.

| file | tiny_timestamped | base_timestamped |
|---|---|---|
| `onnx/encoder_model_int8.onnx` | 10,097,096 | 23,159,150 |
| `onnx/decoder_model_merged_int8.onnx` | 30,730,264 | 53,712,708 |
| `tokenizer.json` (same for both) | 2,480,466 | 2,480,466 |

- Download with `https://huggingface.co/<repo>/resolve/main/<path>` (curl works from a cloud session).
  `huggingface_hub` / faster-whisper downloads go through `cas-server.xethub.hf.co`, which the cloud network
  refused (403): set `HF_HUB_DISABLE_XET=1` (inside Python: `os.environ[...]` before the import).
- `_quantized` = `_int8` (same oid). `uint8` is another file.
- wav2vec2 for CTC forced alignment: `Xenova/wav2vec2-base-960h` `onnx/model_int8.onnx` is 95,286,006 B, bigger
  than Whisper base and English letters only. Not used: Whisper itself aligns his known text (below).

## Inputs and outputs (read with onnxruntime 1.29)

- encoder: `input_features` float [1, 80, 3000] -> `last_hidden_state` [1, 1500, 384 tiny / 512 base].
- decoder merged: `input_ids` int64 [1, n], `encoder_hidden_states`, `use_cache_branch` bool [1], and
  `past_key_values.L.{decoder,encoder}.{key,value}` [1, heads, len, 64] (heads = d_model / 64: tiny 6, base 8).
  Outputs `logits` [1, n, 51865], `present.*`, `cross_attentions.L` [1, heads, n, 1500] (post-softmax).
  - First call: `use_cache_branch` false, every past an empty [1, heads, 0, 64] tensor; any n works, so the same
    call gives the full cross-attentions for alignment.
  - Later calls: true, past = the previous `present.*`; pass the ENCODER past through yourself (the cache branch
    does not give it back usefully).
- **Trap:** `ConvInteger` (the int8 encoder's first conv) is missing in onnxruntime 1.22 for Python
  ("NOT_IMPLEMENTED ... ConvInteger(10)"). 1.29 (Python) and onnxruntime-web 1.31.1 wasm have it.

## The steps (as openai whisper and HF WhisperFeatureExtractor)

- Audio 16 kHz mono, windows of 30 s (480,000 samples, padded with zeros).
- Log-mel: periodic Hann 400, hop 160, reflect pad 200, |rfft|², drop the last frame (3000 frames), slaney mel
  filters 80 x 201 (fmin 0, fmax 8000, slaney norm), log10(max(x, 1e-10)), clamp to max - 8, (x + 4) / 4.
  Mine (numpy and JS) within 3.5e-6 of faster-whisper's `FeatureExtractor`.
- Tokens: byte-level BPE from `tokenizer.json` (`model.vocab`, `model.merges` as "a b" strings), GPT-2 split
  regex. Prompt `<|startoftranscript|> <|en|> <|transcribe|> <|notimestamps|>` = 50258 50259 50359 50363,
  end 50257. Ids identical to the `tokenizers` library on a test sentence with Polish letters.
- Word times (openai `whisper/timing.py find_alignment`): tokens = prompt + text + end; take the
  `alignment_heads` from `generation_config.json` (tiny `[[2,2],[3,0],[3,2],[3,3],[3,4],[3,5]]`, base
  `[[3,1],[4,2],[4,3],[4,7],[5,1],[5,2],[5,4],[5,6]]`); cut to audio frames / 2; standardise each head along the
  TOKEN axis; median filter 7 along time; mean of heads; keep rows from `<|notimestamps|>` to the last text
  token (row k looks at the sound of token k + 1); DTW on minus that; a word starts at the jump of its first row,
  50 frames a second.
  - The path starts at frame 0, so a window's first word starts at 0; the desktop's `snap_to_pauses` moves it.
- **Align** = his text as the tokens, one decoder call, no loop. **Transcribe** = greedy argmax with the KV cache,
  then the same alignment on the decoded tokens.

## Measured on the PC (2026-12-17), 64 s of LibriSpeech 1272-128104 (one reader, 5 utterances)

Reference: the desktop's faster-whisper small (int8, vad, word_timestamps, English); every list snapped with
`film/ffilm/voice.snap_to_pauses`. Word starts, |difference| over the matched words:

| | median | p90 | > 0.2 s |
|---|---|---|---|
| faster-whisper base | 0.02 | 0.07 | 3 of 141 |
| faster-whisper tiny | 0.12 | 0.22 | 17 of 141 |
| mine base, transcribe (JS, headless Chromium, ort-web 1.31.1 wasm 1 thread) | 0.02 | 0.08 | 4 of 131 |
| mine base, align | 0.02 | 0.07 | 8 of 137 |
| mine tiny, transcribe | 0.12 | 0.22 | 14 of 120 |
| mine tiny, align | 0.14 | 0.21 | 15 of 137 |

The faster-whisper rows ran on the whole 64 s file (141 matched words); mine ran on the same speech as three windows of
24, 10 and 30 s (cut between utterances), with faster-whisper small run on each window as the reference (143 words).
(One word, the last "a" at 64.4 s, is 4.2 s off in all: faster-whisper put it at the very end of the audio.)

Time in Chromium on the PC (1 thread), per 30 s window: mel ~0.9 s, encoder tiny 1.4 s / base 2.9 s, decoder
align tiny 0.2-0.5 s / base 0.4-0.8 s, transcribe tiny 1.3-3.2 s / base 2.1-5.4 s. The int8 wasm kernels give a
slightly different tiny transcript than native onnxruntime (same mel); alignment of the same text is within 0.12 s.

## How to redo the comparison on a take he shares

The Whisper test page saves `whisper-step0-<time>.json`: `results[]` (model, mode, ms, words) and `wav16k` (base64
16-bit WAV at 16 kHz) on the last result. Decode the WAV, run faster-whisper small on it as above, snap both lists to
pauses, match words in order by their letters (difflib), and report median / p90 / count over 0.2 s.
