// SAMPLE ONLY (scratchpad): what a library of plots could look like. One entry = one drawing: when to use it, the form of
// the numbers it takes, one example from his films. draw(p) returns the kit's scene {background, steps}; no number is made up here.
(function (root) {
  'use strict';
  var K = root.QFKit, T = K.text, A = K.ACCENT, S = K.SECOND, D = K.DIM, I = K.INK, H = K.HEALTHY, R = K.SICK;
  function dash(x0, y0, x1, y1, c, w) { var l = K.line(x0, y0, x1, y1, c || D, w || 3); l.dash = true; return l; }
  function ring(x, y, r, c, w) { return K.arc(x, y, r, 0, 2 * Math.PI - 1e-6, c || A, w || 6); }
  function curve(f, a, b, n) { var o = []; for (var i = 0; i <= n; i++) { var t = a + (b - a) * i / n; o.push(f(t)); } return o; }
  function man(h, x, y, c) {   // the desktop's kit.man: head 0.13 of the height, body 0.2 of it wide
    var r = h * 0.065, bh = h - 2 * r - h * 0.02, w = h * 0.2, q = [], c0 = Math.min(h * 0.08, bh / 2);
    [[x + w / 2 - c0, y + bh - c0, 0], [x - w / 2 + c0, y + bh - c0, 90], [x - w / 2 + c0, y + c0, 180], [x + w / 2 - c0, y + c0, 270]].forEach(function (k) {
      for (var a = 0; a <= 90; a += 15) { var g = (k[2] + a) * Math.PI / 180; q.push([k[0] + c0 * Math.cos(g), k[1] + c0 * Math.sin(g)]); } });
    return [K.path(q, c || A, 1, { fill: true }), K.dots([[x, y + h - r]], r, c || A)];
  }
  var L = [];
  function add(e) { L.push(e); }

  add({ id: 'bars', shelf: 'plots', name: 'Bars, one marked', when: 'a few things, one number each; one bar is the point', film: 'The Social Reckoning',
    p: { title: 'Points for a post', rows: [['like', 1], ['emoji', 5], ['comment', 30]], mark: 2 },
    draw: function (p, m) {
      var ws = p.rows.map(function (r) { return Math.max(K.fits(r[0], 56, m), 1.6); }), c = K.columns(ws, -4, 4, 0.35), bw = Math.min.apply(null, c.map(function (q) { return q[1] - q[0]; })) / 2, base = -2.9, top = 4.3, max = Math.max.apply(null, p.rows.map(function (r) { return r[1]; }));
      return { background: [K.title(p.title, m), K.line(-4, base, 4, base, D, 4)], steps: p.rows.map(function (r, i) {
        var h = (top - base) * r[1] / max, col = i === p.mark ? A : H;
        return [K.box(c[i][2] - bw, base, c[i][2] + bw, base + h, col), T(r[1], c[i][2], base + h + 0.25, { color: i === p.mark ? A : I, size: i === p.mark ? 80 : 64 }), T(r[0], c[i][2], base - 0.75, { color: i === p.mark ? A : I })]; }) };
    } });

  add({ id: 'histogram', shelf: 'plots', name: 'Histogram', when: 'many values of one thing: where most of them sit, and a limit', film: 'the lengths of his 38 films',
    p: { title: 'My films, in minutes', values: root.FILMS.map(function (f) { return f.s / 60; }), from: 0.5, to: 6.5, bin: 0.5, ticks: [1, 2, 3, 4, 5, 6], limit: 3, limitName: 'a Short' },
    draw: function (p, m) {
      var n = Math.round((p.to - p.from) / p.bin), x0 = -3.9, w = 7.8 / n, base = -2.6, cnt = Array.apply(null, Array(n)).map(function () { return 0; });
      p.values.forEach(function (v) { cnt[Math.floor((v - p.from) / p.bin + 1e-9)]++; });
      var u = Math.min(0.42, 6.6 / Math.max.apply(null, cnt)), X = function (v) { return x0 + (v - p.from) / p.bin * w; }, a = [], b = [], inside = p.values.filter(function (v) { return v <= p.limit; }).length;
      cnt.forEach(function (c, i) { for (var k = 0; k < c; k++) (p.from + (i + 1) * p.bin <= p.limit + 1e-9 ? a : b).push(K.box(x0 + i * w + 0.03, base + k * u + 0.03, x0 + (i + 1) * w - 0.03, base + (k + 1) * u - 0.02, p.from + (i + 1) * p.bin <= p.limit + 1e-9 ? A : H)); });
      return { background: [K.title(p.title, m), K.line(-4, base, 4, base, D, 4)].concat(p.ticks.map(function (t) { return T(t, X(t), base - 0.8, { color: D }); })),
        steps: [a.concat(b), [dash(X(p.limit), base, X(p.limit), 4.7, S, 5), T(p.limitName, X(p.limit), 4.95, { color: S })],
          [T(inside + ' of ' + p.values.length, X(p.limit) + 0.35, 2.6, { color: A, align: 'left', size: 72 }), T('fit', X(p.limit) + 0.35, 1.65, { color: A, align: 'left' })]] };
    } });

  add({ id: 'bubbles', shelf: 'plots', name: 'Bubbles', when: 'three numbers for each thing: across, up, and how big', film: 'the words, length and shots of his 29 films',
    p: { title: 'Words and length', x: 'words', y: 'min', points: root.FILMS.filter(function (f) { return f.words; }).map(function (f) { return [f.words, f.s / 60, f.shots]; }), xt: [300, 600, 900], yt: [2, 4, 6], xmax: 1010, ymax: 6.9 },
    draw: function (p, m) {
      var x0 = -3.0, x1 = 3.95, y0 = -2.3, y1 = 4.9, X = function (v) { return x0 + v / p.xmax * (x1 - x0); }, Y = function (v) { return y0 + v / p.ymax * (y1 - y0); };
      var big = p.points.reduce(function (a, b) { return b[2] > a[2] ? b : a; }), r = function (s) { return 0.1 * Math.sqrt(s); };
      var ax = [K.title(p.title, m), K.line(x0, y0, x1, y0, D, 4), K.line(x0, y0, x0, y1, D, 4), T(p.y, x0 + 0.2, y1 - 0.35, { color: D, align: 'left' }), T(p.x, x1, y0 + 0.25, { color: D, align: 'right' })];
      p.xt.forEach(function (t) { ax.push(T(t, X(t), y0 - 0.8, { color: D })); }); p.yt.forEach(function (t) { ax.push(T(t, x0 - 0.25, Y(t) - 0.22, { color: D, align: 'right' })); });
      return { background: ax, steps: [p.points.filter(function (q) { return q !== big; }).sort(function (a, b) { return b[2] - a[2]; }).reduce(function (o, q) { return o.concat([K.dots([[X(q[0]), Y(q[1])]], r(q[2]) + 0.025, K.BACKGROUND), K.dots([[X(q[0]), Y(q[1])]], r(q[2]), H)]); }, []),
        [K.dots([[X(big[0]), Y(big[1])]], r(big[2]), A, 0.9), T(big[2] + ' shots', X(big[0]) - 0.75, Y(big[1]) - 0.2, { color: A, align: 'right' })]] };
    } });

  add({ id: 'curve', shelf: 'plots', name: 'Curve', when: 'one thing falls or grows with another; two points read off it', film: 'Screening - 95 Percent Accurate',
    p: { title: 'Truly sick', sens: 0.9, fpr: 0.05, at: [10, 500], xt: [[10, '10'], [100, '100'], [1000, '1k'], [10000, '10k']], yt: [0, 0.2, 0.4, 0.6], under: 'sick: 1 in ...' },
    draw: function (p, m) {
      var x0 = -2.05, x1 = 3.2, y0 = -1.9, y1 = 4.6, X = function (n) { return x0 + (Math.log10(n) - 1) / 3 * (x1 - x0); }, Y = function (v) { return y0 + v / 0.7 * (y1 - y0); };
      var f = function (n) { return p.sens / n / (p.sens / n + p.fpr * (1 - 1 / n)); }, ax = [K.title(p.title, m)];
      p.yt.forEach(function (t) { ax.push(K.line(x0, Y(t), x1 + 0.3, Y(t), D, t ? 1.5 : 4), T(Math.round(t * 100) + '%', x0 - 0.2, Y(t) - 0.22, { color: D, align: 'right' })); });
      p.xt.forEach(function (t) { ax.push(T(t[1], X(t[0]), y0 - 0.9, { color: D })); }); ax.push(T(p.under, 0.6, y0 - 1.85, { color: D }));
      var one = function (n, dx, dy) { return [ring(X(n), Y(f(n)), 0.3), T(Math.round(f(n) * 100) + '%', X(n) + dx, Y(f(n)) + dy, { color: A, align: 'left', size: 72 })]; };
      return { background: ax, steps: [[K.path(curve(function (t) { var n = Math.pow(10, t); return [X(n), Y(f(n))]; }, 1, 4, 90), I, 7)], one(p.at[0], 0.5, 0.0), one(p.at[1], 0.2, 0.6)] };
    } });

  add({ id: 'table', shelf: 'tests and errors', name: 'Four outcomes', when: 'a yes/no test on a crowd: who is caught, missed, alarmed, cleared', film: 'Screening - 95 Percent Accurate',
    p: { title: 'Four outcomes', cols: ['sick', 'healthy'], rows: ['alarm', 'no alarm'], tp: 18, fn: 2, fp: 499, tn: 9481 },
    draw: function (p, m) {
      var c = [-1.7, 2.05], big = 0.28, num = function (v) { return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ','); };
      var block = function (n, top, col) { return K.dots(K.gridPoints(n, 6, big, c[0] - 3 * big, top), 0.09, col); };
      var small = function (n, top) { return K.dots(K.gridPoints(n, 125, 0.03, c[1] - 125 * 0.015, top), 0.011, H); };
      var row = function (s, y) { var t = T(s, -3.38, y, { color: D }); t.turn = true; return t; };
      return { background: [K.title(p.title, m), T(p.cols[0], c[0], 5.0, { color: R }), T(p.cols[1], c[1], 5.0), K.line(-0.05, 5.5, -0.05, -3.7, D, 3), K.line(-3.95, 4.7, 4, 4.7, D, 3), K.line(-3.95, 0.75, 4, 0.75, D, 3), row(p.rows[0], 2.7), row(p.rows[1], -1.4)],
        steps: [[T(num(p.tp), c[0], 3.7, { color: R, size: 80 }), block(p.tp, 3.3, R)], [T(num(p.fp), c[1], 3.7, { color: A, size: 80 }), small(p.fp, 3.3)],
          [T(num(p.fn), c[0], -0.35, { color: R, size: 80 }), block(p.fn, -0.7, R)], [T(num(p.tn), c[1], -0.35, { size: 80 }), small(p.tn, -0.7)]] };
    } });

  add({ id: 'cutoff', shelf: 'tests and errors', name: 'Two groups, one cut-off', when: 'where a line is drawn between two groups, and the two errors it makes', film: 'the same test: 90 % caught, 5 % false alarms',
    p: { title: 'One line, two errors', groups: ['healthy', 'sick'], apart: 2.926, cut: 1.645, fp: 'false alarm 5%', fn: 'missed 10%' },
    draw: function (p, m) {
      var sd = 0.98, m0 = -1.55, m1 = m0 + p.apart * sd, base = -1.6, h = 5.2, xc = m0 + p.cut * sd, g = function (mu) { return function (x) { return [x, base + h * Math.exp(-0.5 * Math.pow((x - mu) / sd, 2))]; }; };
      var area = function (mu, a, b, c) { return K.path([[a, base]].concat(curve(g(mu), a, b, 40)).concat([[b, base]]), c, 1, { fill: true, opacity: 0.85 }); };
      return { background: [K.title(p.title, m), K.line(-4, base, 4, base, D, 4)],
        steps: [[K.path(curve(g(m0), -4, 2.4, 80), H, 7), T(p.groups[0], m0 - 0.45, 4.25, { color: H }), K.path(curve(g(m1), -2.3, 4, 80), I, 7), T(p.groups[1], m1 + 0.5, 4.25)],
          [dash(xc, base - 0.2, xc, 5.3, S, 6)], [area(m0, xc, 2.4, A), T(p.fp, 0, base - 1.0, { color: A })], [area(m1, -2.3, xc, R), T(p.fn, 0, base - 1.95, { color: R })]] };
    } });

  add({ id: 'misses', shelf: 'tests and errors', name: 'How far off', when: 'guesses against the truth: the mean miss, and what one big miss does', film: 'numbers of an example, no film yet',
    p: { title: 'One big miss', misses: [1, -2, 2, -3, 10], truth: 'truth' },
    draw: function (p, m) {
      var n = p.misses.length, y = 0.55, u = 0.41, X = function (i) { return -2.9 + i * 5.8 / (n - 1); }, mae = p.misses.reduce(function (a, v) { return a + Math.abs(v); }, 0) / n, rms = Math.sqrt(p.misses.reduce(function (a, v) { return a + v * v; }, 0) / n);
      var worst = p.misses.reduce(function (a, v, i) { return Math.abs(v) > Math.abs(p.misses[a]) ? i : a; }, 0);
      return { background: [K.title(p.title, m), K.line(-4, y, 4, y, I, 5), T(p.truth, 4, y - 0.8, { align: 'right', color: D })],
        steps: [[].concat.apply([], p.misses.map(function (v, i) { var c = i === worst ? A : H; return [K.line(X(i), y, X(i), y + v * u, c, 9), K.dots([[X(i), y + v * u]], 0.17, c), T(Math.abs(v), X(i) + (i === worst ? -0.65 : 0.0), i === worst ? y + v * u - 0.2 : v > 0 ? y - 0.8 : y + 0.2, { color: c })]; })),
          [T('mean miss ' + mae.toFixed(1), 0, -2.15)], [T('RMSE ' + rms.toFixed(1), 0, -3.35, { color: A, size: 72 })]] };
    } });

  add({ id: 'group', shelf: 'shooting', name: 'Group and centre', when: 'holes on a target: their centre, and how far it is from the aim', film: 'Zeroing a Rifle Sight',
    p: { title: 'Group centre', holes: [[-6, -3.5], [-3, -4], [-5.5, -6.5], [-3.5, -6]], hole: 0.28, from: -8, to: 2 },
    draw: function (p, m) {
      var s = 0.7, ax = -(p.from + p.to) / 2 * s, ay = 4.0, X = function (c) { return ax + c * s; }, Y = function (c) { return ay + c * s; }, g = [K.title(p.title, m)], n = p.holes.length;
      for (var i = p.from; i <= p.to; i++) g.push(K.line(X(i), Y(p.from), X(i), Y(p.to), D, i ? 1 : 3), K.line(X(p.from), Y(i), X(p.to), Y(i), D, i ? 1 : 3));
      g.push(K.line(X(0) - 0.35, Y(0), X(0) + 0.35, Y(0), I, 9), K.line(X(0), Y(0) - 0.35, X(0), Y(0) + 0.35, I, 9), T('aim', X(0) + 0.3, Y(0) + 0.35, { align: 'left' }));
      var cx = p.holes.reduce(function (a, q) { return a + q[0]; }, 0) / n, cy = p.holes.reduce(function (a, q) { return a + q[1]; }, 0) / n;
      return { background: g, steps: [[K.dots(p.holes.map(function (q) { return [X(q[0]), Y(q[1])]; }), p.hole * s, H)], [ring(X(cx), Y(cy), 0.3, A, 8), K.dots([[X(cx), Y(cy)]], 0.09, A)],
        [K.arrow(X(cx), Y(cy), X(cx), Y(0), A, 6, 0.3), K.arrow(X(cx), Y(0), X(0) - 0.4, Y(0), S, 6, 0.3), T(Math.abs(cy) + ' cm low', 0, -2.6, { color: A }), T(Math.abs(cx) + ' cm left', 0, -3.55, { color: S })]] };
    } });

  add({ id: 'range', shelf: 'shooting', name: 'Range by height', when: 'a thing of known height, read in the reticle: how far it is', film: 'Measuring with a MIL Reticle',
    p: { title: 'Range by height', metres: 1.78, mil: 4 },
    draw: function (p, m) {
      var s = 1.0, tip = 5.2, far = Math.round(p.metres * 1000 / p.mil), bars = { 2: 1.25, 3: 1.0, 4: 0.833, 5: 1.0 }, Y = function (v) { return tip - v * s; }, lines = [K.path([[-0.833 * s, Y(0.9)], [0, tip], [0.833 * s, Y(0.9)]], I, 7), K.line(0, Y(0.9), 0, Y(5.3), I, 6)];
      Object.keys(bars).forEach(function (b) { lines.push(K.line(-bars[b] / 2 * s, Y(b), bars[b] / 2 * s, Y(b), I, 6)); });
      return { background: [K.title(p.title, m)].concat(lines), steps: [man(p.mil * s, -2.4, Y(p.mil), A).concat([dash(-1.9, Y(p.mil), 1.15, Y(p.mil), S, 4), dash(-1.9, tip, -0.1, tip, D, 3)]), [T(p.mil + ' mil', 1.3, Y(p.mil) - 0.22, { color: S, align: 'left' })],
        [T(p.metres + ' m × 1000 ÷ ' + p.mil, 0, -1.85)], [T('= ' + far + ' m', 0, -3.1, { color: A, size: 80 })]] };
    } });

  add({ id: 'drop', shelf: 'shooting', name: 'Drop', when: 'how far a bullet falls below the line of the barrel, by time', film: 'Measuring with a MIL Reticle',
    p: { title: 'Drop', g: 9.81, times: [0.5, 1], law: 'drop ≈ ½ g t²', say: ['twice the time,', '4 times the drop'] },
    draw: function (p, m) {
      var y0 = 4.4, x0 = -3.9, per = 6.6, d = function (t) { return 0.5 * p.g * t * t; }, u = 3.7 / d(1), X = function (t) { return x0 + per * t; }, Y = function (t) { return y0 - d(t) * u; };
      return { background: [K.title(p.title, m), dash(x0, y0, 4, y0, D, 4)], steps: [[K.path(curve(function (t) { return [X(t), Y(t)]; }, 0, 1, 50), I, 7)],
        [].concat.apply([], p.times.map(function (t, i) { return [K.line(X(t), y0, X(t), Y(t), A, 7), T(t + ' s', X(t), y0 + 0.3, { color: S }), T(d(t).toFixed(1) + ' m', X(t) + (i ? 0 : 0.1), Y(t) - 0.85, { color: A, align: i ? 'center' : 'right' })]; })),
        [T(p.law, 0, -1.65, { size: 72 })], [T(p.say[0], 0, -2.85), T(p.say[1], 0, -3.7, { color: A })]] };
    } });

  add({ id: 'compass', shelf: 'map', name: 'There and back', when: 'a bearing and the way back: add half the circle', film: 'Back azimuth; Map and Calculator',
    p: { title: '6400 mil', full: 6400, there: 1200, ticks: [0, 1600, 3200, 4800] },
    draw: function (p, m) {
      var c = [0, 2.0], r = 1.85, w = 3.55, v = function (b) { var a = 2 * Math.PI * b / p.full; return [Math.sin(a), Math.cos(a)]; }, u = v(p.there), q = [-u[1] * 0.3, u[0] * 0.3], b = [c[0] + u[0] * w, c[1] + u[1] * w], back = (p.there + p.full / 2) % p.full;
      var at = [[0, r + 0.2, 'center'], [r + 0.15, -0.75, 'left'], [0, -r - 0.8, 'center'], [-r - 0.1, -0.2, 'right']];
      return { background: [K.title(p.title, m), ring(c[0], c[1], r, D, 6)].concat(p.ticks.map(function (t, i) { return T(t, c[0] + at[i][0], c[1] + at[i][1], { color: D, align: at[i][2] }); })),
        steps: [[K.arrow(c[0], c[1], b[0], b[1], A, 9, 0.35), T('there ' + p.there, 0, -1.7, { color: A })], [K.arrow(b[0] + q[0], b[1] + q[1], c[0] + q[0], c[1] + q[1], S, 9, 0.35), T('back ' + p.there + ' + ' + p.full / 2, 0, -2.65, { color: S })], [T('= ' + back, 0, -3.75, { color: S, size: 72 })]] };
    } });

  add({ id: 'code', shelf: 'code', name: 'Score and sort (R)', done: 1, when: 'a weighted sum for each row, the best first', film: 'The Social Reckoning',
    p: { title: 'Points for a post', lines: ['posts |>', '  mutate(score =', '   1 * like +', '   5 * emoji +', '  30 * comment) |>', '  arrange(-score)'], notes: ['the top score first'] },
    draw: function (p) { return { background: [], steps: [[]], code: p }; } });


  add({ id: 'people', shelf: 'tests and errors', name: 'People (in the app now)', when: 'a count becomes people, and the few it is about', film: 'Screening - 95 Percent Accurate', p: { title: '499 false alarms', n: 499, k: 1.5, say: 'the needle: 1.5' },
    draw: function (p, m) { var q = root.QFRecipes.T12({ n: p.n, k: p.k, top: 5.2, height: 7.4, places: [201, 230] }); q.background.unshift(K.title(p.title, m)); q.steps[1].push(T(p.say, 0, -3.6, { color: A })); return q; } });

  add({ id: 'clicks', shelf: 'shooting', name: 'Clicks', when: 'a correction in centimetres, counted in clicks of two sights', film: 'Zeroing a Rifle Sight',
    p: { title: '5 cm up', cm: 5, metres: 100, sights: [['½ MOA', 0.5], ['¼ MOA', 0.25]] },
    draw: function (p, m) {
      var top = 3.9, u = 1.05, moa = p.metres * Math.tan(Math.PI / 180 / 60) * 100;
      return { background: [K.title(p.title, m)], steps: p.sights.map(function (s, i) {
        var x = i ? 2.1 : -2.1, c = i ? S : A, step = s[1] * moa, n = Math.round(p.cm / step), y0 = top - p.cm * u, o = [T(s[0], x, top + 0.65, { color: c }), K.line(x, y0, x, top, D, 5), K.line(x - 0.75, y0, x + 0.75, y0, I, 6), K.line(x - 0.75, top, x + 0.75, top, I, 6)];
        for (var k = 1; k <= n; k++) o.push(K.box(x - 0.42, y0 + (k - 1) * step * u + 0.04, x + 0.42, y0 + k * step * u - 0.04, c, 0.9));
        return o.concat([T(n + ' clicks', x, y0 - 1.05, { color: c, size: 64 }), T(step.toFixed(2) + ' cm', x, y0 - 2.0, { color: D })]); }) };
    } });

  add({ id: 'reticle', shelf: 'shooting', name: 'Reticle, to scale', when: 'the etching of his own sight, whole or a part of it', film: 'Measuring with a MIL Reticle',
    p: { title: 'The reticle', say: ['1 dot = 1 mil', '= 10 cm at 100 m'] },
    draw: function (p, m) {   // aimanim/aurora.py: the ACSS Aurora MIL, in mil from the chevron's tip
      var s = 0.27, c = [0, 2.6], X = function (v) { return c[0] + v * s; }, Y = function (v) { return c[1] + v * s; }, st = { 6: 600, 8: 500, 10: 400, 12: 300, 14: 200 }, nums = { 6: 6, 10: 4, 14: 2 };
      var bars = { 2: 1.25, 3: 1, 4: 0.833, 5: 1, 6: 0.5, 7: 0.5, 8: 0.5, 9: 0.5, 10: 1 }, grid = { 2: 2, 3: 3, 4: 4, 5: 5, 6: 5, 7: 5, 8: 5, 9: 5, 10: 5 }, g = [], dots = [], heavy = [], tall = function (x) { return 70 * 0.0254 / (st[x] * 0.9144) * 1000; };
      [-1, 1].forEach(function (k) { g.push(K.line(X(k * 6), Y(0), X(k * 14), Y(0), I, 3)); for (var x = 7; x < 14; x++) if (!st[x]) g.push(K.line(X(k * x), Y(0.25), X(k * x), Y(-0.25), I, 3));
        Object.keys(st).forEach(function (x) { g.push(K.line(X(k * x), Y(-tall(x) / 2), X(k * x), Y(tall(x) / 2), I, 3)); if (nums[x]) g.push(T(nums[x], X(k * x), Y(tall(x) / 2) + 0.12)); });
        for (var d = 1; d <= 5; d++) (d === 5 ? heavy : dots).push([X(k * d), Y(0)]); Object.keys(grid).forEach(function (r) { for (var j = 1; j <= grid[r]; j++) dots.push([X(k * j), Y(-r)]); }); });
      g.push(K.line(X(0), Y(-0.9), X(0), Y(-10), I, 3)); Object.keys(bars).forEach(function (b) { g.push(K.line(X(-bars[b] / 2), Y(-b), X(bars[b] / 2), Y(-b), I, 3)); });
      g.push(K.path([[X(-0.8335), Y(-0.9)], [X(0), Y(0)], [X(0.8335), Y(-0.9)]], A, 4), K.dots(dots, 0.035, I), K.dots(heavy, 0.063, I));
      return { background: [K.title(p.title, m)], steps: [g, [T(p.say[0], 0, -1.7, { color: A })], [T(p.say[1], 0, -2.75, { color: S })]] };
    } });

  add({ id: 'sql', shelf: 'code', name: 'Score and sort (SQL)', when: 'the same, in SQL', film: 'the same example', p: { title: 'Points for a post', lang: 'sql', lines: ['SELECT post,', '   1 * likes +', '   5 * emojis +', '  30 * comments', '  AS score', 'FROM posts', 'ORDER BY score', '  DESC'], notes: [] },
    draw: function (p) { return { background: [], steps: [[]], code: p }; } });

  var order = ['bars', 'histogram', 'bubbles', 'curve', 'people', 'table', 'cutoff', 'misses', 'reticle', 'range', 'clicks', 'group', 'drop', 'compass', 'code', 'sql'];
  root.PLOTS = order.map(function (k) { return L.filter(function (e) { return e.id === k; })[0]; });
})(window);
