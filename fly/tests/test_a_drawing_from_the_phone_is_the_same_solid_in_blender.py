"""
A drawing from the phone is the same solid in Blender.

fixtures/drawing.json was made by QuickSolid's own code (a wall with a hole, a
cut and a turned wing; a lathe shape with a hole), drawing.solids.json holds
the volume and the corners the app works out for it. Blender must come to the
same. Needs Blender (or the bpy package); without it the test is skipped.

    python -m unittest discover tests
"""

import base64
import json
import math
import shutil
import struct
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
RIG = HERE.parent / "library" / "rigs" / "drawing.py"
CHECK = """
import bpy, bmesh, json, sys
bpy.ops.wm.open_mainfile(filepath=sys.argv[-1])
deps, out = bpy.context.evaluated_depsgraph_get(), {}
for o in bpy.context.scene.objects:
    b = bmesh.new(); b.from_mesh(o.evaluated_get(deps).to_mesh()); b.transform(o.matrix_world)
    p = [v.co for v in b.verts]
    out[o.name] = {"volume": b.calc_volume(signed=True), "min": [min(q[i] for q in p) for i in range(3)], "max": [max(q[i] for q in p) for i in range(3)], "hidden": o.hide_render, "mods": [m.name for m in o.modifiers]}
print("RESULT" + json.dumps(out))
"""

THINGS = """
import bpy, json, sys
bpy.ops.wm.open_mainfile(filepath=sys.argv[-1])
out = {}
for o in bpy.context.scene.objects:
    if o.type == "EMPTY":
        out[o.name] = {"way": list(o.matrix_world.to_3x3().col[2])}; continue
    p = [o.matrix_world @ v.co for v in o.data.vertices]
    out[o.name] = {"min": [min(q[i] for q in p) for i in range(3)], "max": [max(q[i] for q in p) for i in range(3)], "mesh": o.data.name, "colors": sorted({o.data.materials[f.material_index].name for f in o.data.polygons if o.data.materials})}
print("RESULT" + json.dumps(out))
"""


def runner():
    """The command that runs a script in Blender, or None."""
    blender = shutil.which("blender") or r"C:\Program Files\Blender\blender.exe"
    if Path(blender).exists():
        return lambda script, arg: [blender, "-b", "-P", str(script), "--", str(arg)]
    if subprocess.run([sys.executable, "-c", "import bpy"], capture_output=True).returncode == 0:
        return lambda script, arg: [sys.executable, str(script), "--", str(arg)]
    return None

FILM = """
import bpy, bmesh, json, sys
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
bpy.ops.wm.open_mainfile(filepath=sys.argv[-1])
s, out, IDS = bpy.context.scene, [], %r
for n in %r:
    s.frame_set(n)
    bpy.context.view_layer.update()
    see = [world_to_camera_view(s, s.camera, Vector(p)) for p in ((0, 0, 0), (3, 1, 2))]
    deps, size = bpy.context.evaluated_depsgraph_get(), {}
    for i in IDS:
        b = bmesh.new(); b.from_mesh(bpy.data.objects[i].evaluated_get(deps).to_mesh()); b.transform(bpy.data.objects[i].matrix_world)
        size[i] = b.calc_volume()
    out.append({"size": size, "pix": [[v.x * 1080, (1 - v.y) * 1920] for v in see],
                "world": [list(bpy.data.objects[i].matrix_world @ Vector((1, .5, .25))) for i in IDS]})
print("RESULT" + json.dumps({"range": [s.frame_start, s.frame_end, s.render.fps, s.render.resolution_x, s.render.resolution_y], "at": out}))
"""


