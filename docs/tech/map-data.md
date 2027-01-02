# Map data without a key (read 2027-01-02, for QuickSolid 0.12)

**OpenStreetMap has no heights of the ground.** Buildings, ways and water are from it; the ground comes from elsewhere.

## Ground: Mapterhorn
- `https://tiles.mapterhorn.com/{z}/{x}/{y}.webp`, lossless WebP, 512 x 512, height = R*256 + G + B/256 - 32768 (terrarium).
- Poland: GUGiK's 1 m and 5 m models (sources pl1, pl5), year of access 2025. World: about 30 m (GLO-30).
- Measured at Ojcow: z 12, 14, 15, 16 answer 200 (90 to 114 kB a tile, 0.5 to 1.1 s), z 17 answers 404. At 50 N a
  point is 1.5 m apart at z 15, 0.76 m at z 16.
- Credit: "(c) Mapterhorn" with mapterhorn.com/attribution, and GUGiK for Poland.
- In reserve: AWS Terrain Tiles `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png`, coarser.
- GUGiK's own WCS (`mapy.geoportal.gov.pl/wss/service/PZGIK/NMT/GRID1/WCS/DigitalTerrainModel`, .asc): did not answer
  from the cloud session nor from a GitHub runner (60 s, nothing). Not tried from a phone in Poland.

## Buildings, ways, water: Overpass
- `https://overpass-api.de/api/interpreter?data=<query>`, `out geom;` gives the points with each way. About 10,000
  requests and 1 GB a day at most, 2 at a time an address; 429 and 504 mean busy. The app names itself in User-Agent.
- Not reachable from the cloud session (connection closed); a real reply for Ojcow was read through Firecrawl.
- Heights are seldom there: of 12 buildings in Ojcow 4 had `building:levels`, none had `height`.
- Credit: "(c) OpenStreetMap contributors" (ODbL).

## Places by name: Nominatim
- `https://nominatim.openstreetmap.org/search?q=...&format=jsonv2&limit=5`: one request a second at most, no search while
  typing, its own User-Agent, same credit. Measured: 200 in 0.4 s.

## Photo, compass, GPS: what others do
- ShowMeHills (names over the camera's picture): "the compass on many handsets is very unreliable"; figure of eight.
- PeakFinder, PeakOrama: a correction of the compass by hand, the drawn horizon dragged onto the picture.
- CompoCam (Play): terrain and OpenStreetMap buildings beside a compass camera.
- So: place from GPS, direction from the compass, and a finger to correct it. A photo adds nothing to the geometry; it
  can only serve to check it.
