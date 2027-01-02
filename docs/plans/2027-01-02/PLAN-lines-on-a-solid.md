# QuickSolid 0.6: draw a line on a solid and pull it (plan, not built)

His idea (2027-01-01): draw a line or a shape on the solid and shape the solid by pulling it; in SketchUp a line in the middle
of a rectangle, pulled up, is a roof.

## What goes wrong in SketchUp (forum threads, read 2027-01-01)
- The line slides sideways instead of going up (forums.sketchup.com/t/9031, 50006): one must press the up arrow.
- It does not move at all when new folds are needed (50643, 50006): one must hold Alt ("autofold").
- A line not exactly in the middle or not square gives a skewed roof (9031).
So: a pulled line goes one way only, the folds come by themselves, the line's ends are caught by middles and corners.

## The idea
1. Select a solid, **Line**, draw on one flat side. Ends are caught by middles of edges, corners, edges, the middle of the side, and the
   line by right angles. Coming back to the start makes a shape.
2. The line stays on the solid with one handle. Pulled: straight away from its side (up, on a top). A number: how far, or the slope
   in degrees (a roof's pitch).
3. What comes of it is decided by where the line ends, not by a choice:
   edge to edge = gable; ends inside = hip; one point = pyramid; bent line = L-roof with its valley; an edge of the solid = shed roof.
   Pushed in = a groove or valley.
4. A closed shape: straight sides (as Outline does today), or **Sloping** (a mound, a plinth, a dormer's base). One button switches.
5. Each end of a line has its own handle: a ridge that falls to one side.
6. The line can be tapped again later: pull, type, remove. A new line may be drawn on the slopes it made.

## In the file
A part gets `folds: [{pts, lines, v}]`, in its own axes, one after the other, beside `pulls`. The app also writes the corners and
triangles it worked out, so Blender reads them and needs no second copy of the folding (as with the lathe's `outline`).

## Tried (fold-trial.js, in Node, with the app's own manifold-3d; picture fold-trial.png)
11 shapes: each a closed solid for manifold; 7 volumes agree with their formula to 4 decimals, and the L-house with 225 + 75 = 300.
A chimney hole drilled through the gable: cut 3.1326, formula 3.1326. One fold 0.7 ms on the PC. Not tried: on a phone.
**Trap:** a line pushed through the bottom still gets "NoError" from manifold, with a nonsense volume (60). The app must stop it itself.
**Zigzag lines** give many folds, not wrong but not what one expects of a roof.

## Not in the first version
Lines on round sides (cylinder, lathe) and on surfaces pulled by the magnet; a line over an edge onto the next side; eaves that stand out.

## Built as 0.6 (2027-01-02)
As above, and, at his word ("allow perhaps an unclosed line to be extruded or pulled from the surface. Do it wisely."): an open line has
three uses, switched by one button: **Slopes** (the fold), **Wall** (it rises as a thin wall), **Groove** (it sinks in).
An open outline on the ground becomes walls too.
- In the file: `folds: [{pts, h, side, closed}]`, `pts` where they lie on the shape before any fold, so that lines, holes, chimneys and
  measures ride along when the house or an earlier roof changes. `folded` = corners and triangles for Blender.
- A surface that would run through itself is refused in words by the app's own check, as manifold does not notice it.
- Checked on the PC: volumes equal their formulas; 150 random lines on random boxes (those allowed are whole solids); Blender gives
  the same volume and corners for a roof with a falling ridge, a hole, a chimney and a groove.
