"""
A QuickSolid drawing (the .json the phone app saves) becomes a Blender scene.

    blender -b -P fly/library/rigs/drawing.py -- "<drawing>.json"

writes <drawing>.blend and <drawing>.glb beside it. Every shape is an object
with the name it has in the file. A hole or a joined part stays its own object
(hidden in renders, shown as wire) and works on its shape through a Boolean
modifier, so it can still be moved in Blender. It goes one way: what is
changed in Blender does not come back to the phone.
"""

import base64
import json
import math
import struct
import sys
from pathlib import Path

import bpy
import bmesh                          # after bpy: the bpy package brings it
from mathutils import Euler, Matrix, Vector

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


def circle(r, n=SEGMENTS):
    return [(r * math.cos(2 * math.pi * i / n), r * math.sin(2 * math.pi * i / n)) for i in range(n)]


def lathe(name, outline, n=SEGMENTS):
    """outline: [distance from the axis, height], counter-clockwise, turned round z."""
    verts, rings = [], []
    for r, z in outline:
        start = len(verts)
        ring = [(0, 0, z)] if r < 1e-9 else [(x, y, z) for x, y in circle(r, n)]
        verts += ring
        rings.append([start + i % len(ring) for i in range(n)])
    faces = []
    for a, b in zip(rings, rings[1:] + rings[:1]):
        for i in range(n):
            j = (i + 1) % n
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
        if steps[step["on"]].get("folds"):
            far = sum(max(map(abs, f.get("h", [f.get("out", 0)]))) for f in steps[step["on"]]["folds"])
            sizes = [max(c) - min(c) for c in zip(*step["outline"])] if "outline" in step else [step["r"] * 2]
            return round(min(far, max(sizes)), 6)
        return sum(math.hypot(*q["v"]) for q in steps[step["on"]].get("pulls", []))
    return 0


def put(obj, step):
    obj.rotation_euler = [math.radians(d) for d in step.get("turn", (0, 0, 0))]   # x, then y, then z
    obj.location = step.get("at", (0, 0, 0))


def measure(m, shapes):
    points = []
    for p in m["points"]:
        world = shapes[p["on"]].matrix_world if p.get("on") else Matrix()
        where, turn, _ = world.decompose()        # without the scale of a library thing: p is in metres
        points.append(where + turn @ Vector(p["p"]) + Vector((0, 0, m["sight"][len(points)] if m.get("sight") else 0)))
    if m.get("kind") == "area":                   # its rim, closed, and how much it is on the map
        n = len(points)
        flat = abs(sum(points[i].x * points[(i + 1) % n].y - points[(i + 1) % n].x * points[i].y for i in range(n))) / 2
        obj = add_object(f"{m['id']} {flat:.1f} m2", points, [], [(i, (i + 1) % n) for i in range(n)])
        obj.hide_render = True
        return obj
    if m.get("kind") == "cross":                  # bearings from known places, and where they meet (the app wrote it down)
        found = [Vector(m["found"])] if m.get("found") else []
        obj = add_object(f"{m['id']} bearings", points + found, [], [(i, len(points)) for i in range(len(points))] if found else [])
        obj.hide_render = True
        return obj
    if m.get("kind") in ("station", "point"):     # a station: the instrument, a line to each target; a named point: an empty with its name
        made = []
        for p, q in zip(m["points"], points):
            e = bpy.data.objects.new(f"{m['id']} {p['name']}", None)
            bpy.context.collection.objects.link(e)
            e.location, e.empty_display_size = q, 0.2
            made.append(e)
        if m["kind"] == "point":
            return made[0]
        eye = points[0] + Vector((0, 0, m["eye"]))
        obj = add_object(f"{m['id']} sightings", [eye] + points, [], [(0, i) for i in range(1, len(points) + 1)])
        obj.hide_render = True
        return obj
    if len(points) == 2:
        text = f"{(points[1] - points[0]).length:.3f} m"
    else:
        text = f"{math.degrees((points[0] - points[1]).angle(points[2] - points[1])):.1f} deg"
    obj = add_object(f"{m['id']} {text}", points, [], [(i, i + 1) for i in range(len(points) - 1)])
    obj.hide_render = True
    return obj


