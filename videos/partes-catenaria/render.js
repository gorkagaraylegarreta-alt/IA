// Uso: node render.js            -> salida/video.mp4
//      node render.js 5 20 33    -> salida/prev-<t>.png (capturas de prueba)
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs'), path = require('path');
const FPS = 25;
(async () => {
  const esc = JSON.parse(fs.readFileSync('escenas.json', 'utf8'));
  const dur = JSON.parse(fs.readFileSync('audio/duraciones.json', 'utf8'));
  fs.mkdirSync('salida', { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await page.addInitScript(([e, d]) => { window.ESCENAS = e; window.DUR = d; }, [esc, dur]);
  await page.goto('file://' + path.resolve('index.html'));
  await page.waitForFunction(() => window.LISTO === true);
  const total = await page.evaluate(() => window.TOTAL);
  const args = process.argv.slice(2).map(Number);
  if (args.length) {
    for (const t of args) { await page.evaluate(t => window.seekTo(t), t); await page.screenshot({ path: `salida/prev-${t}.png` }); }
    console.log('capturas', args, 'total', total); await browser.close(); return;
  }
  const n = Math.ceil(total * FPS);
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-i', 'audio/narracion.wav', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'medium', '-crf', '20',
    '-c:a', 'aac', '-b:a', '160k', '-af', 'apad', '-t', String(total), 'salida/video.mp4'], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < n; i++) {
    await page.evaluate(t => window.seekTo(t), i / FPS);
    const buf = await page.screenshot({ type: 'jpeg', quality: 90 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 250 === 0) console.log(`${i}/${n}`);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  await browser.close(); console.log('salida/video.mp4', total.toFixed(1), 's');
})();
