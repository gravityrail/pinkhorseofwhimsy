#!/bin/bash
# Makes the published pictures from covers/masters: cabinet screens, loading screens and GDevelop boot pictures. Needs ImageMagick.
set -e; cd "$(dirname "$0")/.."; T=../../site/static/arcade; mkdir -p public/home/art "$T/splashes"
export T; ls covers/masters/*.webp | xargs -P 8 -I{} bash -c 'n=$(basename {} .webp); magick {} -resize 768x576 -unsharp 0x0.6 -quality 84 public/home/art/$n.webp'
for n in bean-zero space-bean bean-kart scibiplane ferocious-one teenage-turtles tiger-simulator indigokart3 pinball chickencraft bean-simulator vibekart maze-explorer bean-quiz worm paws-vs-pixels alien-from-mars dollys-tennessee-quiz coin-collector platform-runner; do echo $n; done | xargs -P 8 -I{} magick covers/masters/{}.webp -resize 1600x1200 -quality 84 "$T/splashes/{}.webp"
magick covers/masters/coin-collector.webp -resize 800x600 ../2d/coin-collector/loading.png; magick covers/masters/platform-runner.webp -resize 800x600 ../2d/platform-runner/loading.png; magick covers/masters/maze-explorer.webp -resize 800x600 ../3d/maze-explorer/loading.png
