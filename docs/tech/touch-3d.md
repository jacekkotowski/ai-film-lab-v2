# Drawing in 3D with a finger, measuring from a photo, the step file in Blender (2027-01-01)

Read from search excerpts and product pages unless it says measured. No app was tried on a phone.

**Palettes and gestures**
- Shapr3D: picks the tool from what is selected (face -> offset, closed sketch -> extrude, body -> move). Touch mode: the
  screen's frame glows when one finger belongs to the tool; two fingers keep the camera.
- BlockBuilder Studio (phone): six buttons at the bottom, a sheet for properties, a long-press ring of four (Duplicate, Hide,
  Group, Delete), touch handles 1.6 times bigger. In Android it is a web app (beta): blockbuilder-app.pages.dev.
- Nomad Sculpt: two-finger tap = undo; long press or swipe up on a button opens its options.
- IngeTrazo (GPL, desktop, an open SketchUp; reads .skp): a ring whose places never move; dead zone in the middle.
- Ring ("marking menu", Kurtenbach and Buxton 1993): errors grow with the number of choices; about 5% already with 8
  directions in one ring. Autodesk's field study: a mark is 3.5 times faster than the menu; the menu opened after 1/3 s.
- tBox (CHI 2011) and DS3 (2010): moving and turning kept apart; handles close together are hard to hit by finger.
- Shift (CHI 2007): a loupe above the finger: far fewer misses on small targets than a bare touch.
- Hoober 2017: 7 mm targets are enough in the middle of a phone, about 12 mm in the corners.
- Android: Back is a swipe from the left or right edge; an app may keep at most 200 dp of an edge. Web: `touch-action: none`
  on the canvas; `pointercancel` = the gesture was taken away, not finished. Vibration only after a first tap.

**A length from one photo** (four corners of a known rectangle -> plane homography). SIMULATED 2027-01-01, not a real photo:
12 MP, 4 m away, wall turned 30 degrees, a 2.0 m length, 3000 runs; error = median / 95th percentile, no lens distortion:

| known thing | taps off by 2 px | 5 px | 15 px |
|---|---|---|---|
| door 0.9 x 2.0 m | 0.4 / 1.2 % | 1.0 / 3.0 % | 3.1 / 9.3 % |
| A4 sheet | 3.2 / 10 % | 8.7 / 40 % | useless |

A4 at 1.5 m for a 0.8 m length, 5 px: 2.7 / 8.1 %. One known length without correcting the perspective: -10 %.
So: the known thing about as big as what is measured, on the same surface, corners placed with a loupe.
- fSpy does the three-axis version (camera from vanishing points); GPL-3.0: use the published maths, not its code.
- AI guessing sizes: SpatialRGPT-Bench (2024): GPT-4V within 25% of the truth in about 25-51% of the questions;
  BOP-Refer (2026): 3D boxes often off in depth by more than the object's size. Gemini gives points and boxes as
  [y, x], 0-1000 of the picture, which is what we need from it.
- Phone AR ruler: a 2022 test, five Galaxy phones, 1 m: the worst readings 6 to 25 cm off (devrives.com).

**The step file in Blender. MEASURED** with bpy 5.2.1 (his version) against manifold-3d 4.0.0, 5 steps (wall, pipe, drill, an
L turned 20/35/50 degrees, join): volumes equal within 0.000001 m3, bounding boxes equal to 4 decimals; saved as .blend with
"drill" and "join" still modifiers, and as .glb.
- Blender's Boolean modifier has the same library inside since 4.5: `modifier.solver = 'MANIFOLD'`.
- manifold `rotate([x,y,z])` = Blender's default XYZ euler. Both z up; three.js is y up (turn only for drawing).
- A copied object keeps its modifiers, so a later step stacks on an earlier one.
- Without a Blender: `uv pip install bpy==5.2.1` (Python 3.13, about 400 MB).

**What SketchUp catches ("inference", help.sketchup.com, search excerpts read 2027-01-01).** Points: endpoint, midpoint, arc midpoint,
intersection, on face, on edge, centre, guide point. Lines: along an axis, parallel, perpendicular, extend edge, tangent. Shapes: square and
others. Shift or the arrow keys lock a direction; on the iPad locks are buttons and last for one action. A number may be typed during
or right after a move. Arrays: after a copy, give the number of copies. The iPad's tape measure also sets guides, and has buttons to hide
or delete them. QuickSolid has the endpoint, midpoint, centre, divisions, parallel, right angle, level and same-size catches.

**From a cloud session** maven.google.com sends every file on to dl.google.com, which the network refused until
2027-01-01; the environment `quickfilm-and-film-lab` now allows it, so the SDK's build tools can be fetched and an APK built there.

**A tap on a canvas that opens a sheet:** Android then makes a click of the same tap, and it lands on the sheet. `touchstart` with
`preventDefault()` on the canvas stops it (found by QuickSolid's touch test).

**A held finger by a timer** (`setTimeout` from `pointerdown`): when the page is busy the timer runs before the "up" that came earlier, and a tap
becomes a hold. Compare `timeStamp` of up and down (QuickSolid, found on GitHub's slow machine).

**localStorage in an Android WebView is written late:** an app force-stopped right after a change lost that change (QuickSolid, seen in the
emulator, 2027-01-01). What must not be lost goes through a bridge into a file (`FileOutputStream`, `getFD().sync()`, rename).
