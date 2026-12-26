#!/usr/bin/env bash
# Dev tool, not shipped. Turns the PNG frames of render-frames.cjs into the film's MP4:
# 1920 x 1080, 30 fps, H.264 (yuv420p, faststart) with the narration as mono AAC, as films/_kit/render.mjs builds the
# flat film's MP4, then runs the listen guard on the MP4's audio, as render.mjs does on every full render.
#
#   bash films-3d/weldcell/assemble.sh en        (or nl)
#
# Reads  films-out/films-3d/eng.joining.weldcell/<lang>/frames/00000.png ... and films-out/eng.joining.weldcell/<lang>.wav
# Writes films-out/films-3d/eng.joining.weldcell/<lang>.mp4
# It refuses to encode while a frame is missing or empty, and names the first missing ones.
#
# Encoding: CRF 28, preset slow, no "-tune animation" (the flat film uses CRF 34 with that tune: flat colour compresses
# well; grain, haze and soft shadows do not, and at CRF 34 they band and smear). EN measured: CRF 20 61 MB, CRF 28
# 20 MB, no visible difference on a phone. FILM_CRF overrides it (keep a CRF 20 master before deleting frames).
set -euo pipefail
LANG_="${1:?usage: assemble.sh en|nl}"
ID=eng.joining.weldcell
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
DIR="$ROOT/films-out/films-3d/$ID"
FRAMES="$DIR/$LANG_/frames"
WAV="$ROOT/films-out/$ID/$LANG_.wav"
TIMING="$ROOT/films-out/$ID/$LANG_.timing.json"
OUT="$DIR/$LANG_.mp4"
CRF="${FILM_CRF:-28}"
[ -f "$WAV" ] && [ -f "$TIMING" ] || { echo "missing $WAV or $TIMING: run  node films/_kit/narrate.mjs $ID --lang $LANG_ --local  first" >&2; exit 1; }
N=$(node -e "const a=JSON.parse(require('fs').readFileSync(process.argv[1],'utf8')).atl; console.log(Math.ceil(a.total*30))" "$TIMING")
missing=$(node -e "
const fs=require('fs'); const [dir,n]=[process.argv[1],+process.argv[2]]; const m=[];
for(let f=0;f<n;f++){ let ok=false; try{ ok=fs.statSync(dir+'/'+String(f).padStart(5,'0')+'.png').size>0 }catch{} if(!ok) m.push(f) }
console.log(m.length+(m.length?' (first: '+m.slice(0,10).join(' ')+')':''))" "$FRAMES" "$N")
if [ "${missing%% *}" != "0" ]; then echo "$ID $LANG_: $missing of $N frames missing in $FRAMES: render them first" >&2; exit 1; fi
echo "$ID $LANG_: $N frames, encoding at CRF $CRF ..."
ffmpeg -y -loglevel error -framerate 30 -start_number 0 -i "$FRAMES/%05d.png" -i "$WAV" \
  -map 0:v -map 1:a -t "$(node -e "console.log(($N/30).toFixed(4))")" \
  -c:v libx264 -preset slow -crf "$CRF" -pix_fmt yuv420p -r 30 -g 120 -s 1920x1080 \
  -c:a aac -b:a 64k -ac 1 -movflags +faststart "$OUT"
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,nb_frames -show_entries format=duration,size -of compact "$OUT"
node "$ROOT/films/_kit/listen-guard.mjs" "$ID" --lang "$LANG_" --audio "$OUT"
