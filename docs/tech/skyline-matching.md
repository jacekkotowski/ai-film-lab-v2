# Finding the skyline of the map in a camera's picture (2027-01-02, QuickSolid 0.14)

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

## Read
- Azimuth by skyline matching: link.springer.com/article/10.1007/s41064-020-00093-1.
- A Stanford report: mean difference 2.95 degrees in azimuth, 0.98 in elevation.
- Skyline detection: arXiv 1805.08105. Where a photo was taken, by its skyline: Baatz, ECCV 2012; Saurer, IJCV 2015 (ETH).
