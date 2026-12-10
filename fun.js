/* Colour, illustrations and small celebrations for the DA1300 holiday practice pages. */
(function () {

  // Section colours live here too, so pages get them even if an old practice.css is cached
  (function () {
    var st = document.createElement('style'); st.id = 'fun-colours';
    st.textContent = "/* ---------- Colour for each quiz / section ---------- */\n.q-bash     { --q: #1f9d55; --q2: #7ee39b; }\n.q-git      { --q: #e8552f; --q2: #f6a823; }\n.q-pybasic  { --q: #3776ab; --q2: #f2c230; }\n.q-pyadv    { --q: #7c4dff; --q2: #ff6fa8; }\n.q-problems { --q: #0e9f9a; --q2: #f6a823; }\n.q-euler    { --q: #d9468a; --q2: #4f7dff; }\n:root[data-theme=\"dark\"] .q-bash    { --q: #3ddc84; }\n:root[data-theme=\"dark\"] .q-git     { --q: #ff7a52; }\n:root[data-theme=\"dark\"] .q-pybasic { --q: #5ea8ec; }\n:root[data-theme=\"dark\"] .q-pyadv   { --q: #a68bff; }\n:root[data-theme=\"dark\"] .q-problems{ --q: #2fd1c8; }\n:root[data-theme=\"dark\"] .q-euler   { --q: #ff6fae; }\n.art { display: block; width: 100%; height: 100%; }\n.art .blink { animation: blink 1s steps(1) infinite; }\n.art .bob { animation: bob 2.4s ease-in-out infinite; }\n@keyframes blink { 50% { opacity: 0; } }\n@keyframes bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }\n@media (prefers-reduced-motion: reduce) { .art .blink, .art .bob { animation: none; } }\n";
    document.head.appendChild(st);
  })();
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Small code-themed illustrations (drawn in SVG, coloured by the page's --q variable)
  var ART = {
    bash: '<svg viewBox="0 0 120 80" class="art" aria-hidden="true"><rect x="6" y="8" width="108" height="64" rx="8" fill="#1d2130"/><rect x="6" y="8" width="108" height="14" rx="8" fill="#2a3042"/><rect x="6" y="16" width="108" height="6" fill="#2a3042"/><circle cx="16" cy="15" r="2.6" fill="#ff5f57"/><circle cx="25" cy="15" r="2.6" fill="#febc2e"/><circle cx="34" cy="15" r="2.6" fill="#28c840"/><text x="14" y="38" font-family="IBM Plex Mono,monospace" font-size="9" fill="var(--q)">$ ls *.py</text><text x="14" y="50" font-family="IBM Plex Mono,monospace" font-size="9" fill="#cfd6ea">main.py  bfs.py</text><text x="14" y="62" font-family="IBM Plex Mono,monospace" font-size="9" fill="var(--q)">$</text><rect class="blink" x="22" y="55" width="5" height="9" fill="#cfd6ea"/></svg>',
    git: '<svg viewBox="0 0 120 80" class="art" aria-hidden="true"><path d="M10 52 H110" stroke="var(--q)" stroke-width="4" stroke-linecap="round"/><path d="M34 52 C44 52 44 26 56 26 H76 C88 26 88 52 98 52" fill="none" stroke="var(--q2)" stroke-width="4" stroke-linecap="round"/><g fill="var(--surface)" stroke-width="4"><circle cx="18" cy="52" r="7" stroke="var(--q)"/><circle cx="34" cy="52" r="7" stroke="var(--q)"/><circle cx="60" cy="26" r="7" stroke="var(--q2)"/><circle cx="78" cy="26" r="7" stroke="var(--q2)"/><circle cx="66" cy="52" r="7" stroke="var(--q)"/><circle cx="98" cy="52" r="8" stroke="var(--q)" fill="var(--q)"/></g><text x="52" y="13" font-family="IBM Plex Mono,monospace" font-size="8" fill="var(--q2)">feature</text><text x="10" y="72" font-family="IBM Plex Mono,monospace" font-size="8" fill="var(--q)">main</text></svg>',
    pybasic: '<svg viewBox="0 0 120 80" class="art" aria-hidden="true"><path d="M14 58 C26 36 40 36 48 50 S70 66 80 46 S98 22 106 30" fill="none" stroke="var(--q)" stroke-width="11" stroke-linecap="round"/><path d="M14 58 C26 36 40 36 48 50 S70 66 80 46 S98 22 106 30" fill="none" stroke="var(--q2)" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/><circle cx="106" cy="30" r="9" fill="var(--q)"/><circle cx="109" cy="27" r="2.6" fill="#fff"/><circle cx="109.6" cy="27" r="1.2" fill="#1d2130"/><path d="M114 32 l6 2 M114 32 l6 -1" stroke="#e5484d" stroke-width="1.5" stroke-linecap="round"/><text x="10" y="18" font-family="IBM Plex Mono,monospace" font-size="10" font-weight="600" fill="var(--q)">&gt;&gt;&gt;</text></svg>',
    pyadv: '<svg viewBox="0 0 120 80" class="art" aria-hidden="true"><g stroke="var(--q)" stroke-width="2.5"><line x1="40" y1="16" x2="24" y2="40"/><line x1="40" y1="16" x2="56" y2="40"/><line x1="24" y1="40" x2="14" y2="64"/><line x1="24" y1="40" x2="34" y2="64"/><line x1="56" y1="40" x2="66" y2="64"/></g><g fill="var(--q)"><circle cx="40" cy="16" r="8"/><circle cx="24" cy="40" r="7"/><circle cx="56" cy="40" r="7"/><circle cx="14" cy="64" r="6"/><circle cx="34" cy="64" r="6"/><circle cx="66" cy="64" r="6"/></g><text x="36.5" y="19.5" font-family="IBM Plex Mono,monospace" font-size="9" fill="#fff">8</text><g><rect x="84" y="54" width="28" height="12" rx="3" fill="var(--q)"/><rect x="84" y="40" width="28" height="12" rx="3" fill="var(--q)" opacity=".75"/><rect class="bob" x="84" y="26" width="28" height="12" rx="3" fill="var(--q2)"/></g><text x="86" y="19" font-family="IBM Plex Mono,monospace" font-size="8" fill="var(--q2)">push</text></svg>',
    problems: '<svg viewBox="0 0 120 80" class="art" aria-hidden="true"><text x="8" y="56" font-family="IBM Plex Mono,monospace" font-size="44" font-weight="600" fill="var(--q)">{</text><text x="88" y="56" font-family="IBM Plex Mono,monospace" font-size="44" font-weight="600" fill="var(--q)">}</text><rect x="36" y="24" width="40" height="5" rx="2.5" fill="var(--q2)"/><rect x="42" y="35" width="32" height="5" rx="2.5" fill="var(--q)" opacity=".7"/><rect x="42" y="46" width="22" height="5" rx="2.5" fill="var(--q)" opacity=".7"/><rect x="36" y="57" width="30" height="5" rx="2.5" fill="var(--q2)"/></svg>',
    euler: '<svg viewBox="0 0 120 80" class="art" aria-hidden="true"><text x="8" y="50" font-family="Georgia,serif" font-size="44" fill="var(--q)">Σ</text><text x="48" y="40" font-family="Georgia,serif" font-style="italic" font-size="26" fill="var(--q2)">π</text><text x="76" y="56" font-family="Georgia,serif" font-size="22" fill="var(--q)">√n</text><text x="8" y="72" font-family="IBM Plex Mono,monospace" font-size="9" fill="var(--muted)">1 1 2 3 5 8 13 …</text></svg>'
  };

  var BADGE_WORD = { bash: 'Shell', git: 'Git', pybasic: 'Python', pyadv: 'Algorithm' };
  function badge(key, score, total) {
    var f = score / total;
    var level = f >= 0.9 ? 'Guru' : f >= 0.7 ? 'Pro' : f >= 0.4 ? 'Explorer' : 'Rookie';
    return { name: (BADGE_WORD[key] || '') + ' ' + level, level: level };
  }
  function badgeSVG(level) {
    var stars = { Rookie: 1, Explorer: 2, Pro: 3, Guru: 4 }[level] || 1, s = '';
    for (var k = 0; k < stars; k++) s += '<path transform="translate(' + (40 - (stars - 1) * 9 + k * 18) + ' 58) scale(.42)" d="M0 -14 L4 -4 L15 -4 L6 3 L9 14 L0 7 L-9 14 L-6 3 L-15 -4 L-4 -4 Z" fill="#fff"/>';
    return '<svg viewBox="0 0 80 88" class="badge-svg" aria-hidden="true"><path d="M40 4 L74 22 L74 62 L40 84 L6 62 L6 22 Z" fill="var(--q)"/><path d="M40 12 L67 26 L67 58 L40 76 L13 58 L13 26 Z" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><text x="40" y="44" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="20" font-weight="600" fill="#fff">' +
      ({ Rookie: 'I', Explorer: 'II', Pro: 'III', Guru: 'IV' }[level]) + '</text>' + s + '</svg>';
  }

  // Confetti burst from a point on the screen
  function confetti(x, y, big) {
    if (reduce) return;
    var c = document.createElement('canvas');
    c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:90';
    var dpr = window.devicePixelRatio || 1;
    c.width = innerWidth * dpr; c.height = innerHeight * dpr;
    document.body.appendChild(c);
    var g = c.getContext('2d'); g.scale(dpr, dpr);
    var cs = getComputedStyle(document.body);
    var colors = [cs.getPropertyValue('--q').trim() || '#2f63e0', cs.getPropertyValue('--q2').trim() || '#f7c948', '#ff5d8f', '#2fc4b2', '#ffb703', '#8b5cf6'];
    var n = big ? 160 : 45, P = [];
    for (var i = 0; i < n; i++) {
      var a = big ? Math.random() * Math.PI * 2 : -Math.PI / 2 + (Math.random() - 0.5) * 1.8;
      var v = (big ? 6 : 4) + Math.random() * (big ? 8 : 5);
      P.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (big ? 3 : 1), r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.4,
        w: 5 + Math.random() * 5, h: 3 + Math.random() * 4, c: colors[i % colors.length] });
    }
    var t0 = performance.now(), life = big ? 2200 : 1300;
    (function frame(t) {
      var dt = t - t0; g.clearRect(0, 0, innerWidth, innerHeight);
      P.forEach(function (p) {
        p.vy += 0.25; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        g.save(); g.globalAlpha = Math.max(0, 1 - dt / life); g.translate(p.x, p.y); g.rotate(p.r);
        g.fillStyle = p.c; g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); g.restore();
      });
      if (dt < life) requestAnimationFrame(frame); else c.remove();
    })(t0);
  }

  // Types code into an element, line by line
  function typeLines(el, lines) {
    var html = lines.map(function (l) { return '<div class="tl ' + (l.cls || '') + '">' + (l.prompt ? '<span class="tp">' + l.prompt + '</span>' : '') + '<span class="tt"></span></div>'; }).join('') + '<span class="tcur"></span>';
    el.innerHTML = html;
    var rows = el.querySelectorAll('.tt'), cur = el.querySelector('.tcur');
    if (reduce) { lines.forEach(function (l, i) { rows[i].textContent = l.text; }); return; }
    var li = 0, ci = 0;
    (function step() {
      if (li >= lines.length) return;
      var row = rows[li], txt = lines[li].text;
      row.parentNode.appendChild(cur);
      if (lines[li].instant) { row.textContent = txt; li++; ci = 0; setTimeout(step, 350); return; }
      row.textContent = txt.slice(0, ++ci);
      if (ci >= txt.length) { li++; ci = 0; setTimeout(step, 450); } else setTimeout(step, 38 + Math.random() * 40);
    })();
  }

  window.FUN = { art: ART, badge: badge, badgeSVG: badgeSVG, confetti: confetti, typeLines: typeLines };
})();
