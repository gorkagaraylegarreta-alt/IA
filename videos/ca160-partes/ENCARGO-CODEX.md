# Encargo para Codex: animación del vídeo «CA-160, pieza a pieza» (v2)

## Contexto
Vídeo de formación técnica para operarios de catenaria ferroviaria (España). La v1 (`../partes-catenaria/`) funciona pero los dibujos son pobres: líneas planas, sin profundidad, cámara fija. Queremos un acabado **de explainer profesional** (estilo motion graphics tipo Kurzgesagt / vídeos técnicos de YouTube de calidad): ilustración vectorial cuidada, profundidad, luz, cámara que se mueve, tipografía animada.

Ya está hecho y NO hay que tocar:
- `escenas.json` (guion, 13 escenas) y `audio/duraciones.json` (segundos de cada escena; la escena dura lo que su audio).
- `render.js` (Playwright: inyecta `window.ESCENAS` y `window.DUR`, espera `window.LISTO === true`, llama a `window.seekTo(t)` en cada fotograma y lee `window.TOTAL`). Mantén ese contrato.
- `datos-ca160.md`: datos técnicos REALES. Usa solo esos datos; no inventes cifras.

## Lo que tienes que hacer
Escribir `index.html` nuevo (1920×1080, SVG + GSAP desde `node_modules/gsap/dist/gsap.min.js`, sin otras dependencias de red ni fuentes externas; fuente del sistema "DejaVu Sans"). Una línea de tiempo GSAP pausada; `window.seekTo(t)` debe dejar el fotograma exacto para cualquier `t` (también hacia atrás: nada de `tl.call` para estado visible; los textos de subtítulo/título se fijan dentro de `seekTo`).

