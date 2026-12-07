# Vídeo de formación: Partes de la catenaria

Piloto (2026-12-07). Animación hecha con código + voz sintética. ~1 min 46 s, 1920×1080, castellano, con subtítulos.

## Cómo está hecho
- `escenas.json` — guion: una entrada por escena (id + texto que se narra y sale de subtítulo).
- `tts.py` — voz con **Piper** (voz `es_ES-davefx-medium`, gratis y local). Genera `audio/<escena>.wav`, `audio/duraciones.json` y `audio/narracion.wav`. Las escenas duran lo que dura su narración.
- `index.html` — dibujos en SVG y animación con **GSAP** (una línea de tiempo; cada escena empieza cuando empieza su audio).
- `render.js` — Playwright recorre la animación fotograma a fotograma (25 fps) y ffmpeg lo junta con el audio → `salida/video.mp4`.

## Rehacerlo
```bash
npm install                      # gsap
pip install piper-tts && python3 -m piper.download_voices es_ES-davefx-medium   # y copiar a /tmp/voces/
python3 tts.py /tmp/voces/es_ES-davefx-medium.onnx
NODE_PATH=$(npm root -g) node render.js 10 30 60   # capturas de prueba en salida/
NODE_PATH=$(npm root -g) node render.js            # vídeo completo (~5-10 min)
```
`audio/`, `salida/` y `node_modules/` no se suben al repositorio.

## Pendiente de revisar por Gorka
- Vocabulario técnico (¿«ménsula», «brazo de atirantado», «alimentador/feeder» como se dice en ETS/Euskotren?).
- Dibujos esquemáticos, no a escala.
