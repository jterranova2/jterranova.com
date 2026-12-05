/* jterranova.com/diary/ : Justin's private diary.
   One essay per entry. Each entry is a single self-contained HTML file (images embedded) in the private bucket
   jt-private under diary/, listed in the admin-only table jt_diary. Sign-in is the same Google account and admin
   check as /triage/ (shared session). Nothing private is in this file or anywhere in the public repo.
   Database setup: jt_diary.sql in this folder. Entry format: see "Diary" in AGENTS.md. */
(function () {
  'use strict';
  var SB_URL = 'https://bbrznvcfsrkdcppsphfi.supabase.co';
  var SB_KEY = 'sb_publishable_VcvK39pFfjGDswffVIMQEw_xuq4jHgh';
  var BUCKET = 'jt-private';
  var HOME = '/diary/';
  var sb = window.supabase.createClient(SB_URL, SB_KEY, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce', storageKey: 'jt-triage-auth' }
  });

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var gate = $('#gate'), view = $('#view'), menu = $('#menu');
  var state = { admin: false, rows: [] };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function longDate(d) {
    var p = String(d || '').split('-');
    if (p.length !== 3) return '';
    return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2], 12)).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  }
  function slugify(s) {
    return String(s || '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);
  }

  // ---------- sign-in gate (same Google sign-in and admin list as /triage/) ----------
  function showGate(html) { view.hidden = true; menu.hidden = true; gate.hidden = false; gate.innerHTML = html; }
  function signInScreen(msg) {
    showGate('<h1>Diary</h1><p>Your private diary. Sign in with the Google account you use for Soulflake.</p>' +
      '<button type="button" class="btn primary" id="google">Sign in with Google</button>' + (msg ? '<p class="err">' + esc(msg) + '</p>' : ''));
    $('#google').addEventListener('click', function () {
      this.disabled = true; this.textContent = 'Opening Google…';
      // Google returns to /triage/ (the redirect URL Supabase already allows); triage sends you back here.
      try { localStorage.setItem('jt-return', HOME + (location.hash || '')); } catch (e) {}
      sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + '/triage/' } }).then(function (r) {
        if (r.error) signInScreen(r.error.message);
      });
    });
  }
  function notAdmin(email) {
    showGate('<h1>Not on the list</h1><p>' + esc(email || 'This account') + ' isn’t this site’s admin, so there’s nothing to show.</p>' +
      '<button type="button" class="btn" id="out2">Sign out</button>');
    $('#out2').addEventListener('click', signOut);
  }
  function signOut() { sb.auth.signOut().finally(function () { state.admin = false; closeReader(); history.replaceState(null, '', HOME); signInScreen(); }); }
  $('#signout').addEventListener('click', signOut);

  function start() {
    sb.auth.getSession().then(function (r) {
      var s = r.data && r.data.session;
      if (!s || !s.user || s.user.is_anonymous) return signInScreen();
      return sb.rpc('am_i_admin').then(function (a) {
        if (a.error) return signInScreen('Couldn’t check the admin list: ' + a.error.message);
        if (a.data !== true) { state.admin = false; return notAdmin(s.user.email); }
        state.admin = true;
        gate.hidden = true; menu.hidden = false; view.hidden = false;
        route();
      });
    }).catch(function (e) { signInScreen(e && e.message); });
  }
  sb.auth.onAuthStateChange(function (ev) { if (ev === 'SIGNED_OUT' && state.admin) { state.admin = false; closeReader(); signInScreen(); } });

  // ---------- routing: #  list · #add  add an entry · #<slug>  read one entry ----------
  function route() {
    if (!state.admin) return;
    closeReader();
    var h = decodeURIComponent((location.hash || '').slice(1));
    menu.querySelectorAll('a[data-tab]').forEach(function (a) { a.classList.toggle('on', a.dataset.tab === (h === 'add' ? 'add' : 'list')); });
    if (h === 'add') return addForm();
    if (h && /^[a-z0-9][a-z0-9-]{1,79}$/.test(h)) return openEntry(h);
    return list();
  }
  addEventListener('hashchange', route);

  function load() {
    return sb.from('jt_diary').select('*').order('entry_date', { ascending: false }).order('created_at', { ascending: false }).then(function (r) {
      if (r.error) throw r.error;
      state.rows = r.data || [];
      return state.rows;
    });
  }
  function list() {
    document.title = 'Diary · jterranova';
    view.innerHTML = '<div class="dhead"><p class="eyebrow">Only you can see this</p><h1>Diary</h1>' +
      '<p>Moments worth keeping, written down so they don’t get lost. Each entry is its own essay, on its own page.</p></div>' +
      '<ol class="entries" id="entries"><li class="muted" style="padding:20px 0">Loading…</li></ol>';
    load().then(function (rows) {
      if (!rows.length) { $('#entries').innerHTML = '<li class="empty" style="padding:22px 0">No entries yet.</li>'; return; }
      $('#entries').innerHTML = rows.map(function (r) {
        return '<li><a class="entry" href="#' + esc(r.slug) + '">' +
          '<span class="when"><b>' + (r.number ? 'No. ' + esc(r.number) : 'Entry') + '</b>' + esc(longDate(r.entry_date)) + '</span>' +
          '<h2>' + esc(r.title) + '</h2>' +
          (r.dek ? '<p>' + esc(r.dek) + '</p>' : '') +
          '<span class="flag">' + (r.shared ? 'Cleared to share' : 'Private') + '</span>' +
          '</a></li>';
      }).join('');
    }).catch(function (e) {
      var m = e && e.message || '';
      $('#entries').innerHTML = '<li class="err" style="padding:20px 0">Couldn’t load the diary: ' + esc(m) +
        (/jt_diary/.test(m) ? ' (the diary table isn’t set up yet: run diary/jt_diary.sql).' : '') + '</li>';
    });
  }

  // ---------- reading one entry (its own page: jterranova.com/diary/#slug) ----------
  var readerEl = null, readerUrl = null;
  function closeReader() {
    if (readerEl) { readerEl.remove(); readerEl = null; }
    if (readerUrl) { URL.revokeObjectURL(readerUrl); readerUrl = null; }
    document.body.style.overflow = '';
  }
  function openEntry(slug) {
    if (!view.innerHTML || !$('#entries')) list();
    var go = state.rows.length ? Promise.resolve(state.rows) : load();
    go.then(function (rows) {
      var r = rows.filter(function (x) { return x.slug === slug; })[0];
      if (!r) { history.replaceState(null, '', HOME); return list(); }
      document.title = r.title + ' · Diary';
      return sb.storage.from(BUCKET).download(r.file_path).then(function (d) {
        if (d.error || !d.data) throw d.error || new Error('No file.');
        closeReader();
        readerUrl = URL.createObjectURL(new Blob([d.data], { type: 'text/html' }));
        readerEl = document.createElement('div'); readerEl.className = 'frame reader';
        readerEl.innerHTML = '<div class="fbar"><a href="#" class="btn small">← Diary</a><span class="t">' + esc(r.title) +
          ' <span class="muted">· ' + esc(longDate(r.entry_date)) + '</span></span><span class="pill">' + (r.shared ? 'Cleared' : 'Private') + '</span></div>' +
          // Sandboxed without same-origin: the entry can run its own small scripts but can't read this page or the sign-in.
          '<iframe sandbox="allow-scripts allow-popups" referrerpolicy="no-referrer" title="' + esc(r.title) + '"></iframe>';
        readerEl.querySelector('iframe').src = readerUrl;
        document.body.appendChild(readerEl); document.body.style.overflow = 'hidden';
      });
    }).catch(function (e) { view.insertAdjacentHTML('afterbegin', '<p class="err">Couldn’t open that entry: ' + esc(e && e.message) + '</p>'); });
  }

  // ---------- adding or replacing an entry from its HTML file ----------
  function meta(doc, name) {
    var el = doc.querySelector('meta[name="' + name + '"]') || doc.querySelector('meta[property="' + name + '"]');
    return el ? (el.getAttribute('content') || '').trim() : '';
  }
  function addForm() {
    document.title = 'Add an entry · Diary';
    view.innerHTML = '<div class="dhead"><p class="eyebrow">Diary</p><h1>Add an entry</h1>' +
      '<p>Pick the entry’s HTML file. Its title, date and summary are read from the file; check them, then save. Saving again with the same short name replaces the entry.</p></div>' +
      '<form class="edit" id="f">' +
      '<label>Entry file (.html)<input type="file" id="file" accept=".html,text/html" required></label>' +
      '<label>Title<input id="title" maxlength="160" required></label>' +
      '<div class="two"><label>Date<input id="date" type="date" required></label><label>Number<input id="num" type="number" min="1" step="1"></label></div>' +
      '<label>Summary<textarea id="dek" maxlength="400"></textarea></label>' +
      '<label>Short name (its link: jterranova.com/diary/#…)<input id="slug" pattern="[a-z0-9][a-z0-9-]{1,79}" required></label>' +
      '<div class="actions"><button class="btn primary" id="save" type="submit">Save entry</button><a class="btn" href="#">Cancel</a></div>' +
      '<p class="hint">The file stays private in your storage. Nothing here is published.</p><p id="msg"></p></form>';
    var file = null;
    $('#file').addEventListener('change', function () {
      file = this.files && this.files[0];
      if (!file) return;
      file.text().then(function (t) {
        var doc = new DOMParser().parseFromString(t, 'text/html');
        var title = meta(doc, 'og:title') || (doc.title || '').replace(/\s+·.*$/, '');
        $('#title').value = title;
        $('#date').value = meta(doc, 'diary:date');
        $('#num').value = meta(doc, 'diary:number');
        $('#dek').value = meta(doc, 'og:description') || meta(doc, 'description');
        $('#slug').value = meta(doc, 'diary:slug') || slugify(title);
      });
    });
    $('#f').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var slug = $('#slug').value.trim(), date = $('#date').value;
      if (!file || !/^[a-z0-9][a-z0-9-]{1,79}$/.test(slug) || !/^\d{4}-\d{2}-\d{2}$/.test(date)) { $('#msg').className = 'err'; $('#msg').textContent = 'Pick a file and check the date and short name.'; return; }
      var path = 'diary/' + date + '-' + slug + '.html';
      var btn = $('#save'); btn.disabled = true; btn.textContent = 'Saving…';
      sb.storage.from(BUCKET).upload(path, file, { upsert: true, contentType: 'text/html' }).then(function (u) {
        if (u.error) throw u.error;
        var row = { slug: slug, title: $('#title').value.trim(), entry_date: date, dek: $('#dek').value.trim() || null,
          file_path: path, number: $('#num').value ? parseInt($('#num').value, 10) : null };
        return sb.from('jt_diary').upsert(row, { onConflict: 'slug' }).select().maybeSingle();
      }).then(function (r) {
        if (r.error) throw r.error;
        state.rows = [];
        location.hash = slug;
      }).catch(function (e) {
        btn.disabled = false; btn.textContent = 'Save entry';
        $('#msg').className = 'err'; $('#msg').textContent = 'Not saved: ' + (e && e.message);
      });
    });
  }

  start();
})();
