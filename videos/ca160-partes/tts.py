# Genera la voz de cada escena con Piper y guarda duraciones.
import json, subprocess, wave, os, sys
VOZ = sys.argv[1] if len(sys.argv) > 1 else "/tmp/voces/es_ES-davefx-medium.onnx"
PAUSA = 0.6  # segundos de silencio tras cada escena
os.makedirs("audio", exist_ok=True)
esc = json.load(open("escenas.json"))
dur = {}
for e in esc:
    out = f"audio/{e['id']}.wav"
    subprocess.run(["python3", "-m", "piper", "-m", VOZ, "-f", out, "--length-scale", "1.05"],
                   input=e["texto"].encode(), check=True, capture_output=True)
    with wave.open(out) as w:
        dur[e["id"]] = round(w.getnframes() / w.getframerate() + PAUSA, 2)
json.dump(dur, open("audio/duraciones.json", "w"), indent=1)
# Une todo con silencios
lst = []
for e in esc:
    lst += [f"file '{e['id']}.wav'", f"file 'silencio.wav'"]
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", f"anullsrc=r=22050:cl=mono", "-t", str(PAUSA), "audio/silencio.wav"], check=True)
open("audio/lista.txt", "w").write("\n".join(lst))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", "audio/lista.txt", "-c:a", "pcm_s16le", "-ar", "22050", "audio/narracion.wav"], check=True)
print(dur, "TOTAL", round(sum(dur.values()), 1))
