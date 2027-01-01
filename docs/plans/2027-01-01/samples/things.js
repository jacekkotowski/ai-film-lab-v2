// SAMPLE ONLY (0.73, his yes 2027-01-01 to stills first): pictures of things, for sections without numbers.
// THINGS: a drawing, (x, y, h, color) -> kit shapes, centred on x, y and h high. PLACES: an arrangement, spec -> scene;
// the app places everything, the spec (what Gemini would answer) only names things, labels and their order.
(function (root) {
  'use strict';
  var K = root.QFKit, A = K.ACCENT, S = K.SECOND, D = K.DIM, I = K.INK, R = K.SICK, PANEL = '#1F2933';
  var P = Math.PI;
  function round(x0, y0, x1, y1, r) {   // the outline of a rectangle with round corners
    var q = [];
    [[x1 - r, y1 - r, 0], [x0 + r, y1 - r, 90], [x0 + r, y0 + r, 180], [x1 - r, y0 + r, 270]].forEach(function (c) {
      for (var a = 0; a <= 90; a += 10) { var g = (c[2] + a) * P / 180; q.push([c[0] + r * Math.cos(g), c[1] + r * Math.sin(g)]); } });
    q.push(q[0].slice()); return q;
  }
  function oval(x, y, rx, ry, a0, a1) { var q = [], n = 48; a0 = a0 || 0; a1 = a1 == null ? 2 * P : a1; for (var i = 0; i <= n; i++) { var g = a0 + (a1 - a0) * i / n; q.push([x + rx * Math.cos(g), y + ry * Math.sin(g)]); } return q; }
  function area(q, c) { return K.path(q, c, 1, { fill: true }); }
  function wire(q, c, w) { return K.path(q, c, w || 7); }
  function card(x0, y0, x1, y1, r, c, w, f) { var q = round(x0, y0, x1, y1, r); return [area(q, f || PANEL), wire(q, c, w)]; }

  var THINGS = {
    phone: function (x, y, h, c) {
      var w = h * 0.52, s = Math.min(1, h / 4);
      return card(x - w / 2, y - h / 2, x + w / 2, y + h / 2, 0.09 * h * (h > 5 ? 0.7 : 1), c || I, 7)
        .concat([wire([[x - w * 0.12, y + h / 2 - 0.3 * s], [x + w * 0.12, y + h / 2 - 0.3 * s]], D, 7), wire([[x - w * 0.18, y - h / 2 + 0.26 * s], [x + w * 0.18, y - h / 2 + 0.26 * s]], D, 7)]);
    },
    globe: function (x, y, h, c) {
      var r = h / 2; c = c || S;
      return [area(oval(x, y, r, r), PANEL), wire(oval(x, y, r, r), c), wire(oval(x, y, r * 0.45, r), c, 5), wire([[x - r, y], [x + r, y]], c, 5),
        wire(oval(x, y + r * 1.25, r * 1.05, r * 0.75, 1.22 * P, 1.78 * P), c, 5), wire(oval(x, y - r * 1.25, r * 1.05, r * 0.75, 0.22 * P, 0.78 * P), c, 5)];
    },
    wifi: function (x, y, h, c) {
      var b = y - h * 0.42, o = [K.dots([[x, b + 0.02]], h * 0.1, c || S)];
      [0.34, 0.62, 0.9].forEach(function (k) { o.push(wire(oval(x, b, h * k, h * k, 0.25 * P, 0.75 * P), c || S, 11)); });
      return o;
    },
    mast: function (x, y, h, c) {
      var b = y - h / 2, t = y + h * 0.28; c = c || S;
      var o = [wire([[x - h * 0.3, b], [x, t], [x + h * 0.3, b]], c), wire([[x - h * 0.2, b + h * 0.26], [x + h * 0.2, b + h * 0.26]], c, 5), wire([[x - h * 0.1, b + h * 0.52], [x + h * 0.1, b + h * 0.52]], c, 5), K.dots([[x, t]], h * 0.09, c)];
      [0.26, 0.46].forEach(function (k) { o.push(wire(oval(x, t, h * k, h * k, -0.22 * P, 0.22 * P), c)); o.push(wire(oval(x, t, h * k, h * k, 0.78 * P, 1.22 * P), c)); });
      return o;
    },
    server: function (x, y, h, c) {
      var w = h * 1.1, u = h / 3, o = []; c = c || I;
      for (var i = 0; i < 3; i++) {
        var b = y - h / 2 + i * u;
        o = o.concat(card(x - w / 2, b + 0.05, x + w / 2, b + u - 0.05, 0.1, c, 6));
        o.push(K.dots([[x - w * 0.34, b + u / 2], [x - w * 0.2, b + u / 2]], 0.06, c), wire([[x + w * 0.05, b + u / 2], [x + w * 0.36, b + u / 2]], c, 5));
      }
      return o;
    },
    hub: function (x, y, h, c) {   // an app tile: a knot of a network
      var r = h * 0.3, q = [90, 210, 330].map(function (g) { return [x + r * Math.cos(g * P / 180), y - h * 0.04 + r * Math.sin(g * P / 180)]; });
      return card(x - h / 2, y - h / 2, x + h / 2, y + h / 2, h * 0.22, c || A, 8, '#33291A')
        .concat(q.map(function (p) { return wire([[x, y - h * 0.04], p], c || A, 7); }), [K.dots(q, h * 0.085, c || A), K.dots([[x, y - h * 0.04]], h * 0.12, c || A)]);
    },
    chat: function (x, y, h, c) {   // an app tile: a message
      c = c || S; var w = h * 0.3, t = h * 0.22;
      return card(x - h / 2, y - h / 2, x + h / 2, y + h / 2, h * 0.22, c, 8, '#182A38')
        .concat([area(round(x - w, y - t * 0.6, x + w, y + t * 1.2, 0.12 * h), c), area([[x - w * 0.6, y - t * 0.5], [x - w * 0.55, y - t * 1.35], [x + w * 0.1, y - t * 0.5]], c),
          K.dots([[x - w * 0.5, y + t * 0.3], [x, y + t * 0.3], [x + w * 0.5, y + t * 0.3]], h * 0.045, '#182A38')]);
    },
    key: function (x, y, h, c) {   // lying, its bow to the left; 2.3 times as long as high
      c = c || A; var r = h / 2, l = x - h * 1.15 + r, e = x + h * 1.15;
      return [wire(oval(l, y, r * 0.85, r * 0.85), c, 20), wire([[l + r * 0.9, y], [e, y]], c, 20), wire([[e - 0.06, y], [e - 0.06, y - h * 0.36]], c, 20), wire([[e - h * 0.38, y], [e - h * 0.38, y - h * 0.28]], c, 20)];
    },
    safe: function (x, y, h, c) {
      c = c || I; var w = h * 1.15, r = h * 0.2, o = card(x - w / 2, y - h / 2 + 0.14, x + w / 2, y + h / 2, 0.16, c, 9);
      o.push(wire(round(x - w / 2 + 0.24, y - h / 2 + 0.38, x + w / 2 - 0.24, y + h / 2 - 0.24, 0.1), D, 5));
      [-1, 1].forEach(function (s) { o.push(wire([[x + s * w * 0.32 - 0.16, y - h / 2 + 0.06], [x + s * w * 0.32 + 0.16, y - h / 2 + 0.06]], c, 12)); });
      o.push(wire(oval(x, y + 0.07, r, r), c, 8), K.dots([[x, y + 0.07]], 0.09, c));
      for (var i = 0; i < 4; i++) { var g = (45 + 90 * i) * P / 180; o.push(wire([[x + r * Math.cos(g), y + 0.07 + r * Math.sin(g)], [x + 1.5 * r * Math.cos(g), y + 0.07 + 1.5 * r * Math.sin(g)]], c, 8)); }
      return o;
    }
  };
  function thing(n, x, y, h, c) { if (!THINGS[n]) throw new Error('no drawing "' + n + '"'); return THINGS[n](x, y, h, c); }
  // from x0, y0 to x1, y1, level but for one steep bend around xb, so it passes beside a label and not through it
  function bend(x0, y0, x1, y1, xb) { var q = [[x0, y0]], d = (x1 > x0 ? 1 : -1) * 0.2; for (var i = 0; i <= 30; i++) { var t = i / 30, e = t * t * (3 - 2 * t); q.push([xb - d + 2 * d * t, y0 + (y1 - y0) * e]); } q.push([x1, y1]); return q; }

  function dashes(q, on, gap) {   // a path cut into equal dashes by its length
    var o = [], cur = [q[0]], left = on, draw = true;
    for (var i = 1; i < q.length; i++) {
      var a = q[i - 1], b = q[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), at = 0;
      while (l - at > left) { at += left; var z = [a[0] + (b[0] - a[0]) * at / l, a[1] + (b[1] - a[1]) * at / l]; if (draw) { cur.push(z); o.push(cur); } draw = !draw; cur = [z]; left = draw ? on : gap; }
      left -= l - at; if (draw) cur.push(b);
    }
    if (draw && cur.length > 1) o.push(cur); return o;
  }

  // lines through words: every drawn line (not a filled panel under the word) against every text's box
  function crossed(scene, m) {
    var all = scene.background.concat.apply(scene.background, scene.steps), out = [];
    all.filter(function (t) { return t.t === 'text'; }).forEach(function (t) {
      var b = K.bounds(t, m);
      if (all.some(function (s) { return s.t === 'path' && !s.fill && s.points.some(function (p, i) { if (!i) return false; var a = s.points[i - 1];
        for (var k = 0; k <= 20; k++) { var x = a[0] + (p[0] - a[0]) * k / 20, y = a[1] + (p[1] - a[1]) * k / 20; if (x > b[0] - 0.05 && x < b[2] + 0.05 && y > b[1] && y < b[3]) return true; } return false; }); })) out.push('a line runs through "' + t.s + '"');
    });
    return out;
  }

  var PLACES = {
    // two ends joined by several ways; what is not needed stands last, crossed out
    ways: function (p, m) {
      var n = p.ways.length + (p.not ? 1 : 0), top = 5.75, pitch = (top - K.BOTTOM) / n, X = 3.15, ph = 2.5, pw = ph * 0.26, steps = [], mid = top - pitch * p.ways.length / 2;
      steps.push(thing(p.from, -X, mid, ph, A).concat(thing(p.to, X, mid, ph, A)));
      p.ways.concat(p.not ? [p.not] : []).forEach(function (w, i) {
        var off = p.not && i === p.ways.length, y = top - pitch * i - 0.72, c = off ? D : S, hh = 1.2, st = [];
        var w2 = w.thing === 'server' ? 0.85 : w.thing === 'wifi' ? 0.95 : 0.85;
        [-1, 1].forEach(function (s) {
          var yy = mid + (i - (n - 1) / 2) * -0.42, q = bend(s * (X - pw - 0.12), yy, s * w2, y, s * (off ? 2.14 : i === p.ways.length - 1 && p.not ? 1.72 : 1.95));
          if (off) { dashes(q, 0.2, 0.16).forEach(function (z) { st.push(wire(z, c, 6)); }); } else st.push(wire(q, c, 8));
        });
        st = st.concat(thing(w.thing, 0, y, hh, c));
        st.push(K.text(w.label, 0, y - hh / 2 - 0.82, { color: off ? R : I }));
        if (off) st.push(wire([[-0.95, y - 0.68], [0.95, y + 0.68]], R, 14), wire([[-0.95, y + 0.68], [0.95, y - 0.68]], R, 14));
        steps.push(st);
      });
      return { background: K.titles(p.title, m), steps: steps };
    },
    // things that come into one big thing, each with its name
    into: function (p, m) {
      var top = 5.45, h = top - K.BOTTOM, y = (top + K.BOTTOM) / 2, pitch = (h - 1.3) / p.things.length, steps = [thing(p.in, 0, y, h, I)], L = p.things.map(function (w) { return K.wrap(w.label, 4.3, 56, m); });
      var th = pitch - 0.9 - 0.86 * Math.max.apply(null, L.map(function (l) { return l.length; }));   // one size for all
      p.things.forEach(function (w, i) {
        var l = L[i], t = top - 0.75 - pitch * i;
        steps.push(thing(w.thing, 0, t - th / 2, th).concat(l.map(function (s, k) { return K.text(s, 0, t - th - 0.8 - 0.82 * k); })));
      });
      return { background: K.titles(p.title, m), steps: steps };
    },
    // one thing, the n parts it is written as, and where they are kept
    kept: function (p, m) {
      var cols = 4, rows = Math.ceil(p.n / cols), c = K.columns(cols, -4, 4, 0.25), rh = 0.98, t0 = 3.35, cards = [], keep = [];
      for (var i = 0; i < p.n; i++) {
        var q = c[i % cols], y = t0 - Math.floor(i / cols) * (rh + 0.2);
        cards = cards.concat(card(q[0], y - rh, q[1], y, 0.14, A, 5, '#33291A'), [K.text(i + 1, q[2], y - rh / 2 - 0.29)]);
      }
      var b = t0 - rows * (rh + 0.2), h = b - 0.75 - K.BOTTOM;
      keep.push(K.arrow(0, b - 0.02, 0, b - 0.68, A, 10, 0.34));
      return { background: K.titles(p.title, m), steps: [thing(p.thing, 0, 4.7, 1.25, A), cards, keep.concat(thing(p.in, 0, K.BOTTOM + h / 2, h, I))] };
    }
  };
  root.QFThings = { THINGS: THINGS, PLACES: PLACES, crossed: crossed, specs: [
    { place: 'ways', title: 'Reticulum', from: 'phone', to: 'phone', ways: [{ thing: 'globe', label: 'internet' }, { thing: 'wifi', label: 'Wi-Fi' }, { thing: 'mast', label: 'radio' }], not: { thing: 'server', label: 'no centre' } },
    { place: 'into', title: 'Two free apps', in: 'phone', things: [{ thing: 'hub', label: 'Ratspeak Core' }, { thing: 'chat', label: 'Ratspeak' }] },
    { place: 'kept', title: 'Twelve words', thing: 'key', n: 12, in: 'safe' }
  ] };
})(window);