class TestDrawing(unittest.TestCase):
    def test_volumes_and_corners_are_the_apps(self):
        run = runner()
        if not run:
            self.skipTest("no Blender here")
        with tempfile.TemporaryDirectory() as tmp:
            tmp = Path(tmp)
            drawing = tmp / "drawing.json"
            shutil.copy(HERE / "fixtures" / "drawing.json", drawing)
            done = subprocess.run(run(RIG, drawing), capture_output=True, text=True)
            self.assertTrue((tmp / "drawing.blend").exists(), done.stdout + done.stderr)
            self.assertGreater((tmp / "drawing.glb").stat().st_size, 1000)
            check = tmp / "check.py"
            check.write_text(CHECK)
            said = subprocess.run(run(check, tmp / "drawing.blend"), capture_output=True, text=True)
            got = json.loads(said.stdout.split("RESULT")[1].splitlines()[0])
        for name, want in json.loads((HERE / "fixtures" / "drawing.solids.json").read_text()).items():
            self.assertFalse(got[name]["hidden"])
            self.assertAlmostEqual(got[name]["volume"], want["volume"], delta=1e-4)
            for end in ("min", "max"):
                for a, b in zip(got[name][end], want[end]):
                    self.assertAlmostEqual(a, b, delta=1e-4)
        self.assertEqual(got["shape1"]["mods"], ["drill hole1", "drill cut1", "join shape2"])
        self.assertIn("measure1 8.000 m", got)

    def test_a_surface_pulled_by_the_magnet_is_pulled_in_blender_too(self):
        run = runner()
        if not run:
            self.skipTest("no Blender here")
        box = {"id": "box", "do": "extrude", "outline": [[0, 0], [4, 0], [4, 4], [0, 4]], "height": 4, "pulls": [{"p": [2, 2, 4], "v": [0, 0, 1], "r": 1}]}
        hole = {"id": "hole", "do": "cylinder", "r": 0.1, "length": 4.1, "at": [2, 2, 4.05], "turn": [180, 0, 0], "on": "box", "over": 0.05, "through": True}
        drilled = [box, hole, {"id": "solid", "do": "drill", "from": "box", "with": "hole"}]
        with tempfile.TemporaryDirectory() as tmp:
            tmp = Path(tmp)
            (tmp / "d.json").write_text(json.dumps({"steps": drilled}))
            done = subprocess.run(run(RIG, tmp / "d.json"), capture_output=True, text=True)
            self.assertTrue((tmp / "d.blend").exists(), done.stdout + done.stderr)
            (tmp / "check.py").write_text(CHECK)
            said = subprocess.run(run(tmp / "check.py", tmp / "d.blend"), capture_output=True, text=True)
            got = json.loads(said.stdout.split("RESULT")[1].splitlines()[0])["box"]
        self.assertAlmostEqual(got["volume"], 64 + math.pi / 3 - math.pi * 0.01 * 5, delta=0.03)      # the hill: pi r^2 h / 3, as the app's own test
        self.assertAlmostEqual(got["max"][2], 4.98, delta=0.02)     # its top is drilled away: the hole stays open

    def test_areas_and_crossing_bearings_come_along(self):
        run = runner()
        if not run:
            self.skipTest("no Blender here")
        box = {"id": "box", "do": "extrude", "outline": [[0, 0], [4, 0], [4, 4], [0, 4]], "height": 4}
        found = [{"id": "area1", "kind": "area", "points": [{"p": p} for p in ([0, 0, 0], [30, 0, 0], [30, 40, 30], [0, 40, 30])]},
                 {"id": "cross2", "kind": "cross", "points": [{"p": [0, 0, 0]}, {"p": [100, -100, 0]}], "ways": [90, 0], "found": [100, 0, 2]},
                 {"id": "cross3", "kind": "cross", "points": [{"p": [0, 0, 0]}], "ways": [90], "found": None}]
        with tempfile.TemporaryDirectory() as tmp:
            tmp = Path(tmp)
            (tmp / "d.json").write_text(json.dumps({"steps": [box], "measures": found, "geo": [50.2, 19.8]}))
            done = subprocess.run(run(RIG, tmp / "d.json"), capture_output=True, text=True)
            self.assertTrue((tmp / "d.blend").exists(), done.stdout + done.stderr)
            (tmp / "check.py").write_text('import bpy, json, sys\nbpy.ops.wm.open_mainfile(filepath=sys.argv[-1])\nprint("RESULT" + json.dumps({o.name: [len(o.data.edges), [list(v.co) for v in o.data.vertices]] for o in bpy.data.objects if o.type == "MESH"}))')
            said = subprocess.run(run(tmp / "check.py", tmp / "d.blend"), capture_output=True, text=True)
            got = json.loads(said.stdout.split("RESULT")[1].splitlines()[0])
        self.assertEqual(got["area1 1200.0 m2"][0], 4)
        self.assertEqual(got["cross2 bearings"][0], 2)
        self.assertEqual(got["cross2 bearings"][1][-1], [100, 0, 2])
        self.assertEqual(got["cross3 bearings"][0], 0)

    def test_things_of_the_library_their_colours_and_north_come_along(self):
        run = runner()
        if not run:
            self.skipTest("no Blender here")
        with tempfile.TemporaryDirectory() as tmp:
            tmp = Path(tmp)
            shutil.copy(HERE / "fixtures" / "things.json", tmp / "d.json")
            done = subprocess.run(run(RIG, tmp / "d.json"), capture_output=True, text=True)
            self.assertTrue((tmp / "d.blend").exists(), done.stdout + done.stderr)
            (tmp / "check.py").write_text(THINGS)
            said = subprocess.run(run(tmp / "check.py", tmp / "d.blend"), capture_output=True, text=True)
            got = json.loads(said.stdout.split("RESULT")[1].splitlines()[0])
        for name, want in json.loads((HERE / "fixtures" / "things.solids.json").read_text()).items():
            for end in ("min", "max"):
                for a, b in zip(got[name][end], want[end]):
                    self.assertAlmostEqual(a, b, delta=1e-3, msg=f"{name} {end}")
            self.assertEqual(sorted(got[name]["colors"]), sorted(want["colors"]), name)
        self.assertEqual(got["person1"]["mesh"], got["person3"]["mesh"])     # one mesh for both
        for a, b in zip(got["north"]["way"], (0.5, math.sqrt(3) / 2, 0)):       # 30 degrees clockwise from y
            self.assertAlmostEqual(a, b, delta=1e-5)
        self.assertTrue(any(n.startswith("measure1 5.000 m") for n in got), list(got))

    def test_the_terrain_is_the_same_ground_with_its_colours_and_a_hole_where_no_height_is(self):
        run = runner()
        if not run:
            self.skipTest("no Blender here")
        v = [0, 100, 200, 300, 65535, 500]              # 3 points east, 2 north; cm above 1 m
        ground = {"nx": 3, "ny": 2, "cell": 10, "at": [-10, -5], "low": 1, "unit": 0.01, "zero": 200, "every": 1, "z": base64.b64encode(struct.pack("<6H", *v)).decode()}
        drawing = {"steps": [], "terrain": ground, "north": 20, "sun": [70, 30], "measures": [{"id": "m", "points": [{"p": [0, 0, 0]}, {"p": [3, 0, 0]}], "sight": [4, 0]}, {"id": "station1", "kind": "station", "eye": 1.5, "points": [{"p": [1, 2, 0], "name": "S1"}, {"p": [4, 6, 1.5], "name": "P1"}, {"p": [1, 9, 0], "name": "P2"}]}, {"id": "point1", "kind": "point", "points": [{"p": [5, 5, 1], "name": "P3"}]}]}
        with tempfile.TemporaryDirectory() as tmp:
            tmp = Path(tmp)
            (tmp / "d.json").write_text(json.dumps(drawing))
            done = subprocess.run(run(RIG, tmp / "d.json"), capture_output=True, text=True)
            self.assertTrue((tmp / "d.blend").exists(), done.stdout + done.stderr)
            self.assertIn("1 solid(s): terrain", done.stdout)
            glb = (tmp / "d.glb").read_bytes()
            (tmp / "check.py").write_text("import bpy, json, sys\nbpy.ops.wm.open_mainfile(filepath=sys.argv[-1])\no = bpy.data.objects['terrain']\nprint('RESULT' + json.dumps({'v': [list(v.co) for v in o.data.vertices], 'f': len(o.data.polygons), 'up': min(p.normal.z for p in o.data.polygons), 'zero': o['zero'], 'c': [list(c.color) for c in o.data.color_attributes['height'].data], 'names': [x.name for x in bpy.data.objects], 'rays': [list(v.co) for v in bpy.data.objects['station1 sightings'].data.vertices], 'edges': len(bpy.data.objects['station1 sightings'].data.edges), 'sun': list(bpy.data.objects['sun'].matrix_world.col[2])[:3], 'p3': list(bpy.data.objects['point1 P3'].location)}))")
            said = subprocess.run(run(tmp / "check.py", tmp / "d.blend"), capture_output=True, text=True)
            got = json.loads(said.stdout.split("RESULT")[1].splitlines()[0])
        want = [[-10, -5, 1], [0, -5, 2], [10, -5, 3], [-10, 5, 4], [10, 5, 6]]
        for a, b in zip(got["v"], want, strict=True):
            for x, y in zip(a, b):
                self.assertAlmostEqual(x, y, delta=1e-5)
        self.assertEqual((got["f"], got["zero"]), (1, 200))      # of four triangles three need the missing height
        self.assertGreater(got["up"], 0)
        self.assertGreater(got["c"][0][1], got["c"][0][0])       # low: green
        self.assertGreater(got["c"][4][0], got["c"][4][1])       # high: brown
        self.assertIn(b"COLOR_0", glb)
        for a, b in zip(got["sun"], [3 ** 0.5 / 2, 0, 0.5]):      # 70 degrees from a north 20 degrees east of y: due x
            self.assertAlmostEqual(a, b, delta=1e-5)
        self.assertIn("m 5.000 m", got["names"])                 # the eye 4 m over its point
        self.assertEqual((got["rays"], got["edges"], got["p3"]), ([[1, 2, 1.5], [1, 2, 0], [4, 6, 1.5], [1, 9, 0]], 3, [5, 5, 1]))

    def test_a_real_place_comes_with_its_houses_and_ways(self):
        run = runner()
        if not run:
            self.skipTest("no Blender here")
        with tempfile.TemporaryDirectory() as tmp:       # a house with a courtyard, a higher one, a road
            tmp = Path(tmp)
            shutil.copy(HERE / "fixtures" / "place.json", tmp / "d.json")
            done = subprocess.run(run(RIG, tmp / "d.json"), capture_output=True, text=True)
            self.assertTrue((tmp / "d.blend").exists(), done.stdout + done.stderr)
            self.assertIn("3 solid(s)", done.stdout)
            (tmp / "check.py").write_text("import bpy, json, sys\nbpy.ops.wm.open_mainfile(filepath=sys.argv[-1])\nprint('RESULT' + json.dumps({o.name: {'up': sum(p.area for p in o.data.polygons if p.normal.z > 0.9), 'top': max(v.co.z for v in o.data.vertices), 'color': o.data.materials[0].name} for o in bpy.data.objects if o.type == 'MESH'}))")
            said = subprocess.run(run(tmp / "check.py", tmp / "d.blend"), capture_output=True, text=True)
            got = json.loads(said.stdout.split("RESULT")[1].splitlines()[0])
        roofs, road = got["buildings #a9705a"], got["ways #8b9096"]
        self.assertAlmostEqual(roofs["up"], 100 - 16 + 36, delta=1e-3)
        self.assertEqual((roofs["top"], roofs["color"]), (9, "#a9705a"))
        self.assertAlmostEqual(road["up"], 80 * 4, delta=1e-2)
        self.assertIn("buildings #d3cbbb", got)

    def test_a_roof_pulled_from_a_line_with_its_hole_and_chimney_is_the_same_in_blender(self):
        run = runner()
        if not run:
            self.skipTest("no Blender here")
        with tempfile.TemporaryDirectory() as tmp:
            tmp = Path(tmp)
            shutil.copy(HERE / "fixtures" / "roof.json", tmp / "d.json")
            done = subprocess.run(run(RIG, tmp / "d.json"), capture_output=True, text=True)
            self.assertTrue((tmp / "d.blend").exists(), done.stdout + done.stderr)
            (tmp / "check.py").write_text(CHECK)
            said = subprocess.run(run(tmp / "check.py", tmp / "d.blend"), capture_output=True, text=True)
            got = json.loads(said.stdout.split("RESULT")[1].splitlines()[0])
        for name, want in json.loads((HERE / "fixtures" / "roof.solids.json").read_text()).items():
            self.assertAlmostEqual(got[name]["volume"], want["volume"], delta=1e-3)
            for end in ("min", "max"):
                for a, b in zip(got[name][end], want[end]):
                    self.assertAlmostEqual(a, b, delta=1e-4)

    def test_the_scenes_of_the_app_play_in_blender_picture_by_picture(self):
        run = runner()
        if not run:
            self.skipTest("no Blender here")
        want = json.loads((HERE / "fixtures" / "scenes.frames.json").read_text())
        with tempfile.TemporaryDirectory() as tmp:
            tmp = Path(tmp)
            shutil.copy(HERE / "fixtures" / "scenes.json", tmp / "d.json")
            done = subprocess.run(run(RIG, tmp / "d.json"), capture_output=True, text=True)
            self.assertTrue((tmp / "d.blend").exists(), done.stdout + done.stderr)
            (tmp / "check.py").write_text(FILM % (want["ids"], [f["n"] for f in want["at"]]))
            said = subprocess.run(run(tmp / "check.py", tmp / "d.blend"), capture_output=True, text=True)
            self.assertIn("RESULT", said.stdout, said.stderr)
            got = json.loads(said.stdout.split("RESULT")[1].splitlines()[0])
        self.assertEqual(got["range"], [1, want["frames"], 24, 1080, 1920])
        for g, w in zip(got["at"], want["at"]):
            for a, b in zip(sum(g["world"], []), sum(w["world"], [])):
                self.assertAlmostEqual(a, b, delta=1e-4)
            for i, v in w["volume"].items():
                self.assertAlmostEqual(g["size"][i], v, delta=2e-3, msg=f'{i} in picture {w["n"]}')
            for a, b in zip(sum(g["pix"], []), sum(w["pix"], [])):       # the same picture, to a tenth of a pixel
                self.assertAlmostEqual(a, b, delta=0.1)


if __name__ == "__main__":
    unittest.main()