def part(name, step, steps):
    do, n = step["do"], step.get("seg", SEGMENTS)
    if step.get("folds"):                        # lines pulled out of a side: the app wrote down what came of it
        if "folded" not in step:
            raise SystemExit(f'Step "{name}" has folds but not the corners they make: open the file in QuickSolid and share it from there.')
        obj = add_object(name, step["folded"]["points"], step["folded"]["faces"])
    elif do == "extrude":
        obj = prism(name, step["outline"], step["height"] + outward(step, steps))
    elif do == "cylinder":
        obj = prism(name, circle(step["r"], n), step["length"], -outward(step, steps))
    elif do == "lathe":
        obj = lathe(name, step["outline"], n)
    else:
        raise SystemExit(f'Step "{name}": I do not know "{do}".')
    if step.get("pulls"):
        bend(obj, step["pulls"])
    return obj


def paint(color, glass=False):
    """The material of a colour "#rrggbb", made once; glass is seen through, as in the app."""
    name = color + " glass" * glass
    found = bpy.data.materials.get(name)
    if not found:
        found = bpy.data.materials.new(name)
        rgb = [int(color[i:i + 2], 16) / 255 for i in (1, 3, 5)]
        rgba = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in rgb] + [1]
        found.diffuse_color = rgba
        found.use_nodes = True
        found.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = rgba
        if glass:
            found.node_tree.nodes["Principled BSDF"].inputs["Alpha"].default_value = 0.34
            found.surface_render_method = "BLENDED"
    return found


def thing(step, items):
    """A person, a tree... from the app's library: one object. All of one kind and colour share their mesh."""
    item, color = items[step["item"]], step.get("color")
    up = round(step["size"][2] - item["size"][2], 6) if item.get("cut") else 0     # a target on a longer stand
    name = f"{step['item']} {color or ''}{f' {up:+g} m' if up else ''}".strip()
    mesh = bpy.data.meshes.get(name)
    if not mesh:
        whole = bmesh.new()
        mesh = bpy.data.meshes.new(name)
        for s in item["steps"]:
            obj = part(s["id"], s, {})
            put(obj, s)
            bpy.context.view_layer.update()
            obj.data.transform(obj.matrix_world)
            own = paint(color if color and not s.get("keep") else s.get("color", "#c3cad1"))
            if own.name not in mesh.materials:
                mesh.materials.append(own)
            first = len(whole.faces)
            whole.from_mesh(obj.data)
            whole.faces.ensure_lookup_table()
            for f in whole.faces[first:]:
                f.material_index = mesh.materials.find(own.name)
            old = obj.data
            bpy.data.objects.remove(obj)
            bpy.data.meshes.remove(old)
        for v in whole.verts:
            if up and v.co.z > item["cut"]:
                v.co.z += up
        whole.to_mesh(mesh)
        whole.free()
    obj = bpy.data.objects.new(step["id"], mesh)
    bpy.context.collection.objects.link(obj)
    obj.scale = [1 if item.get("real") else step["size"][2] / item["size"][2]] * 3      # real: it keeps its size
    return obj


MEASURES = ["outline", "height", "r", "length", "line", "wall", "pulls", "folds", "folded"]
RAMP = ["#5d8f5c", "#a3b96b", "#e0d08c", "#c89a60", "#95664a"]      # low to high, as in the app (js/terrain.js)


