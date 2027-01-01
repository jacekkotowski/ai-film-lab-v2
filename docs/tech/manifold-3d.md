# manifold-3d and the 3D apps on Android (read and measured 2027-01-01)

- **manifold-3d 4.0.0** (npm, Apache-2.0): `manifold.wasm` 601,953 B + `manifold.js` 87,465 B (gzip 225,848 + 20,394).
  three.js 0.188.0 (MIT), unminified: core 1,500,994 B + module 675,006 B (gzip 298,249 + 134,644).
- Call: `const w = await Module(); w.setup();` then `w.Manifold.extrude([[[x,y],...]], h)`, `.revolve(...)`,
  `.cylinder(h, r1, r2, n)`, `a.add(b)`, `a.subtract(b)`, `.rotate([x,y,z])` in degrees, `.slice(z)` (a contour),
  `.volume()`, `.genus()` (1 = the hole goes through), `.status()`.
- Measured in Node in the cloud container, median of 21, NOT on a phone: load 14 ms (once); extrude 0.1; drill 2.5;
  revolve 0.4; join with a sphere 5.6; a box cut out of a 200 x 200 point terrain (159,996 triangles) 162; one contour 2.9 ms.
- Traps (read, not met): every shape must be freed with `.delete()` or the wasm memory fills; z is up there, y is up in
  three.js; no fillets. `three-bvh-csg` gave a closed solid in 22 of 1000 hard pairs (polydera.com, a competitor's test).
- **SketchUp on Android:** no modeller; the Viewer ended 2025-08-29 (help.sketchup.com, "End of Support - Viewer for
  Android"); SketchUp for Web does not support Android tablets (its forum, March 2025).
- Others: BlockBuilder Studio (offline, Android, push/pull, booleans, free for personal use, by its own site), Onshape
  (CAD in the cloud), Nomad Sculpt (sculpting). None tried.
- **Elevation of Poland:** GUGiK NMT, grid 1 m or 5 m, free, no account, Arc/Info ASCII GRID (gov.pl/web/gugik).
  Poland's X is north and Y is east.
- **A language model on the phone:** LiteRT-LM (developers.google.com/edge/litert-lm): FunctionGemma 289 MB; Gemma 4 E2B
  2.58 GB, 47 tokens/s on a Galaxy S26 Ultra's CPU. Not tried on his phone.
