# A phone without lidar as a scanner (2027-01-02, nothing built)

Asked by Jacek: camera + accelerometer + one or two typed measures + proportions, to act like a lidar.

## One standpoint, tilt and a known height ("sweep")
Tap where a wall meets the floor: distance = eye height / tan(angle down). Turn round, tap the corners: a plan.
Above a corner: the ceiling. SIMULATED (not a real phone): 4 x 5 x 2.6 m room, 400 runs, tilt wrong by a fixed 0.5 deg
(1 sigma, assumed), each tap 0.15, each bearing 0.5 deg, known walls good to 5 mm. Error in cm, median / 90th percentile:

| known | unknown walls | with right angles told | ceiling |
|---|---|---|---|
| eye height guessed to 5 cm | 11.5 / 30 | 11.7 / 29 | 6.3 / 16 |
| one wall | 4.3 / 11 | 3.7 / 10 | 1.5 / 3.8 |
| two walls | 3.9 / 9.4 | 2.1 / 5.3 | 1.0 / 2.6 |

One tap on the floor, tilt wrong by 0.5 deg, eye 1.5 m: 4 cm at 2 m, 7 at 3, 16 at 5, 59 at 10, 2.3 m at 20.
A published web tool that does this (github santosh-singhh/dimension) states 2-5 % at 5-10 m, 20-30 % at 30 m.
Needs a level floor and a visible foot of the wall. Method: Criminisi, Reid, Zisserman, Single View Metrology (1999).

## Every pixel: a depth network
- Depth Anything V2 Small: Apache 2.0, about 27 MB as int8 ONNX; QuickFilm runs it on the phone already (relative depth).
  Metric checkpoints exist for rooms (to 20 m) and outdoors (to 80 m); Base and Large are non-commercial.
- How wrong: arXiv 2610.27199 (Oct 2026, Middlebury, large models on a Jetson): best 12 % in metres by themselves, 3.8-4.0 %
  when each picture gets its true scale. The small one is worse; not measured by us. So typed measures matter more than the model.
## Two standpoints / moving
- Double-integrating the accelerometer gives no useful path (reasoned: a bias of 0.05 m/s2 is 2.5 m after 10 s). It gives the level.
- Known points seen from two places a known step apart: crossing bearings, as QuickSolid 0.15 does on the map.
- ARCore Depth API: depth from motion, no ToF needed, best 0.5-5 m, bad on bare walls
  (https://developers.google.com/ar/develop/depth, updated 2026-12-11). Needs Google Play Services for AR and its library, only
  on listed phones; on one 2026 phone lengths were 20 % too long (arcore-android-sdk issue 1793). Lengths by phone rulers: touch-3d.md.
