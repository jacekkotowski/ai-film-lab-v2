# Height files of Poland (NMT) and the .asc format

Read 2027-01-01. Used by QuickSolid 0.5 (`terrain.js`).

- **Where:** geoportal.gov.pl, group "Dane do pobrania", Numeryczny Model Terenu: "Siatka <= 1m" and "Siatka 5m"; free, no account.
  Click the sheet, its link gives the file (source: geoportal.gov.pl/pl/dane/numeryczny-model-terenu-nmt).
- **Format:** Arc/Info ASCII GRID (.asc), rows from the north. A real header (reddit.com/r/QGIS/comments/1o6pdsq):
  `ncols 2287 nrows 2381 xllcenter 344641.00 yllcenter 285504.00 cellsize 1.00 nodata_value -9999`: about 5.4 million heights,
  about 40 MB. **Trap:** a rectangle cut out in the portal comes with `dx` and `dy` in place of `cellsize` (same source).
  `xllcorner` is the corner of the first square, `xllcenter` its middle (the height's own place): half a square apart.
- **Coordinates:** PL-1992 (EPSG 2180), x east and y north in the file (Polish surveyors name them the other way round).
  Heights PL-EVRF2007-NH (new) or PL-KRON86-NH (old). Mean error 0.1-0.2 m on the 1 m grid, 0.5 m on the 5 m grid
  (informacjakryzysowa.pl, PG Numeryczne modele wysokosciowe, 2021).
- **NMT is the bare ground;** NMPT has roofs and tree tops. For a line of sight through a wood NMT says too much.
- North of the file is the grid's, not the true one (reasoned: PL-1992 has its middle at 19 E, so at most about 4 degrees apart in the west).
- Not read by the app: GeoTIFF, XYZ text, LAZ. The earth's curve is not counted in a line of sight (reasoned: 2 km across, under 0.1 m).
- Measured on the PC in Node: 38 MB read in 0.3 s. **Not tried: a file really downloaded from geoportal** (its host is not open
  to the cloud session); the tests use the header above with made-up heights.
