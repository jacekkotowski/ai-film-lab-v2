# Speech denoisers for the phone (looked up 2026-12-27, nothing built or run)

| | size | sample rate | PESQ, VCTK-DEMAND (noisy 1.97) | licence |
|---|---|---|---|---|
| RNNoise | 0.06 M parameters; our `sh.rnnn` 297,646 B | 48 kHz | 2.29 | see film/docs/decisions/0008 |
| DeepFilterNet (first, 2022) | 1.80 M parameters | 48 kHz | 2.81 | MIT or Apache 2.0, weights too |
| GTCRN | 0.05 M parameters | 16 kHz (from memory, not checked) | 2.87 | not checked |

- The scores are GTCRN's own table (https://github.com/Xiaobin-Rong/gtcrn), on test noise, not on Jacek's voice.
- DeepFilterNet3 is the newest of its family (https://github.com/Rikorose/DeepFilterNet). Its ONNX package: 7.7 MB, the "ll" one
  35 MB (search excerpt of issue 628, page not read). github.com's download of it was refused (403) in a cloud session.
- Its `--pf` post-filter "slightly over-attenuates very noisy sections": leave it off for consonants.
- A 16 kHz model has nothing above 8 kHz, so it takes the top of s and sh away: not for his films.
- Rule for any of them (decision 0008): the room under the words down 8 dB or more, 3-6 and 6-10 kHz moved by 1 dB or less.
