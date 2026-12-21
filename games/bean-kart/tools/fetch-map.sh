#!/bin/sh
# Downloads the raw public map data used by build-map.py into tools/raw/ (git-ignored).
set -e
cd "$(dirname "$0")"; mkdir -p raw/dem
cat > raw/q.txt <<'Q'
[out:json][timeout:120][bbox:39.198,-121.086,39.232,-121.038];
(way[highway];way[building];relation[building];way[waterway];way[natural];way[landuse];way[leisure];way[tourism];way[historic];way[amenity];way[railway];
node[name][amenity];node[name][shop];node[name][tourism];node[name][historic];node[name][leisure];node[natural=tree];node[highway=traffic_signals];);
out body geom;
Q
curl -sSf -m 180 -A "arcade-map-builder/1.0" --data-urlencode data@raw/q.txt https://overpass-api.de/api/interpreter -o raw/gv.json
for x in 2680 2681 2682 2683 2684; do for y in 6247 6248 6249 6250 6251; do
  curl -sSf -m 40 -o raw/dem/$x-$y.png https://s3.amazonaws.com/elevation-tiles-prod/terrarium/14/$x/$y.png &
done; done; wait
