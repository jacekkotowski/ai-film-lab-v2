# Quick 3D drawings on the phone and the PC (2027-01-01)

**A plan only. Nothing is built.** His ask: a light SketchUp of our own (extrude, rotate, union and difference, maybe
sculpting), for situational maps, angles and topography, film slides, maybe 3D plots; off the grid; AI that works locally.

## Shape

- One web page, plain JavaScript like QuickFilm (no Vue: the screen is a canvas and a few buttons). Opens in a PC browser
  and, in an APK, on the phone.
- three.js draws; `manifold-3d` does extrude, revolve, join, drill (numbers: `docs/tech/manifold-3d.md`).
- **The drawing is a text file, a list of steps** (`.json`), not a mesh. His finger, Claude on the PC and any AI write the
  same steps; each step can be changed later and everything after it is worked out again. Metres and degrees only.

```
{"units": "m", "steps": [
  {"id": "wall",  "do": "extrude", "outline": [[0,0],[8,0],[8,0.3],[0,0.3]], "height": 2.5},
  {"id": "pipe",  "do": "cylinder", "r": 0.1, "length": 1, "at": [4,-0.3,1.2], "turn": [-90,0,0]},
  {"id": "holed", "do": "drill", "from": "wall", "with": "pipe"}]}
```

## Steps, each useful alone, each only on his yes

0. **Try BlockBuilder Studio** on his phone first (offline, Android, push/pull and booleans by its own site; not tried by
   us). If it is enough for free drawing, we build only step 2.
1. **Draw:** outline on a grid, pull it up, move, turn by a typed angle, join, drill, undo, save and open, PNG 1080x1920.
2. **Map:** terrain from an elevation grid (GUGiK, downloaded before, kept on the phone), contours, height times N said on
   the picture, points, a line of sight with distance, bearing and slope. A brush that raises and lowers the ground.
3. **Film:** a turn round the model as a clip for a slide; 3D plots (surface z = f(x, y), 3D bars, points).
4. **AI:** a sentence becomes steps, checked by rules and shown before they count. First Gemini (his key, as in QuickFilm),
   then a small model on the phone, measured on 20 of his sentences before it is offered.

Not in it: free sculpting of a mesh (Nomad Sculpt exists), rounded edges, .skp files, materials, shadows for show.

## Open, for him

1. Is step 1 or step 2 first?  2. Phone first or PC first?  3. An app of its own, or a page in QuickFilm?
