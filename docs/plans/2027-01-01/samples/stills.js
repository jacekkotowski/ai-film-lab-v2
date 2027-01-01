// Draws the specs of things.js with the app's kit into sheet.png: node stills.js <apk-quickfilm folder>
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  p.on('pageerror', e => { console.log('PAGE ERROR', e.message); process.exitCode = 1; });
  await p.addScriptTag({ path: path.join(process.argv[2], 'app/assets/js/core/kit.js') });
  await p.addScriptTag({ path: path.join(__dirname, 'things.js') });
  const r = await p.evaluate(() => {
    const K = QFKit, m = K.canvasMeasure(), g = 30, w = 720, h = 1280, sw = 330, sh = 587, out = [];
    const sheet = document.createElement('canvas'); sheet.width = 3 * w + 4 * g; sheet.height = h + 3 * (sh + g) + 2 * g;
    const s = sheet.getContext('2d'); s.fillStyle = '#3A424C'; s.fillRect(0, 0, sheet.width, sheet.height);
    const c = document.createElement('canvas'); c.width = K.W; c.height = K.H; const x = c.getContext('2d');
    QFThings.specs.forEach((q, i) => {
      const sc = QFThings.PLACES[q.place](q, m); out.push({ place: q.place, steps: sc.steps.length, problems: K.problems(sc, m).concat(QFThings.crossed(sc, m)) });
      sc.steps.forEach((_, k) => { K.draw(x, sc, k, 1); s.drawImage(c, g + k * (sw + g), h + 2 * g + i * (sh + g), sw, sh); });
      s.drawImage(c, g + i * (w + g), g, w, h);
    });
    return { out, png: sheet.toDataURL('image/png') };
  });
  fs.writeFileSync(path.join(__dirname, 'sheet.png'), Buffer.from(r.png.split(',')[1], 'base64'));
  console.log(JSON.stringify(r.out)); await b.close();
})();
