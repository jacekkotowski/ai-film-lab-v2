# manim-web — Manim ported to TypeScript (browser, 2D + 3D)

Read 2026-12-06 from a web search only (search snippets, NOT the repo or the
docs themselves; no code run, no version pinned). For the planned thin
desktop + Android app, as the stand-in for Manim (Python Manim can't run on a phone).

- Repo: https://github.com/maloyan/manim-web — docs: https://maloyan.github.io/manim-web
- `npm install manim-web` (works with Vite); a CDN build exists. MIT (as reported).
- 2D drawn on Canvas; 3D (Surface3D, spheres, tori, orbit controls on
  NumberPlane3D) through three.js / WebGL. So three.js comes with it.
- TeX by KaTeX (no LaTeX install) — not the same glyphs as our Manim stills.
- A py2ts converter: about 170 built-in Manim classes; our own helpers
  (`aimanim/kit.py`) would need porting by hand.
- Traps reported in the Show HN (Feb 2026): text looks fuzzy (the big "M"
  of the logo example); the 3D light-source example had no working
  directional light.
- Young project: Show HN Feb 2026, a few hundred GitHub stars.
- MEASURED 2026-12-06 (step 0, apk-quickfilm 78176fc, headless Chromium,
  software GL, NOT a phone): sr-likes ported word for word, 5 steps. Text
  sharpness (Laplacian variance / contrast, first code line): default 0.024
  (fuzzy), dpr 2 0.023, pixel snap 0.022, **mipmaps off 0.044**, **"exact"
  frame size (1 text-canvas px = 1 screen px) 0.043**, plain Canvas 2D 0.042.
  Cause (agent's reading of the source, numbers agree): text canvas drawn at
  1.6x and minified with mipmaps. Vendored 0.42.0 browser build + fonts =
  3,679,643 B (three r186 inside). Fonts: JetBrains Mono for Consolas, Open
  Sans for Segoe UI (OFL; shapes differ; JetBrains ligatures off). Against
  real Manim: undecided (only the 1/4-size contact sheet; manimpango would not
  build in the container). 16.6 fps playing, software GL.
- Not checked: export to video (frame capture inside a WebView), speed on
  a phone, Android WebView WebGL support, whether `pub.dev/packages/manim_web`
  (a Dart/Flutter package with the same name) is related.