def linear(color):
    rgb = [int(color[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in rgb]


def terrain(t):
    """The ground (js/terrain.js): a grid of heights from the south-west, 65535 = none there. Its real height above the sea
    is in the object's property `zero`: that of z = 0."""
    nx, ny, n = t["nx"], t["ny"], t["nx"] * t["ny"]
    raw = struct.unpack(f"<{n}H", base64.b64decode(t["z"]))
    z = [None if v == 65535 else t["low"] + t["unit"] * v for v in raw]
    number, verts = {}, []
    for k, h in enumerate(z):
        if h is not None:
            number[k] = len(verts)
            verts.append((t["at"][0] + k % nx * t["cell"], t["at"][1] + k // nx * t["cell"], h))
    faces = []
    for j in range(ny - 1):
        for i in range(nx - 1):
            a = j * nx + i                         # parted from south-west to north-east, as in the app
            for tri in ((a, a + 1, a + nx + 1), (a, a + nx + 1, a + nx)):
                if all(k in number for k in tri):
                    faces.append([number[k] for k in tri])
    obj = add_object("terrain", verts, faces)
    low, high = min(v[2] for v in verts), max(v[2] for v in verts)
    span, ramp = max(high - low, (max(nx, ny) - 1) * t["cell"] / 50), [linear(c) for c in RAMP]
    layer = obj.data.color_attributes.new("height", "FLOAT_COLOR", "POINT")
    for v, c in zip(verts, layer.data):
        q = min(0.99999, (v[2] - low) / span) * (len(ramp) - 1)
        a, b, f = ramp[int(q)], ramp[int(q) + 1], q % 1
        c.color = [x * (1 - f) + y * f for x, y in zip(a, b)] + [1]
    look = bpy.data.materials.new("terrain")
    look.use_nodes = True
    color = look.node_tree.nodes.new("ShaderNodeVertexColor")
    color.layer_name = "height"
    look.node_tree.links.new(color.outputs["Color"], look.node_tree.nodes["Principled BSDF"].inputs["Base Color"])
    obj.data.materials.append(look)
    obj.data.shade_smooth()
    obj["zero"] = t["zero"]
    return obj


def place(built):
    """The houses and ways of a real place (js/maps.js), ready as triangles: three corners of three numbers each, one object a colour."""
    made = []
    for b in built:
        v = b["v"]
        number, verts, faces = {}, [], []
        for i in range(0, len(v), 9):
            face = []
            for k in range(i, i + 9, 3):
                p = tuple(v[k:k + 3])
                if p not in number:
                    number[p] = len(verts)
                    verts.append(p)
                face.append(number[p])
            if len(set(face)) == 3:
                faces.append(face)
        obj = add_object(f"{b['name']} {b['color']}", verts, faces)
        obj.data.materials.append(paint(b["color"], False))
        made.append(obj)
    return made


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
        if do == "item":
            obj = thing(step, drawing["items"])
        else:
            obj = part(name, step, steps)
            if step.get("color") or step.get("glass"):
                obj.data.materials.append(paint(step.get("color", "#c3cad1"), step.get("glass", False)))
        put(obj, step)
        made[name] = parts[name] = obj
    if drawing.get("terrain"):
        terrain(drawing["terrain"])
    place(drawing.get("built", []))
    bpy.context.view_layer.update()
    for m in drawing.get("measures", []):
        measure(m, parts)
    if "sun" in drawing:                          # [bearing from north, height]; a sun lamp shines along its -z
        lamp = bpy.data.lights.new("sun", "SUN")
        lamp.energy, lamp.angle = 3, math.radians(0.53)
        sun = bpy.data.objects.new("sun", lamp)
        sun.rotation_euler = [math.radians(90 - drawing["sun"][1]), 0, math.radians(180 - drawing["sun"][0] - drawing.get("north", 0))]
        bpy.context.collection.objects.link(sun)
    if "north" in drawing:                        # degrees clockwise from y, seen from above
        north = bpy.data.objects.new("north", None)
        north.empty_display_type = "SINGLE_ARROW"
        north.rotation_euler = [math.radians(-90), 0, math.radians(-drawing["north"])]     # its arrow is z
        bpy.context.collection.objects.link(north)
    for step in drawing["steps"]:                 # what sits on a shape goes with it
        child = None
        if step["do"] in WORD:
            child, parent = made[step["with"]], made[step["from"]]
        if child and child is not parent and not child.parent:
            child.parent = parent
            child.matrix_parent_inverse = parent.matrix_world.inverted()
    bpy.context.view_layer.update()
    return made


def reshape(obj, step, steps, shapes):
    """A part whose measures change: each of its shapes is a shape key, and the keys' time says which one a picture has."""
    meshes = []
    for s in shapes["list"]:
        other = part(step["id"] + " shape", {**{k: v for k, v in step.items() if k not in MEASURES}, **s}, steps)
        meshes.append(other.data)
        bpy.data.objects.remove(other)
    if len({(len(m.vertices), len(m.polygons)) for m in meshes}) > 1:
        print(f'"{step["id"]}" changes its shape in the scenes in a way that is not shown here: it keeps one shape.')
        return
    for old in obj.data.materials:
        meshes[0].materials.append(old)
    obj.data = meshes[0]                          # drawn with the same pulls and lines as the others
    for m in meshes:
        key = obj.shape_key_add(name=m.name, from_mix=False)
        for v, p in zip(m.vertices, key.data):
            p.co = v.co
    keys = obj.data.shape_keys
    keys.use_relative = False
    for frame, i in enumerate(shapes["at"], 1):
        keys.eval_time = keys.key_blocks[i].frame
        keys.keyframe_insert("eval_time", frame=frame)


def film(f, made, drawing):
    """The app's scenes, played: every picture of the camera and of what moves is written in the file."""
    scene = bpy.context.scene
    scene.render.fps, scene.frame_start, scene.frame_end = f["fps"], 1, len(f["cam"])
    scene.render.resolution_x, scene.render.resolution_y = 1080, 1920
    lens = bpy.data.cameras.new("camera")
    lens.sensor_fit, lens.angle, lens.clip_start, lens.clip_end = "VERTICAL", math.radians(f["fov"]), 0.01, 10000
    camera = bpy.data.objects.new("camera", lens)
    bpy.context.collection.objects.link(camera)
    scene.camera = camera
    for obj, track in [(camera, f["cam"])] + [(made[i], track) for i, track in f["things"].items()]:
        last = None
        for frame, p in enumerate(track, 1):
            obj.location = p[:3]
            turn = Euler([math.radians(a) for a in p[3:]])
            if last:
                turn.make_compatible(last)            # no jump from 179 to -181 degrees between two pictures
            obj.rotation_euler = last = turn
            obj.keyframe_insert("location", frame=frame)
            obj.keyframe_insert("rotation_euler", frame=frame)
    steps = {s["id"]: s for s in drawing["steps"]}
    for i, track in f.get("inner", {}).items():      # inside its solid: it is that one's child, from where both stood at first
        home, obj = Matrix.LocRotScale(steps[track["of"]].get("at", (0, 0, 0)), Euler([math.radians(a) for a in steps[track["of"]].get("turn", (0, 0, 0))]), None), made[i]
        for frame, p in enumerate(track["at"], 1):
            m = home @ Matrix.LocRotScale(p[:3], Euler([math.radians(a) for a in p[3:]]), None)
            obj.location, obj.rotation_euler = m.to_translation(), m.to_euler("XYZ", obj.rotation_euler)
            obj.keyframe_insert("location", frame=frame)
            obj.keyframe_insert("rotation_euler", frame=frame)
    for i, track in f.get("sizes", {}).items():
        item = drawing["items"][steps[i]["item"]]
        if item.get("cut") or item.get("real"):
            print(f'"{i}" changes its size in the scenes: here it keeps one size.')
            continue
        for frame, size in enumerate(track, 1):
            made[i].scale = [size[2] / item["size"][2]] * 3
            made[i].keyframe_insert("scale", frame=frame)
    for i, shapes in f.get("shapes", {}).items():
        reshape(made[i], steps[i], steps, shapes)
    scene.frame_set(1)


def main(path):
    path = Path(path)
    drawing = json.loads(path.read_text(encoding="utf-8"))
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.scene.unit_settings.system = "METRIC"
    made = build(drawing)
    if drawing.get("film"):
        film(drawing["film"], made, drawing)
    used = {s["with"] for s in drawing["steps"] if s["do"] in WORD}
    whole = {made[s["id"]] for s in drawing["steps"]} - {made[i] for i in used}
    if drawing.get("terrain"):
        whole.add(bpy.data.objects["terrain"])
    whole |= {o for o in bpy.data.objects if o.name.startswith(("buildings #", "ways #"))}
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
