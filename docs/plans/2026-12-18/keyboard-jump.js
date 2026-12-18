const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const root = '/home/user/apk-quickfilm/app/assets';
const types = { html: 'text/html', js: 'text/javascript', css: 'text/css' };
const server = http.createServer((req, res) => { const p = path.join(root, decodeURIComponent(req.url.split('?')[0]));
  fs.readFile(p, (e, b) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'content-type': (types[p.split('.').pop()] || 'text/plain') + '; charset=utf-8' }); res.end(b); }); });
(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r)); const base = 'http://127.0.0.1:' + server.address().port + '/';
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 393, height: 800 } });
  const long = 'First, the disease is rare and only ten in a thousand have it.\nSecond, false alarms add up quickly.\nThird, a second test helps a lot.';
  const film = { version: 1, id: 'f1', title: 'T', length: 60, rate: 1.47, created: 'x', updated: 'x', sections: [{ kind: 'intro', text: 'Hello there.', key: 'intro' },
    { kind: 'middle', text: long, key: 'a' }, { kind: 'middle', text: long, key: 'b' }, { kind: 'middle', text: long, key: 'c' }, { kind: 'outro', text: 'Thank you.', key: 'outro' }] };
  await pg.goto(base + 'films.html'); await pg.evaluate(f => localStorage.setItem('qf.film.' + f.id, JSON.stringify(f)), film);
  await pg.goto(base + 'write.html?id=f1'); await pg.waitForTimeout(800);
  const at = async (l) => console.log(l.padEnd(34), JSON.stringify(await pg.evaluate(() => { const e = document.activeElement && document.activeElement.id ? document.activeElement : document.querySelector('#sec-3');
    const r = e.getBoundingClientRect(); return { scrollY, fieldTop: Math.round(r.top), fieldBottom: Math.round(r.bottom), view: innerHeight, sticky: document.querySelector('.sticky').offsetHeight }; })));
  for (const sel of ['#sec-3', '#sec-4']) {
    await pg.setViewportSize({ width: 393, height: 800 });
    await pg.evaluate(s => document.querySelector(s).scrollIntoView({ block: 'end' }), sel); await pg.waitForTimeout(200);
    await pg.evaluate(s => window.scrollBy(0, -40), sel);
    await pg.click(sel); await pg.keyboard.press('End'); await at(sel + ' tapped, no keyboard');
    await pg.setViewportSize({ width: 393, height: 470 }); await pg.waitForTimeout(300); await at(sel + ' keyboard up (470 px)');
    await pg.keyboard.type(' more'); await pg.waitForTimeout(100); await at(sel + ' typed');
    await pg.setViewportSize({ width: 393, height: 800 }); await pg.waitForTimeout(300); await at(sel + ' keyboard down');
  }
  await b.close(); server.close();
})();
