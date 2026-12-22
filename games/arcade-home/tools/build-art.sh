#!/bin/bash
# Makes the small 4:3 screen pictures from the full-size splashes and screenshots. Needs ImageMagick.
cd "$(dirname "$0")/.."; A=public/home/art; T=../../site/static
c() { local in=$1 out=$2; shift 2; magick "$in" "$@" -resize 512x384^ -gravity "${G:-center}" -extent 512x384 -quality 84 "$A/$out.webp"; }
for g in alien-from-mars bean-quiz bean-simulator maze-explorer paws-vs-pixels space-bean vibekart worm coin-collector; do c $T/arcade/splashes/$g.png $g -shave 1.5%x2%; done
c $T/arcade/splashes/chickencraft.png chickencraft -crop 1200x850+40+50 +repage
c $T/arcade/splashes/pinball.png pinball -crop 1160x700+60+30 +repage
c $T/arcade/splashes/platform-runner.png platform-runner -crop 1180x850+45+50 +repage
c $T/arcade/splashes/dollys-tennessee-quiz.png dollys-tennessee-quiz -crop 960x720+60+0 +repage
c $T/scibiplane/screenshots/sky.jpg scibiplane
G=west c $T/bean-kart/screenshots/church-street.jpg bean-kart
c $T/indigokart3/screenshots/harbor-express.png indigokart3
# Tiger Simulator, the retro games and the adventures use screenshots taken while playing; those pictures live only in public/home/art.
