#!/usr/bin/env bash
# Uso: ver-video.sh <enlace> [carpeta_salida]
# Descarga el vídeo, lo transcribe y saca mosaicos de fotogramas.
set -euo pipefail
URL="$1"; OUT="${2:-/tmp/ver-video/$(date +%s)}"
HERE="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$OUT/frames"
command -v yt-dlp >/dev/null && python3 -c "import faster_whisper" 2>/dev/null || pip install -q yt-dlp faster-whisper
command -v ffmpeg >/dev/null || apt-get install -y -q ffmpeg >/dev/null
# Enlaces /share/ de Instagram: resolver la redirección
if [[ "$URL" == *instagram.com/share/* ]]; then
  URL="$(curl -sSI -A 'Mozilla/5.0' "$URL" | awk -F': ' 'tolower($1)=="location"{print $2}' | tr -d '\r' | sed 's/?.*//')"
fi
yt-dlp -q --no-warnings --no-playlist --write-info-json -o "$OUT/video.%(ext)s" "$URL"
V="$(ls "$OUT"/video.* | grep -v info.json | head -1)"
python3 - "$OUT/video.info.json" > "$OUT/info.txt" <<'PY'
import json,sys
d=json.load(open(sys.argv[1]))
print("Autor:", d.get("uploader") or d.get("channel"))
print("URL:", d.get("webpage_url"))
print("Duración (s):", d.get("duration"))
print("Descripción:\n" + (d.get("description") or ""))
PY
DUR="$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$V" | cut -d. -f1)"
STEP=$(( DUR > 120 ? DUR / 24 : 4 ))
ffmpeg -v error -i "$V" -vf "fps=1/$STEP,scale=480:-1,tile=4x2" "$OUT/frames/mosaico%02d.jpg"
python3 -I "$HERE/transcribe.py" "$V" small 2>/dev/null > "$OUT/transcripcion.txt"
echo "$OUT"; cat "$OUT/info.txt"; echo; cat "$OUT/transcripcion.txt"; ls "$OUT/frames"
