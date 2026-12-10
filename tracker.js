/* Holiday practice: student sign-in and attempt logging.
   Paste the URL of your Google Apps Script web app below (see SETUP-tracking.md).
   If it is left empty, the site works exactly the same and simply records nothing. */
window.TRACKER_ENDPOINT = 'https://script.google.com/macros/s/AKfycbxLNTrJycRrCYYY6BtfxxQSOcf_YZQKReE28-9FF-deHlZgfldp92zYnsrvehOzzU3qOw/exec';
 
(function () {
  var KEY = 'da1300-student';
  var ROLL_RE = /^[A-Z]{2}\d{2}[A-Z]\d{3}$/;
 
  function getStudent() {
    try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { return null; }
  }
  function setStudent(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
 
  function log(event, data) {
    var url = window.TRACKER_ENDPOINT, s = getStudent();
    if (!url || !s) return;
    var row = Object.assign({ event: event, name: s.name, roll: s.roll,
      page: location.pathname.split('/').pop() || 'index.html', client_time: new Date().toString() }, data || {});
    try {
      fetch(url, { method: 'POST', mode: 'no-cors', keepalive: true,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(row) }).catch(function () {});
    } catch (e) {}
  }
 
  var CSS = '\
.st-overlay{position:fixed;inset:0;z-index:100;background:rgba(10,14,25,.55);backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;padding:1rem}\
.st-card{background:var(--surface);color:var(--text);border:1px solid var(--border);border-radius:10px;max-width:420px;width:100%;padding:1.6rem 1.6rem 1.4rem;box-shadow:0 10px 40px rgba(0,0,0,.25)}\
.st-card h2{font-family:"IBM Plex Mono",monospace;font-size:1.15rem;margin:0 0 .4rem}\
.st-card p{color:var(--muted);font-size:.9rem;margin:0 0 1.1rem}\
.st-card label{display:block;font-size:.8rem;font-family:"IBM Plex Mono",monospace;color:var(--muted);margin:.8rem 0 .3rem}\
.st-card input{width:100%;background:var(--bg);color:var(--text);border:1px solid var(--border);border-radius:6px;padding:.65rem .75rem;font-size:1rem;font-family:inherit}\
.st-card input:focus{outline:2px solid var(--accent);outline-offset:1px}\
.st-err{color:var(--bad);font-size:.8rem;min-height:1.1rem;margin-top:.5rem}\
.st-card .btn{width:100%;margin-top:.6rem;padding:.75rem}\
.st-badge{font-family:"IBM Plex Mono",monospace;font-size:.75rem;color:var(--muted);margin-top:1rem}\
.st-badge button{background:none;border:0;color:var(--accent);font:inherit;cursor:pointer;padding:0;text-decoration:underline}';
 
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
 
  function showForm(onDone) {
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var cur = getStudent() || {};
    var ov = document.createElement('div');
    ov.className = 'st-overlay';
    ov.innerHTML = '<form class="st-card" novalidate>' +
      '<h2>👋 Welcome to Holiday Practice</h2>' +
      '<p>Tell us who you are so your instructors can see who is practising. Nothing here is graded, so attempt as often as you like!</p>' +
      '<label for="st-name">Your name</label><input id="st-name" autocomplete="name" value="' + esc(cur.name || '') + '" required>' +
      '<label for="st-roll">Roll number</label><input id="st-roll" autocomplete="off" placeholder="e.g. DA24B012" value="' + esc(cur.roll || '') + '" required>' +
      '<div class="st-err" id="st-err"></div>' +
      '<button class="btn" type="submit">Start practising →</button></form>';
    document.body.appendChild(ov);
    var form = ov.querySelector('form'), nameIn = ov.querySelector('#st-name'), rollIn = ov.querySelector('#st-roll'), err = ov.querySelector('#st-err');
    setTimeout(function () { (cur.name ? rollIn : nameIn).focus(); }, 30);
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var name = nameIn.value.trim().replace(/\s+/g, ' ');
      var roll = rollIn.value.trim().toUpperCase().replace(/\s+/g, '');
      if (name.length < 2) { err.textContent = 'Please enter your name.'; nameIn.focus(); return; }
      if (!ROLL_RE.test(roll)) { err.textContent = 'Roll numbers look like DA24B012 (2 letters, 2 digits, 1 letter, 3 digits).'; rollIn.focus(); return; }
      var changed = !cur.roll || cur.roll !== roll || cur.name !== name;
      setStudent({ name: name, roll: roll });
      ov.remove();
      if (changed) log('signed_in');
      if (onDone) onDone();
    });
  }
 
  function badge(container) {
    var s = getStudent(); if (!s || !container) return;
    var d = document.createElement('div'); d.className = 'st-badge';
    d.innerHTML = 'Practising as <b>' + esc(s.name) + '</b> (' + esc(s.roll) + ') · <button type="button">not you?</button>';
    d.querySelector('button').onclick = function () { showForm(function () { location.reload(); }); };
    container.appendChild(d);
  }
 
  /* Call on every practice page: asks for name and roll number once, then logs the visit (once per page per browser session). */
  function require(opts) {
    opts = opts || {};
    function after() {
      var k = 'da1300-visit-' + location.pathname + location.hash;
      var seen = false; try { seen = sessionStorage.getItem(k); sessionStorage.setItem(k, '1'); } catch (e) {}
      if (!seen) log('visit', opts.visit || {});
      if (opts.badgeIn) badge(document.querySelector(opts.badgeIn));
    }
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    if (getStudent()) after(); else showForm(after);
  }
 
  window.Tracker = { log: log, require: require, student: getStudent };
})();
 
