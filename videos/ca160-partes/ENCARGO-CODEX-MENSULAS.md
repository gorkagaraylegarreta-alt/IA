# Encargo Codex — Redibujar las ménsulas según planos CA-160 (v3)

Proyecto: `videos/ca160-partes/` (vídeo de formación «CA-160 pieza a pieza»). Solo tocas `index.html`.
No ejecutes Chromium ni render: Claude hace las capturas. No hagas commit.

## Problema
La ménsula de la vista transversal (`function transverse`) está mal: parece de alta velocidad, con
aisladores junto al poste. En la CA-160 clásica (NAE 300) **la ménsula NO va aislada en el poste**: el
aislamiento está junto a los cables (aislador vertical bajo el sustentador y aislador en el atirantado).

## Referencia (planos reales, míralos)
- `ref/plano-ca1rttg-ca8.png` → ménsula **Ca1RTTG** + apoyo de sustentador **Ca6RT** + atirantado **Ca8** (atirantado DENTRO).
- `ref/plano-ca10rttg-ca7.png` → ménsula **Ca10RTTG** + **Ca6RT** + atirantado **Ca7** (atirantado FUERA).

## Geometría Ca1RTTG + Ca6RT + Ca8 en coordenadas de la escena (poste en x=310, hilos y=318)
Ya convertidas desde el plano (escala ≈ 0,346 px escena por px plano). Dibuja todo dentro de `assembly`:
1. **Herraje superior** en el poste a (331,178): pequeña chapa/abrazadera atornillada.
2. **Tirante**: varilla fina (≈4 px, NO tubo gordo) horizontal de (331,178) a la unión (628,175), con un
   **tensor/torniquete** (rectángulo alargado ~30×7 px) cerca del poste, hacia x≈350–380.
3. **Herraje inferior / rótula** en el poste a (339,315): abrazadera + bulón.
4. **Tubo inclinado (cuerpo)**: tubo gordo (≈11 px, gradiente `url(#tube)` con contorno oscuro como ahora)
   de (339,315) subiendo hasta la unión (628,175).
5. **Tubo horizontal** (prolongación): mismo grosor, de (628,175) a (786,175). Pequeño codo redondeado en la unión.
6. **Ca6RT**: aislador VERTICAL de pie sobre el tubo horizontal en x=704, de y≈171 a y≈133 (cuerpo con
   3 faldones horizontales, color cerámica/marrón como el `insulator()` actual) con una base de 2 tornillos
   sobre el tubo. El **sustentador** se apoya ENCIMA del aislador: mueve el círculo del sustentador a (704,131).
7. Bajo el tubo horizontal en x=704: soporte en «V» (183–199) y una pieza rectangular (≈14×20 px, 199–219),
   y de ahí una **péndola rígida** vertical fina hasta el tubo de atirantado (y=280).
8. **Ca8 (atirantado dentro)**: un **tirante corto** sale del tubo inclinado en (≈500,247) hacia abajo-derecha;
   allí un **aislador de atirantado** inclinado ~18° (de (523,266) a (561,279), faldones tipo campana);
   después el **tubo de atirantado** horizontal (≈5 px) de (561,280) a (716,280).
9. **Brazo de atirantado**: de una grapa sobre el tubo de atirantado en (602,283) baja en diagonal hasta la
   **grifa** en el hilo de contacto (704,318), con el extremo ligeramente curvado hacia abajo.
10. Hilos de contacto: deja los dos círculos actuales (705 y 732, y=318) y que la grifa toque el de 705.
    Cota «1,40 m» del escenario `hilos`: de y=131 (sustentador) a y=318.

## Ca10RTTG + Ca7 (atirantado FUERA)
Función aparte que dibuje la variante, mismo poste y misma vía, según `ref/plano-ca10rttg-ca7.png`:
tirante e inclinado igual pero el tubo horizontal **sigue más allá del eje** (hasta x≈820) y allí **dobla
hacia abajo** (codo y tramo inclinado bajando unos 70 px); en su extremo cuelga el aislador de atirantado
Ca7 y el tubo de atirantado vuelve HACIA el eje (hacia el poste) a y=280; el brazo de atirantado va de
(≈790,283) a la grifa en el hilo (≈732,318). Ca6RT y sustentador igual que en Ca1RTTG. Péndola: cable fino.

## Escena `mensula` (ahora dura 20,3 s; la narración está en `escenas.json`)
- 0–45 %: construcción animada de **Ca1RTTG + Ca6RT + Ca8** pieza a pieza (herrajes → tubo inclinado →
  tirante → tubo horizontal → Ca6RT → atirantado). Etiquetas con `leader()`: «Tubo inclinado», «Tirante»,
  «Aislador Ca6RT (sustentador)», «Aislador de atirantado», «Brazo de atirantado». Rótulo pequeño
  «Ca1RTTG · atirantado dentro».
- 55–100 %: fundido a **Ca10RTTG + Ca7** con rótulo «Ca10RTTG · atirantado fuera».
- Las demás escenas que usan `transverse` (`poste`, `sustentador`, `hilos`) muestran Ca1RTTG ya montada.
- Etiquetas: que no se solapen con el poste, los tubos ni la zona de subtítulos (parte baja).

## Vista longitudinal (`function longitudinal`, línea ~253)
Sustituye el dibujo del herraje en cada poste por la ménsula vista de lado: tubo horizontal corto saliendo
del poste a la altura y≈158, aislador VERTICAL Ca6RT encima, con el sustentador apoyado en su punta
(el sustentador pasa por y=167 en los postes: ajusta para que coincida) y la péndola rígida + brazo de
atirantado bajando hasta el hilo (y=330). Nada de aisladores junto al poste.

## Subtítulos
La narración de `mensula` tiene 3 frases: muestra el subtítulo **por frases**, repartiendo el tiempo de la
escena proporcional al nº de caracteres (aplícalo a todas las escenas, en `$("sub").textContent`).

## Criterios de aceptación
- Ningún aislador en el poste en ninguna escena.
- Sustentador sobre el aislador vertical Ca6RT; tirante fino con tensor; tubo inclinado gordo.
- Variante atirantado fuera con el tubo doblado más allá del eje.
- Sin errores de JavaScript; `window.seekTo`, `window.TOTAL`, `window.LISTO` siguen funcionando.
- Responde al final con la lista de cambios.
