"""
A QuickSolid drawing (the .json the phone app saves) becomes a Blender scene.

    blender -b -P fly/library/rigs/drawing.py -- "<drawing>.json"

writes <drawing>.blend and <drawing>.glb beside it. Every shape is an object
with the name it has in the file. A hole or a joined part stays its own object
(hidden in renders, shown as wire) and works on its shape through a Boolean
modifier, so it can still be moved in Blender. It goes one way: what is
changed in Blender does not come back to the phone.
"""

import json
import math
import sys
from pathlib import Path

import bpy
import bmesh                          # after bpy: the bpy package brings it
from mathutils import Matrix, Vector

SEGMENTS = 64            # corners of a circle, as in the app (js/solids.js)
WORD = {"drill": "DIFFERENCE", "join": "UNION"}


def add_object(name, verts, faces, edges=()):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, list(edges), faces)
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    return obj


def prism(name, outline, height, low=0):
    n = len(outline)
    verts = [(x, y, low) for x, y in outline] + [(x, y, height) for x, y in outline]
    sides = [(i, (i + 1) % n, (i + 1) % n + n, i + n) for i in range(n)]
    return add_object(name, verts, [tuple(reversed(range(n))), tuple(range(n, 2 * n))] + sides)


def circle(r):
    return [(r * math.cos(2 * math.pi * i / SEGMENTS), r * math.sin(2 * math.pi * i / SEGMENTS)) for i in range(SEGMENTS)]


def lathe(name, outline):
    """outline: [distance from the axis, height], counter-clockwise, turned round z."""
    verts, rings = [], []
    for r, z in outline:
        start = len(verts)
        ring = [(0, 0, z)] if r < 1e-9 else [(x, y, z) for x, y in circle(r)]
        verts += ring
        rings.append([start + i % len(ring) for i in range(SEGMENTS)])
    faces = []
    for a, b in zip(rings, rings[1:] + rings[:1]):
        for i in range(SEGMENTS):
            j = (i + 1) % SEGMENTS
            face = list(dict.fromkeys((a[i], a[j], b[j], b[i])))   # a point on the axis is one corner, not two
            if len(face) > 2:
                faces.append(tuple(face))
    return add_object(name, verts, faces)


def bend(obj, pulls):
    """The app's magnet (js/model.js `bend`): each pull takes a point t = distance / r from p along by (1 - t^2)^2 of v.
    The surface is cut into triangles a sixth of the narrowest pull first (at most 45 along the shape), then moved."""
    size = max(obj.dimensions) if obj.dimensions.length else 0
    size = size or max(max(v.co[i] for v in obj.data.vertices) - min(v.co[i] for v in obj.data.vertices) for i in range(3))
    longest = max(min(q["r"] for q in pulls) / 6, size / 45)
    b = bmesh.new()
    b.from_mesh(obj.data)
    while True:
        bmesh.ops.triangulate(b, faces=[f for f in b.faces if len(f.verts) > 3])
        long = [e for e in b.edges if e.calc_length() > longest]
        if not long:
            break
        bmesh.ops.subdivide_edges(b, edges=long, cuts=1)
    for v in b.verts:
        for q in pulls:
            t = (v.co - Vector(q["p"])).length_squared / q["r"] ** 2
            if t < 1:
                v.co += Vector(q["v"]) * (1 - t) ** 2
    b.to_mesh(obj.data)
    b.free()


def outward(step, steps):
    """As in the app (js/model.js `outward`): a hole in a pulled surface starts so much farther out."""
    if step.get("on") and (step.get("through") or step.get("into")):
        return sum(math.hypot(*q["v"]) for q in steps[step["on"]].get("pulls", []))
    return 0


def put(obj, step):
    obj.rotation_euler = [math.radians(d) for d in step.get("turn", (0, 0, 0))]   # x, then y, then z
    obj.location = step.get("at", (0, 0, 0))


def measure(m, shapes):
    points = []
    for p in m["points"]:
        world = shapes[p["on"]].matrix_world if p.get("on") else Matrix()
        points.append(world @ Matrix.Translation(p["p"]).to_translation())
    if len(points) == 2:
        text = f"{(points[1] - points[0]).length:.3f} m"
    else:
        text = f"{math.degrees((points[0] - points[1]).angle(points[2] - points[1])):.1f} deg"
    obj = add_object(f"{m['id']} {text}", points, [], [(i, i + 1) for i in range(len(points) - 1)])
    obj.hide_render = True
    return obj


def build(drawing):
    """-> {id: object}; the id of a drill or join step gives the shape it changed."""
    made, parts = {}, {}
    steps = {s["id"]: s for s in drawing["steps"]}
    for step in drawing["steps"]:
        name, do = step["id"], step["do"]
        if do in WORD:
            shape, other = made[step["from"]], made[step["with"]]
            mod = shape.modifiers.new(f"{do} {other.name}", "BOOLEAN")
            mod.operation, mod.solver, mod.object = WORD[do], "MANIFOLD", other
            other.hide_render, other.display_type = True, "WIRE"
            made[name] = shape
            continue
        if do == "extrude":
            obj = prism(name, step["outline"], step["height"] + outward(step, steps))
        elif do == "cylinder":
            obj = prism(name, circle(step["r"]), step["length"], -outward(step, steps))
        elif do == "lathe":
            obj = lathe(name, step["outline"])
        else:
            raise SystemExit(f'Step "{name}": I do not know "{do}".')
        if step.get("pulls"):
            bend(obj, step["pulls"])
        put(obj, step)
        made[name] = parts[name] = obj
    bpy.context.view_layer.update()
    for m in drawing.get("measures", []):
        measure(m, parts)
    for step in drawing["steps"]:                 # what sits on a shape goes with it
        child = None
        if step["do"] in WORD:
            child, parent = made[step["with"]], made[step["from"]]
        if child and child is not parent and not child.parent:
            child.parent = parent
            child.matrix_parent_inverse = parent.matrix_world.inverted()
    bpy.context.view_layer.update()
    return made


def main(path):
    path = Path(path)
    drawing = json.loads(path.read_text(encoding="utf-8"))
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.scene.unit_settings.system = "METRIC"
    made = build(drawing)
    used = {s["with"] for s in drawing["steps"] if s["do"] in WORD}
    whole = {made[s["id"]] for s in drawing["steps"]} - {made[i] for i in used}
    blend, glb = path.with_suffix(".blend"), path.with_suffix(".glb")
    bpy.ops.wm.save_as_mainfile(filepath=str(blend))
    for obj in bpy.context.scene.objects:
        obj.select_set(obj in whole)
    bpy.ops.export_scene.gltf(filepath=str(glb), use_selection=True, export_apply=True)
    print(f"{len(whole)} solid(s): {', '.join(sorted(o.name for o in whole))}")
    print(blend)
    print(glb)


if __name__ == "__main__":
    args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:]
    if len(args) != 1:
        raise SystemExit('blender -b -P fly/library/rigs/drawing.py -- "<drawing>.json"')
    main(args[0])
