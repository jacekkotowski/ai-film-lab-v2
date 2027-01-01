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

## Fingers and palettes (his ask, the same day; picture: `touch-mockup.png`, a drawing, nothing works)

Facts and sources: `docs/tech/touch-3d.md`.

1. **Two fingers are always the camera** (drag = slide, pinch = nearer). They never change a shape. No twisting of shapes.
2. **One finger:** on a handle it changes the shape; anywhere else it turns the view; while drawing it draws, and a blue
   frame round the screen says so.
3. **Tap = the likely tool comes by itself:** a face gets an arrow and a number, a shape gets move arrows, two shapes get
   Join / Drill. One set of handles at a time.
4. **Hold (about 0.35 s, a buzz) = a ring of four round the finger**, for the thing under it; slide towards one, let go;
   let go in the middle = nothing. Always the same four places. Never more than four, never a second ring.
   Face: Pull, Turn, Size, Drill. Empty ground: Outline, Box, Cylinder, Point. A dimension: Type, Lock, Hide, Delete.
5. **Everything in a ring is also a button** at the bottom once the thing is tapped; the ring is only the quick way.
6. **Turn:** one ring, its handle outside the shape, a click every 15 degrees, finer the farther the finger goes out.
7. **A point:** a loupe above the finger, snapping to corners, middles and the grid; the point counts when he lets go.
8. **Every number can be tapped and typed.** The finger is for about, the number is for exact.
9. Nothing starts at the left or right edge (Android's Back). Undo is a button.

## Dimensions and a photo

- Dimensions: length, height, angle (also bearing and slope). Tap one and type: the shape follows.
- **Three kinds, never mixed up:** typed by him (amber); worked out (blue, with "≈" and its likely error from a photo);
  the AI's word ("?", until he taps it).
- **Photo, no AI, offline:** tap the four corners of something he knows (a door, a sheet), type its two sides; then every
  length on the same wall or floor is worked out. Simulated, not tried on a photo: see the facts file.
- **Photo with AI (Gemini):** it only names things and proposes their corners; he drags them right. Sizes come from the
  known thing, never from the AI. Then each becomes a box with its measures, standing on the floor.
- Not possible from one photo: what is hidden, and depth off the known surface (a box needs its base on the known floor).

## Blender

The same file goes to Blender as it is: z up, metres, degrees turned x then y then z. Tried with Blender 5.2.1 (facts file).
One small script in `fly/` would read it: each step a named object, drill and join as modifiers he can still change.
Also a `.glb` for everything else. One way only: changes made in Blender do not come back into the step file.

## New order proposed

1 Draw with the ring and dimensions (+ the Blender script) -> 2 Measure from a photo, offline -> 3 Map -> 4 Film -> 5 AI.

## Built (step 1, version 0.1, 2027-01-01): the app QuickSolid, repo `apk-quicksolid`

As planned, and added on his word the same day:
- **The whole screen is the drawing** (he had tried BlockBuilder): Android's bars hidden, the idle buttons under 4 % of the screen
  (tested). The view turns 0.55 degrees a pixel, from the 3rd pixel on.
- **Lathe:** half an outline beside an upright axis.
- **Magnets and helper lines:** edges, middle, thirds and quarters of a side; the ends, middle and height of other shapes; same
  size; level with earlier corners; right angle and parallel; else the grid. Green dashed line, a word, a small buzz. 13 px reach
  (chosen, not measured). Magnets can be turned off and the grid fixed in the menu.
- **From SketchUp** (its help pages): a side tapped twice repeats the last pull; a moved copy is repeated N times.
- **Not three.js:** the app draws with WebGL itself (one file), so the only library is manifold-3d.

Different from the plan: a measure has Type and Delete, not Lock and Hide. Left out: guide lines of his own that stay (the ends and
middle of a measure catch a finger, so a measure does that job).

## Sculpting: the proposal (built as 0.2, below)

He asked for a "mesh sculpture magnet" and likes the early Rhino for its direct mesh editing. Proposal:
1. **Magnet:** hold on a surface, pull; the surface follows, strongest under the finger and fading to a radius he sees as a circle.
   Kept in the file as a step ("at, direction, how far, radius"), so it can be undone, typed and rebuilt in Blender.
2. **Points:** a shape's corners, edges and sides as handles to drag one by one, with the same magnets.
Both work on a refined mesh (manifold has `refineToLength` and `warp`; read in its type file, not tried).

## Built: 0.2 (2027-01-01)

- **Sculpt:** a finger on the shape pulls its surface, a circle shows how wide. A pull is kept in its step: `pulls: [{p, v, r}]`; a point
  t = distance / r away goes along by (1 - t^2)^2 of v. Typed, undone, and rebuilt by `drawing.py` (same formula, other triangles).
- **Points:** an outline's or a lathe profile's corners dragged one by one, added and removed. Not on a shape that is already pulled.
- **Between shapes:** any corner or middle taken by the finger goes onto a corner, middle, third, quarter, edge or side of another shape;
  moving by the middle, corners at the same height catch each other; sides of turned shapes touch or come in line; halfway between two;
  the same gap as the next pair; turning stops parallel. The gap to the next shape is a number to type.
- Left out: the wider mesh editing of Rhino (single points of a pulled surface), joining two edges to weld them.
- **Lathe again** (he could not build anything with 0.1's: "I should be able to just draw the surface with minimal thickness of one point and
  rotate it"): one stroke beside the axis becomes a wall, a hundredth of its size thick; typed, 0 = solid. 0.1 asked for a closed half in the right
  order, with the axis standing in the wall. New shapes also came up inside the wall; now on free ground in front.
