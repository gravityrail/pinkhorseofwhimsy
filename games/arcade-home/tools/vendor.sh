#!/bin/bash
# Rebuilds everything in site/static/arcade/vendor from its original source. Nothing here runs in CI.
#   tools/vendor.sh emulator   EmulatorJS and its cores
#   tools/vendor.sh roms       the homebrew games that are downloaded ready-made
#   tools/vendor.sh c64        the two Commodore 64 games compiled from source (needs Docker)
#   tools/vendor.sh games      the freeware adventures
#   tools/vendor.sh scummvm    ScummVM itself (needs Docker; slow)
# Set OUT to write somewhere else, for example to compare with what is committed.
set -euo pipefail
here="$(cd "$(dirname "$0")/.." && pwd)"; OUT="${OUT:-$here/../../site/static/arcade/vendor}"; mkdir -p "$OUT"; OUT="$(cd "$OUT" && pwd)"
tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT; IMAGE=emscripten/emsdk:4.0.10-arm64; [ "$(uname -m)" = x86_64 ] && IMAGE=emscripten/emsdk:4.0.10
get() { curl -fsSL --retry 2 "$1" -o "$2"; if [ -n "${3:-}" ]; then echo "$3  $2" | shasum -a 256 -c - >/dev/null || { echo "Checksum changed: $1" >&2; exit 1; }; fi; }
at() { git init -q "$3"; git -C "$3" fetch -q --depth 1 "https://github.com/$1" "$2"; git -C "$3" checkout -q FETCH_HEAD; }

