# The desktop's find_focus (OpenCV 4.x), redone in plain Java

Written 2026-12-18 for QuickFilm 0.31 (`apk-quickfilm/app/src/pl/quickfilm/Focus.java`). The OpenCV facts below
were taken from what OpenCV does by default and then CHECKED by measurement, not read from the web: the Java gives
`film/ffilm/ingest.py find_focus` (opencv-python-headless 4.14.0, numpy 2.5.2) to 6 decimals on four synthetic
pictures (tests/PhotoT.java pic1-pic4: 0.298152,0.290350 / 0.690605,0.655485 / 0.499,0.499 / 0.685540,0.661938).

- `cv2.cvtColor(BGR2GRAY)` on uint8: `(4899 R + 9617 G + 1868 B + 8192) >> 14`.
- `cv2.Laplacian(grey, CV_32F, ksize=3)` is the kernel `[[2,0,2],[0,-8,0],[2,0,2]]` (ksize 1 would be the 4-neighbour
  `[[0,1,0],[1,-4,1],[0,1,0]]`), border BORDER_REFLECT_101 (`... 2 1 | 0 1 2 ... | n-2 ...`).
- `cv2.GaussianBlur(x, (0,0), sigmaX=s)` on a float picture: kernel size `round(s * 8 + 1) | 1` (uint8 would use
  `s * 6`), the same sigma for y, border REFLECT_101. A kernel wider than the picture reflects again and again.
- `np.percentile(x, 88)`: linear between the two nearest of the sorted values, rank `0.88 * (n - 1)`.
- A flat picture is NOT "centre": every value equals the 88th percentile, the mask is the whole picture, and its
  centroid is `(w - 1) / 2 / w` -> 0.499 for 400 px.
- The desktop resizes to 900 wide with `cv2.resize` (INTER_LINEAR); the phone with `Bitmap.createScaledBitmap(...,
  true)`. Not compared (no Android here): the points may differ a little on real photos.
- Speed, measured on the cloud PC: 0.7-1.3 s for a 900x1600 picture (the blur is 459 taps, separable). Phone: not
  measured.