### Dirección de arte
- **Paleta**: noche azul profundo (#0b1626 → #13263f en degradado vertical), cielo con degradado y estrellas tenues; montañas en silueta en 2-3 capas con **parallax** suave; suelo/balasto con textura (puntitos). Acentos: cobre #e08a3c / #f2a65a para hilos de contacto, azul acero #8fb3d9 para postes/estructura, ámbar #ffb703 para resaltar, cian #4cc9f0 para corriente de retorno, violeta #c77dff para feeder, verde #6fd3a5 para tierra.
- **Volumen**: degradados lineales en postes y tubos (luz a un lado), sombras suaves (filtro `feDropShadow`), brillo (`feGaussianBlur`) en lo que está en tensión o resaltado. Grosores de línea coherentes.
- **Piezas reconocibles** (no a escala, pero creíbles):
  - Poste metálico tipo perfil (dos alas con presillas/celosía), placa base con pernos sobre dado de hormigón.
  - Ménsula tubular: tubo horizontal + tirante diagonal, aisladores de discos o de barra en el arranque, brazo de atirantado bajando hasta los hilos.
  - Sustentador arriba; **DOS hilos de contacto** (en vista transversal: dos puntitos juntos; en longitudinal: dos líneas muy próximas).
  - Péndolas **por parejas** (dos líneas verticales juntas).
  - Cable de tierra entre cabezas de poste.
  - Compensación: poleas + pila de contrapesos cilíndricos en el poste de anclaje, uno para sustentador y otro para hilos.
  - Tren eléctrico genérico estilizado (sin marcas) con pantógrafo de brazo articulado; chispa/brillo en el contacto.
  - Subestación de tracción (edificio + transformador) para la escena de alimentación.
- **Cámara**: anima un `<g id="camera">` con `transform` (escala + traslación) para hacer **zoom y paneos** suaves (ease "power2.inOut") hacia el detalle de cada escena; al cambiar de vista usa transiciones (fundido + leve zoom, o barrido).
- **Tipografía animada**: tarjeta de datos por escena (rectángulo redondeado semitransparente, borde ámbar) con el nombre de la pieza y sus cifras de `datos-ca160.md` (p. ej. «Hilos de contacto · 2 × Cu 107 mm² · 1.050 kg cada uno · 5,30 m»). Entran con desplazamiento + fundido, números con contador (de 0 al valor) cuando tenga sentido.
- **Cotas**: en las escenas de altura (hilos), vano y zigzag dibuja líneas de cota animadas (flechas + texto): 5,30 m, 1,40 m, 60 m, ±20 cm, 1,90 m (poste–carril, escena poste).
- **Cabecera**: arriba a la izquierda «FORMACIÓN · CATENARIA CA-160», número de escena y título. Arriba a la derecha, la vista («VISTA TRANSVERSAL», etc.).
- **Subtítulos**: abajo, centrados, fondo oscuro semitransparente, texto de la escena (de `ESCENAS`). Deja libres los 170 px inferiores en el dibujo: nada importante debajo de y=900.
- **Barra de progreso** fina arriba del todo.

### Escenas (id → qué se ve)
1. `intro` — plano general nocturno de la línea con montañas; la cámara avanza (parallax); la catenaria se «dibuja» de izquierda a derecha; pasa un tren con chispa en el pantógrafo; aparece el título «CA-160».
2. `poste` — vista transversal: el poste crece desde la cimentación (pernos, placa), cota 1,90 m poste–carril.
3. `tierra` — vista longitudinal amplia: cable de tierra (verde) se tiende de poste a poste, símbolo de puesta a tierra en el suelo.
4. `mensula` — vuelta a transversal con zoom a la cabeza del poste: la ménsula se monta (tubos, tirante, aisladores resaltados).
5. `sustentador` — transversal → aparece el sustentador; tarjeta de datos 153 mm² · 1.425 kg.
6. `hilos` — los dos hilos de contacto; cotas 5,30 m (carril–hilo) y 1,40 m (sustentador–hilo); tarjeta 2 × 107 mm² · 1.050 kg.
7. `pendolas` — longitudinal con zoom: péndolas por parejas (separación 0,5 m rotulada); pulso de brillo recorriendo sustentador→péndolas→hilos (equipotencial).
8. `vano` — longitudinal: cota animada de 60 m entre dos postes.
9. `zigzag` — vista en planta: vía, eje discontinuo, hilos en zigzag ±20 cm (cotas), pantógrafo cruzando con punto de contacto que se desplaza.
10. `canton` — esquema largo (cámara se aleja): cantón de 1.200 m, punto fijo en el centro (marcado), compensaciones en los extremos con contrapesos que suben/bajan (frío/calor: icono termómetro).
11. `seccionamiento` — dos catenarias en paralelo en 3-4 vanos, una sube a anclarse y la otra baja; el pantógrafo pasa de una a otra (resaltar el tramo compartido).
12. `alimentacion` — subestación de tracción → feeder (violeta) → hilos de contacto → tren → retorno por carriles (cian), con partículas/guiones animados mostrando el sentido.
13. `cierre` — lista de piezas que aparece una a una con iconos + cartel de seguridad «Trátala siempre como si estuviera en tensión».

## Criterios de aceptación (Claude los comprobará)
1. `NODE_PATH=$(npm root -g) node render.js 5 20 40 60 80 100 120` genera capturas sin errores en consola.
2. Ningún texto se solapa con otro ni con la cabecera o los subtítulos; nada importante por debajo de y=900.
3. Se ven claramente: 2 hilos de contacto, péndolas por parejas, cable de tierra, compensación con contrapesos, cotas con las cifras de `datos-ca160.md`.
4. Hay movimiento de cámara (zoom/paneo) en al menos 6 escenas y parallax en la intro.
5. `seekTo(t)` es determinista (mismo `t` → misma imagen, también saltando hacia atrás).
6. No modificar `escenas.json`, `audio/`, `render.js`, `tts.py`.

No hagas commit ni renderices el vídeo completo (lo hace Claude). Responde con el formato de AGENTS.md si existe; si no, un resumen breve de lo hecho y lo que no hayas podido hacer.
