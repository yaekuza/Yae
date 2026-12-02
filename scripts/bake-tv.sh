#!/bin/sh
# Bakes the barrel bulge into home's four work screenshots.
#
# The bend is the one thing CSS cannot do. There is no barrel distortion
# without an SVG feDisplacementMap, and that filter would re-run on every
# frame of the video these are being built for -- so for four static images
# the warp is done once, here, instead of on every paint in every visitor's
# browser. src/assets/*.webp stay as they are; the projects page uses them
# flat and should go on doing so.
#
# Re-run this after replacing any screenshot in src/assets:
#   sh scripts/bake-tv.sh
#
# BULGE is the barrel coefficient; it pairs with the superellipse clip-path
# in App.css (.home-work-shot), so if you change one, look at the other. The
# two are independent geometrically -- the clip just cuts a tube-shaped hole
# out of the warped rectangle -- but they have to agree to the eye.
set -e
cd "$(dirname "$0")/.."

IM=$(command -v magick || command -v convert)
[ -n "$IM" ] || { echo "ImageMagick not found"; exit 1; }

BULGE=0.18
KEEP=$(awk "BEGIN { print 1 - $BULGE }")
# 16/9 at a bit over 2x the ~560px the box is on a laptop.
W=1240
H=698

for src in src/assets/yaetypeSS.webp src/assets/Melograph.webp \
           src/assets/melostudio.webp src/assets/Aria.webp; do
  out="src/assets/tv/$(basename "$src")"
  "$IM" "$src" -resize ${W}x${H}^ -gravity center -extent ${W}x${H} \
        -virtual-pixel edge -distort Barrel "0 0 $BULGE $KEEP" \
        -quality 82 "$out"
  echo "$out  $(wc -c < "$out") bytes"
done
