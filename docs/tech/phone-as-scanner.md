# A phone without lidar as a scanner (2027-01-02; built in QuickSolid 0.16 and 0.17)

Asked by Jacek: camera + accelerometer + one or two typed measures + proportions, to act like a lidar.
**Nothing here was measured in a real room with a real phone.** SIMULATED and REAL PHOTOS say which is which.

## Walls: one standpoint, tilt and bearing ("Sweep", `sweep.js`)
Distance to the foot of a wall = height of the phone / tan(angle down). Turn round, mark the corners: a plan. Above a corner: the
ceiling. Least squares over all marks with what each may be wrong by. The bearing is the gyroscope's without the compass
(`TYPE_GAME_ROTATION_VECTOR`): a compass indoors is wrong.
SIMULATED: rooms 3-6 x 2.5-5.5 m, level wrong by a fixed 0.5 deg, each tilt 0.2, each bearing 0.45 deg, body sway 4 cm, phone
1.5 m +- 5 cm high and held 30 +- 10 cm before the heels, a third of the corners marked at the ceiling. Wall error in cm, half under / 9 of 10 under:

| known | walls free | right angles told |
|---|---|---|
| nothing | 12 / 33 | |
| how high the phone is | 9-10 / 24 | 8 / 21 |
| one wall | 6 / 16 | 3.5 / 10-11 |
| two walls | 5.4 / 14 | 2.3 / 7 |

Ceiling 4.5-7 / 11-15. 87-95 % lie within the +- the app shows. About 0.9 ms a solve. The reach of the arm matters: an older
simulation without it was too kind. Needs a level floor. Method: Criminisi, Reid, Zisserman, Single View Metrology (1999).

## What stands there: a network that names it, then a box (`things.js`)
- **D-FINE small, Objects365 (365 kinds), int8**: onnx-community/dfine_s_obj365-ONNX `onnx/model_quantized.onnx`, 11,333,821 B, SHA-256
  6f4343599a65e57cc299980db0cca320d7fc27e92c57d682a12fe0d7daf891db, Apache-2.0. Input `pixel_values` [1,3,640,640], picture squeezed, /255, no mean;
  output `logits` [1,300,366] (sigmoid), `pred_boxes` cx, cy, w, h (0..1). Runs in onnxruntime-web 1.31.1 wasm as it is.
- REAL PHOTOS, 109 of NYUv2, sure by 0.4, found / there (one thread on the PC; in the page about 0.95 s, the first 4.6 s):

| network | bed | chair | sofa | table | size | licence |
|---|---|---|---|---|---|---|
| D-FINE s, Objects365, int8 | 13/14 | 19/23 | 9/14 | **25/35** | 11 MB | Apache-2.0 |
| YOLOv10 s, COCO, int8 | 13/14 | 21/23 | 8/14 | 7/35 | 8 MB | AGPL-3.0 |
| YOLOv10 m, COCO, fp32 | 14/14 | 20/23 | 9/14 | 10/35 | 62 MB | AGPL-3.0 |

  YOLO (his "You may use yolo") also has no cabinet, desk or nightstand among its 80 kinds. Hence D-FINE.
- **Box from one photo.** REAL PHOTOS, SUN RGB-D (kcz358/SUNRGBD-3D, boxes drawn by people), the app's own code on 240 photos never used
  for tuning, 190 whole things, tilt known to 0.5 deg: **place 23 / 51 cm at 2.7 m**; things over ~1 m: long side 21 / 52 cm (only the usual size of
  its kind: 22 / 109), high 5 / 16 (7 / 35); chairs 7 cm, no better than the usual chair. So: where = measured, size = mostly usual.
  The +- holds 86-98 %. Cut off by the picture's edge: 34 / 119, so a thing whose foot is not seen is named and not placed.
- **The depth network does not help the boxes** (the height gets worse), so they do not use it.
- **Aiming at a thing** (two ends of its side, a back corner, its top). SIMULATED, 1.5-3.5 m away, cm, nothing typed -> room with one typed wall:
  sofa long 7.0 / 17 -> 5.0 / 13, deep 3.7 / 9 -> 2.9 / 7, high 2.2 / 5 -> 1.2 / 2.9; table 4.9 / 12 -> 3.8 / 9; bookcase high 5.1 / 12 -> 2.1 / 5.
- Usual sizes by kind: `KINDS` in `things.js`, from the same boxes.

## Every pixel: a depth network (`depth.js`, button Shapes)
- Depth Anything V2 Small, int8, 27,258,801 B, Apache-2.0 (Base and Large are non-commercial); its number grows as 1 / distance, without scale.
- REAL PHOTOS, NYUv2: best line through its numbers 3.3 / 8.5 % off; with 4 known distances 4.1 / 11.4 % at 518 pixels, 4.0 / 12.7 at 350, which takes 0.8 s
  instead of 2.1. The metric checkpoint by itself 10.6 %. Fitted on walls only, furniture is 6.2 / 13 % off; walls are told from furniture by a search over
  pairs of points (a fit that throws out the worst refused 45 of 54 pictures; the search takes 45 of 54).
- In the page here: 462 x 350, 3.3-3.7 s. Only for rough shapes to look at, never for a number.

## Ways not taken
- Double-integrating the accelerometer gives no useful path (reasoned: a bias of 0.05 m/s2 is 2.5 m after 10 s). It gives the level.
- ARCore Depth API: depth from motion, no ToF needed, best 0.5-5 m, bad on bare walls
  (https://developers.google.com/ar/develop/depth, updated 2026-12-11). Needs Google Play Services for AR and its library, only
  on listed phones; on one 2026 phone lengths were 20 % too long (arcore-android-sdk issue 1793). Lengths by phone rulers: touch-3d.md.
- arXiv 2610.27199 (Oct 2026): large depth models 12 % off in metres by themselves, 3.8-4.0 % when each picture gets its scale.