emulator() {
  local base=https://cdn.emulatorjs.org/4.2.3/data f c; mkdir -p "$OUT/emulatorjs"/{cores/reports,compression,localization}
  # The "legacy" cores are the ones that work without WebGL 2 and threads.
  for f in loader.js emulator.min.js emulator.min.css version.json localization/en-US.json compression/extract7z.js compression/extractzip.js; do get "$base/$f" "$OUT/emulatorjs/$f"; done
  for c in vice_x64 fceumm snes9x gambatte mgba genesis_plus_gx stella2014; do get "$base/cores/$c-legacy-wasm.data" "$OUT/emulatorjs/cores/$c-legacy-wasm.data"; get "$base/cores/reports/$c.json" "$OUT/emulatorjs/cores/reports/$c.json"; done
}
roms() {
  local gh=https://github.com r="$OUT/roms"; mkdir -p "$r"
  get $gh/pinobatch/libbet/releases/download/v0.08/libbet.gb "$r/libbet.gb" 3607412031c8287cf878299ce96e581e85b852dde703806343b95576fa3ff1a9
  get $gh/pinobatch/thwaite-nes/releases/download/v0.04/thwaite.nes "$r/thwaite.nes" a2df24d9c9f72e56c2fdc4c703becc47a5700ad0158da8208247635ebeb3779c
  get $gh/pinobatch/croom-nes/releases/download/v0.02a/croom.nes "$r/croom.nes" 2ce17df1ad66a8a0533c0a8739f5b5ebe275c264924bbe350c42c5ac0394f20e
  get $gh/NovaSquirrel/NovaTheSquirrel/releases/download/v1.0.6a/nova.nes "$r/nova.nes" e4780e90b9d1587489bfb797d2ca395be21371ea9262fa9f87f99324ec6960ab
  get $gh/AntonioND/ucity/releases/download/v1.3/ucity.gbc "$r/ucity.gbc" 9422ee2ca7b7ea1d46b58b2a429fff3f354dfd3e732dee1e7ae6220f148ce6e0
  get $gh/lvcabral/retaliate64/releases/download/v1.0.0/retaliatece.d64 "$r/retaliate.d64" fc988dea8c0dbd35fe84476694b4c0f112da32f48d8e7262f0762a37fb41446b
  get $gh/SPixs/TinyBubbles/releases/download/v1.0/TinyBubbles.d64 "$r/tinybubbles.d64" eb603fa8b5816b49c46513b459f11503eec511177869306b8acb73d44c072cc2
  get $gh/tstamborski/Wild-Boa-Snake/releases/download/1.0/Wild.Snake.Boa.d64 "$r/boa.d64" 3139cf2d0097104c6414d6872878d8b0a505ee21de0dc89b5a2a5b6663eca07f
}
c64() {
  # The compiler warns about an "infinite loop" in corescape; that is the title screen, and it is fine.
  at drmortalwombat/oscar64 1fdd2a5f29f2300fc07ea005ebbe74de8fdf01a5 "$tmp/oscar64"; at drmortalwombat/corescape c29b2a3bfcf670c6724bb3e3723ee5a00bb7b1b9 "$tmp/corescape"; at drmortalwombat/zombies 6f7d346c9b04a3a47243cfac0d7ec2f62fc865bc "$tmp/zombies"
  docker run --rm -v "$tmp":/w $IMAGE bash -c 'set -e; make -s -C /w/oscar64/make -j8 >/dev/null 2>&1; O=/w/oscar64/bin/oscar64; cd /w/zombies; $O -n main.c -o=zombies.prg -xz -Oz -O2 >/dev/null; cd /w/corescape; $O -n corescape.cpp -dVSPRITES_MAX=24 -dNUM_IRQS=20 -dZPAGE_IRQS -xz -Oz -O2 >/dev/null'
  mkdir -p "$OUT/roms"; cp "$tmp/zombies/zombies.prg" "$tmp/corescape/corescape.prg" "$OUT/roms/"
}
index() { [ "$OUT" = "$(cd "$here/../../site/static/arcade/vendor" && pwd)" ] && python3 "$here/tools/split-data.py" || true; }
games() {
  local x=https://downloads.scummvm.org/frs/extras g="$OUT/scummvm/data/games" n j jobs=()
  get "$x/Beneath%20a%20Steel%20Sky/bass-cd-1.2.zip" "$tmp/sky.zip" 53209b9400eab6fd7fa71518b2f357c8de75cfeaa5ba57024575ab79cc974593 & jobs+=($!)
  get "$x/Flight%20of%20the%20Amazon%20Queen/FOTAQ_Talkie-1.1.zip" "$tmp/queen.zip" a25cdd5e003a0a5e402af99b218cc7ea81ad032cb36b8c05df3bd1167038d8a8 & jobs+=($!)
  get "$x/Lure%20of%20the%20Temptress/lure-1.1.zip" "$tmp/lure.zip" f3178245a1483da1168c3a11e70b65d33c389f1f5df63d4f3a356886c1890108 & jobs+=($!)
  get "$x/Soltys/soltys-en-v1.0.zip" "$tmp/soltys.zip" 87b89e654b8a5b8ebe342cb4c5c6049ab9a43a5efb474d9c49bafb77dcce48f6 & jobs+=($!)
  for j in "${jobs[@]}"; do wait "$j"; done
  for n in sky queen lure soltys; do rm -rf "${g:?}/$n"; mkdir -p "$g/$n"; unzip -qoj "$tmp/$n.zip" -d "$g/$n"; done; index
}
scummvm() {
  local d="$OUT/scummvm" s="$tmp/src"; at scummvm/scummvm 7d2709da5136866589f7602f5f5a7b17de03420e "$s" # tag v2026.4.0
  docker run --rm -v "$tmp":/w $IMAGE bash -c 'set -e; apt-get update -qq; apt-get install -y -qq autoconf automake libtool pkg-config wget zip >/dev/null; cd /w/src; ln -sfn /emsdk dists/emscripten/emsdk-4.0.10; ./dists/emscripten/build.sh configure make --enable-mad --disable-all-engines --enable-engine=sky,queen,lure,cge,got,griffon --disable-debug --enable-release --disable-tts --disable-fluidsynth'
  mkdir -p "$d/data"; cp "$s"/{scummvm.js,scummvm.wasm,COPYING} "$d/"; cp "$s"/dists/engine-data/{queen.tbl,lure.dat,sky.cpt,encoding.dat,fonts.dat} "$s"/gui/themes/{scummremastered.zip,translations.dat} "$s"/backends/vkeybd/packs/vkeybd_default.zip "$d/data/"; index
}
[ $# -gt 0 ] || { sed -n '2,8p' "$0"; exit 1; }
for step in "$@"; do case $step in emulator|roms|c64|games|scummvm) $step; echo "$step done";; *) echo "Unknown step: $step" >&2; exit 1;; esac; done
