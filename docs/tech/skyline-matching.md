# Finding the skyline of the map in a camera's picture (2027-01-02, QuickSolid 0.14; closer, and among houses, 0.18)

What it is for: a phone's compass is often 10 to 25 degrees off. Where hills are in sight, the line between
them and the sky says the true direction. Code: `apk-quicksolid/app/assets/js/match.js`, no library.

## How
- **Skyline of the map:** 1440 bearings round the eye, from the near ground and three wider squares of Mapterhorn
  tiles: half 3 km (zoom 12), 12.5 km (10), 50 km (8); 12 tiles, about 1.8 MB a place. Earth's curve and refraction
  taken off (d² x 0.87 / 2R: 171 m at 50 km). Woods count 18 m high: a guess. 54 ms on the PC.
- **In the picture** (256 px wide, held level by the phone's own lean): each direction within 30 degrees and level
  within 3 is scored by how well the line parts two kinds of colour, by the edge along it, and by whether the
  ground begins there, seen from above.
- **Where the ground begins: blue.** Clouds are white or grey and the clear sky is blue, so blue is high in both.
  Hills and woods have less, also in haze. The first place with clearly less blue than all above it is the ground.

## Traps
- **Edge alone is not enough:** a dark near hill under a hazy far one is a stronger edge than the skyline itself,
  and gave sure but wrong answers 3.4 degrees too low. "Is anything less blue above it?" ended most of them.
- **The first firm edge from above is a cloud,** not a hill: with that rule no real photo was matched.
- **Tune the rivals as finely as the winner,** else an even horizon looks like a sure thing.
- A picture 128 px wide is too small for jagged far mountains: 256 found both photos below, 128 only one.
- **The commons server (thumb.wikimedia.org) answers 429** to more than about one picture a second.

## Measured
Drawn pictures of the real horizon of Gubałówka, 36 directions each, compass up to 20 degrees off:

| picture | right | wrong | silent | worst of the right ones |
|---|---|---|---|---|
| clear | 36 | 0 | 0 | 0.9° |
| clouds and haze, some trees | 25 | 0 | 11 | 1.4° |
| thick haze, many trees | 7 | 2 | 27 | 0.9° |

16 real photos from Wikimedia Commons with GPS and compass in them: 2 found (Gubałówka 03 and 04, the line lies on
the Tatra peaks; their phones' compasses were 13 and 26 degrees off), 14 silent, 0 wrong by eye. Of the silent ones,
3 had the right line but were not sure (a wide even ridge; a stitched, cropped panorama); the rest show fog, a
cemetery, trees, a street or a cow. The level was not known for these photos; in the app the phone says it.

Limits (`GOOD`): part 0.45, edge 0.3, high 0.3, lead 0.05. In the app two answers alike are needed while the phone is
still. Two answers alike do not help against a fault that stays, such as thick haze.

NOT measured: a phone outdoors; snow (one photo only, silent); speed on his phone (32 ms on the PC).

## 0.18: a closer look (`Match.refine`)
His "It is almost there. But a precision is weak". Where the error came from, measured against finer heights:
- The map's line was off by 0.02 degrees (half), 0.08 (nine of ten), always too low: coarse squares blunt the peaks.
  Now zoom 11 and 9 with 801 x 801 points: 0.007 and 0.03-0.04; 22 tiles, 2.6 MB a place instead of 12 and 1.6.
- The rest was the small picture (0.2 degrees a pixel), the lean and the lens. Now the winner of the first look is fitted
  on a picture 480 px wide: bearing, level, lean and lens together, robust least squares on the steps of colour, to a
  part of a pixel. A near ridge counts less (GPS 6 m, trees +-4 m, over its distance).

288 drawn pictures (8 places: 6 in Poland, one in England, one in Switzerland; 3 kinds of weather, compass +-15, lens 3 % and lean 0.4 wrong, trees on ridges
the map does not know well), on random numbers not used for any limit; error = how far off things are drawn, degrees:

| | answers | half within | nine of ten | wrong by over 2.5 |
|---|---|---|---|---|
| 0.17 | 225 | 0.58 | 2.20 | 21 |
| 0.18 | 154 | 0.29 | 0.94 | 4 |

Gubałówka alone: 0.44 -> 0.10. The place in England (54.50 N, 2.71 W) stays bad: 3 of 6 answers wrong, why was not looked into. Real photos: 03 and 04 again, from two
starts within 0.03 degrees.

Traps:
- **Do not rank the rivals again by the fine fit:** it jumped to other ridges, 23 and 26 degrees away.
- **The best sign of a wrong fit: another place 0.5 degrees on fits nearly as well** (`lead` under 0.02). How much of
  the line is seen says little: a third of the good photo 04 is behind trees.

## 0.18: where houses hide the skyline (`blocks.js`)
His "The close by blocks of flats hide the horison". 0.17 answered 2 of 144 drawn pictures of streets. Now the roofs and
the sides of the map's houses against the sky are the line.
- **The place must be an unknown too:** GPS 6 m off at a house 80 m away is 4 degrees. With the bearing perfect and the
  place as GPS says it, half of the houses are still drawn 1.5 degrees off or more.
- **Several looks together** (one place, one compass error, one lens): one look trades a turn for a step aside. In the
  page's test: after one look 1.1 degrees and 1.6 m off, after three 0.3 degrees and 0.5 m.
- **Believe it only with enough sides of houses found** (2 in one look, 3 in several), lead over 0.1. On the real photos
  all wrong answers had 0 or 1 side.

132 looks in drawn streets of four real estates (Bielsko-Biała, Nowa Huta, Ursynów, Katowice; outlines and heights from
Overture, one height in ten wrong by up to 50 %, trees the map does not know, GPS 6 m each way), limits fixed before:
38 answers, half within 0.52 degrees, nine of ten 1.13, worst 1.55, none wrong by over 2.5. Silent: 94.

Real photos: seven of one roundabout in Nowa Huta (Commons, no compass in them; direction worked out by hand from a tower
on the map, about 1.5). Single photos: 2 of 7 right. Three photos together: 2 to 3.5 degrees for five sets of six, from
any start. But **with the limits the app would have answered only for one pair**: trams, trees and wires hide the sides.
This is the weakest point.

Time on the PC: 0.3 s one look, 1 s three, in a worker. NOT measured: a phone outdoors; snow; the night.

Also in 0.18: after a match `TYPE_GAME_ROTATION_VECTOR` (gyroscope, no compass) turns the view; before it the compass
only says where its 0 lies, calmed over 4 s. Near steel a compass turns by degrees from step to step.

**Houses for tests:** overpass-api.de resets connections from the cloud session; Overture's buildings (Amazon's public
storage, GeoParquet, no account) can be read with pyarrow by bounding box. In Ursynów all have floors, none a height.

## Read
- Azimuth by skyline matching: link.springer.com/article/10.1007/s41064-020-00093-1.
- A Stanford report: mean difference 2.95 degrees in azimuth, 0.98 in elevation.
- Skyline detection: arXiv 1805.08105. Where a photo was taken, by its skyline: Baatz, ECCV 2012; Saurer, IJCV 2015 (ETH).
