# Map grids: one place written in many ways (QuickSolid 0.15)

All checked on 2027-01-02 with pyproj 3 (PROJ 9.8.1) and the Python libraries `mgrs` and `maidenhead`; the app's own
code (`apk-quicksolid/app/assets/js/grids.js`) agrees at 18 places to 0.001 m (System 1942) and 0.000001 m (UTM,
PL-1992), and letter for letter in MGRS and the locator. Made again with `tests/grids_ref.py` there.

| grid | how | EPSG |
|---|---|---|
| UTM | transverse Mercator, WGS 84, zones of 6 degrees, k 0.9996, east 500000, north 0 (south of the equator 10000000) | 32600 + zone, 32700 + zone |
| MGRS | UTM with letters: zone and band (34U), 100 km square (DA), then equal digits east and north, cut, never rounded | the same |
| System 1942 | Gauss-Krueger, Krasovsky's ellipsoid, zones of 6 degrees, k 1, east = zone x 1000000 + 500000 | 3330 + zone in Poland (Pulkovo 1942(58)), 28400 + zone elsewhere |
| PL-1992 | one zone, middle 19 E, k 0.9993, east 500000, north -5300000, GRS 80 | 2180 |
| locator (Maidenhead) | pairs, longitude first: 18 letters of 20 x 10 degrees, 10 digits, 24 letters, 10 digits, 24 letters | none |

## Traps
- **Zone numbers differ by 30**: the same land is UTM zone 34 and zone 4 of System 1942 (easting 4416536).
- **X is north** on Polish and Soviet maps and comes first; `always_xy=True` in pyproj gives east first.
- **Norway and Svalbard** have wider UTM zones (32V from 3 E; 31X, 33X, 35X, 37X).
- **The datum shift** is what makes System 1942 right or 100 m wrong. Two sets are used: in Poland EPSG 1645
  (Position Vector: 33.4, -146.6, -76.3 m; -0.359, -0.053, 0.844 arc seconds; -0.84 ppm), published as good to 1 m;
  elsewhere EPSG 5044 (Coordinate Frame: 23.57, -140.95, -79.8; 0, -0.35, -0.79; -0.22 ppm), 3 m. The two
  conventions have rotations of opposite sign.
- **A digit cut, not rounded:** MGRS 16445 is 16445.0 to 16446.0. A short form means its square: take its middle.
- Grid north is not true north: at Ojcow UTM and 1942 lean 0.9 degrees west, PL-1992 0.6 degrees east.
- **The 1965 grid is not here:** five zones, four of them on a stereographic projection, cut apart on purpose.

## Where bearings meet
Each bearing is a line; the place is the one with the smallest sum of squared misses, each divided by (distance x
bearing error), worked out again six times because the distances change with it. The error ellipse is one standard
error: by simulation (2000 times, three bearings off by 1 degree) the true place is inside in 39 % of cases, as it must
be for a place in a plane, not 68 %. Two lines at a right angle, 100 m away, 1 degree: 1.75 m each way.
