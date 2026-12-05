/* jterranova.com/diary/ : Justin's private diary.
   One essay per entry. Each entry is a single self-contained HTML file (images embedded) in the private bucket
   jt-private under diary/, listed in the admin-only table jt_diary. Sign-in is the same Google account and admin
   check as /triage/ (shared session). Justin (admin) sees everything; readers he adds see only the entries he
   shares with them (jt_diary_readers / jt_diary_shares, row-level security). Nothing private is in this file or
   anywhere in the public repo. Database setup: jt_diary.sql, then jt_diary_readers.sql, in this folder.
   Entry format: see "Diary" in AGENTS.md. */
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
  var state = { admin: false, reader: false, email: '', rows: [], shares: [], readers: [] };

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
    showGate('<h1>Diary</h1><p>A private diary. Sign in with Google to read it, or the entries shared with you.</p>' +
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
    showGate('<h1>Nothing here yet</h1><p>Nothing in this diary has been shared with ' + esc(email || 'this account') + '.</p>' +
      '<button type="button" class="btn" id="out2">Sign out</button>');
    $('#out2').addEventListener('click', signOut);
  }
  function signOut() { sb.auth.signOut().finally(function () { state.admin = state.reader = false; state.rows = []; closeReader(); history.replaceState(null, '', HOME); signInScreen(); }); }
  $('#signout').addEventListener('click', signOut);

  function start() {
    sb.auth.getSession().then(function (r) {
      var s = r.data && r.data.session;
      if (!s || !s.user || s.user.is_anonymous) return signInScreen();
      state.email = s.user.email || '';
      return sb.rpc('am_i_admin').then(function (a) {
        if (a.error) return signInScreen('Couldn’t check the admin list: ' + a.error.message);
        if (a.data === true) { state.admin = true; return true; }
        // Not the admin: a reader sees only what was shared with them (the database decides; this only picks the view).
        state.admin = false;
        return load().then(function (rows) { return rows.length > 0; }, function () { return false; });
      }).then(function (ok) {
        if (ok === undefined) return;
        if (!ok) return notAdmin(s.user.email);
        state.reader = !state.admin;
        menu.querySelectorAll('.adm').forEach(function (el) { el.hidden = state.reader; });
        gate.hidden = true; menu.hidden = false; view.hidden = false;
        route();
      });
    }).catch(function (e) { signInScreen(e && e.message); });
  }
  sb.auth.onAuthStateChange(function (ev) { if (ev === 'SIGNED_OUT' && (state.admin || state.reader)) { state.admin = state.reader = false; closeReader(); signInScreen(); } });

  // ---------- routing: #  list · #add  add an entry · #<slug>  read one entry ----------
  function route() {
    if (!state.admin && !state.reader) return;
    closeReader();
    var h = decodeURIComponent((location.hash || '').slice(1));
    menu.querySelectorAll('a[data-tab]').forEach(function (a) { a.classList.toggle('on', a.dataset.tab === (h === 'add' ? 'add' : 'list')); });
    if (state.admin && h === 'add') return addForm();
    if (state.admin && h === 'readers') return readersView();
    if (h && /^[a-z0-9][a-z0-9-]{1,79}$/.test(h)) return openEntry(h);
    return list();
  }
  addEventListener('hashchange', route);

  function load() {
    return sb.from('jt_diary').select('*').order('entry_date', { ascending: false }).order('created_at', { ascending: false }).then(function (r) {
      if (r.error) throw r.error;
      state.rows = r.data || [];
      if (!state.admin) return state.rows;
      // Admin only: who each entry is shared with (no error if the readers setup hasn't been run yet).
      return Promise.all([
        sb.from('jt_diary_readers').select('*').order('created_at'),
        sb.from('jt_diary_shares').select('slug,email')
      ]).then(function (x) {
        state.readers = (!x[0].error && x[0].data) || [];
        state.shares = (!x[1].error && x[1].data) || [];
        return state.rows;
      });
    });
  }
  function readerName(email) {
    var r = state.readers.filter(function (x) { return x.email === email; })[0];
    return (r && r.name) || email;
  }
  function sharedWith(slug) {
    return state.shares.filter(function (x) { return x.slug === slug; }).map(function (x) { return readerName(x.email); });
  }
  function list() {
    document.title = 'Diary · jterranova';
    view.innerHTML = state.reader
      ? '<div class="dhead"><p class="eyebrow">Shared with you</p><h1>Diary</h1>' +
        '<p>Entries Justin has chosen to share with you. Please keep them to yourself.</p></div>' +
        '<ol class="entries" id="entries"><li class="muted" style="padding:20px 0">Loading…</li></ol>'
      : '<div class="dhead"><p class="eyebrow">Private: only you, and anyone you share an entry with</p><h1>Diary</h1>' +
      '<p>Moments worth keeping, written down so they don’t get lost. Each entry is its own essay, on its own page.</p>' +
      '<p class="hint"><a href="#readers">Readers: share an entry with someone</a></p></div>' +
      '<ol class="entries" id="entries"><li class="muted" style="padding:20px 0">Loading…</li></ol>';
    load().then(function (rows) {
      if (!rows.length) { $('#entries').innerHTML = '<li class="empty" style="padding:22px 0">No entries yet.</li>'; return; }
      $('#entries').innerHTML = rows.map(function (r) {
        return '<li><a class="entry" href="#' + esc(r.slug) + '">' +
          '<span class="when"><b>' + (r.number ? 'No. ' + esc(r.number) : 'Entry') + '</b>' + esc(longDate(r.entry_date)) + '</span>' +
          '<h2>' + esc(r.title) + '</h2>' +
          (r.dek ? '<p>' + esc(r.dek) + '</p>' : '') +
          '<span class="flag">' + (state.reader ? 'Shared with you' : (r.shared ? 'Cleared to share' : 'Private') +
            (sharedWith(r.slug).length ? ' · read by ' + esc(sharedWith(r.slug).join(', ')) : '')) + '</span>' +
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
          ' <span class="muted">· ' + esc(longDate(r.entry_date)) + '</span></span><span class="pill">' + (state.reader ? 'Shared with you' : (r.shared ? 'Cleared' : 'Private')) + '</span></div>' +
          // Sandboxed without same-origin: the entry can run its own small scripts but can't read this page or the sign-in.
          '<iframe sandbox="allow-scripts allow-popups" referrerpolicy="no-referrer" title="' + esc(r.title) + '"></iframe>';
        readerEl.querySelector('iframe').src = readerUrl;
        document.body.appendChild(readerEl); document.body.style.overflow = 'hidden';
      });
    }).catch(function (e) { view.insertAdjacentHTML('afterbegin', '<p class="err">Couldn’t open that entry: ' + esc(e && e.message) + '</p>'); });
  }

  // ---------- readers: who can read which entry (admin only; the database enforces it) ----------
  function readersView() {
    document.title = 'Readers · Diary';
    view.innerHTML = '<div class="dhead"><p class="eyebrow">Diary</p><h1>Readers</h1>' +
      '<p>People you share entries with. They sign in with Google, using this exact address, and see only the entries ticked for them. Nobody is emailed or told; that’s up to you.</p></div>' +
      '<div id="rlist" class="readers"><p class="muted">Loading…</p></div>' +
      '<form class="edit" id="rf"><div class="two"><label>Google email<input id="remail" type="email" required maxlength="254"></label>' +
      '<label>Name<input id="rname" maxlength="120"></label></div>' +
      '<div class="actions"><button class="btn primary" type="submit">Add reader</button><a class="btn" href="#">Back</a></div><p id="rmsg"></p></form>';
    function draw() {
      var entries = state.rows;
      if (!state.readers.length) { $('#rlist').innerHTML = '<p class="muted">No readers yet.</p>'; return; }
      $('#rlist').innerHTML = state.readers.map(function (p) {
        return '<div class="reader-row"><div class="who"><b>' + esc(p.name || p.email) + '</b><span class="muted">' + esc(p.email) + '</span></div>' +
          '<div class="can">' + (entries.length ? entries.map(function (e) {
            var on = state.shares.some(function (x) { return x.slug === e.slug && x.email === p.email; });
            return '<label class="tick"><input type="checkbox" data-slug="' + esc(e.slug) + '" data-email="' + esc(p.email) + '"' + (on ? ' checked' : '') + '> ' +
              (e.number ? 'No. ' + esc(e.number) + ' · ' : '') + esc(e.title) + '</label>';
          }).join('') : '<span class="muted">No entries yet.</span>') + '</div>' +
          '<button type="button" class="btn small" data-remove="' + esc(p.email) + '">Remove</button></div>';
      }).join('');
    }
    function refresh() { return load().then(draw).catch(function (e) { $('#rlist').innerHTML = '<p class="err">Couldn’t load readers: ' + esc(e && e.message) + '</p>'; }); }
    $('#rlist').addEventListener('change', function (ev) {
      var cb = ev.target; if (!cb.dataset || !cb.dataset.slug) return;
      var q = cb.checked
        ? sb.from('jt_diary_shares').insert({ slug: cb.dataset.slug, email: cb.dataset.email })
        : sb.from('jt_diary_shares').delete().eq('slug', cb.dataset.slug).eq('email', cb.dataset.email);
      cb.disabled = true;
      q.then(function (r) { if (r.error) throw r.error; return refresh(); })
        .catch(function (e) { cb.checked = !cb.checked; cb.disabled = false; alertMsg('Not saved: ' + (e && e.message)); });
    });
    $('#rlist').addEventListener('click', function (ev) {
      var email = ev.target.dataset && ev.target.dataset.remove; if (!email) return;
      if (!confirm('Remove ' + email + '? They lose access to every entry.')) return;
      sb.from('jt_diary_readers').delete().eq('email', email).then(function (r) { if (r.error) throw r.error; return refresh(); })
        .catch(function (e) { alertMsg('Not removed: ' + (e && e.message)); });
    });
    $('#rf').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var email = $('#remail').value.trim().toLowerCase();
      sb.from('jt_diary_readers').upsert({ email: email, name: $('#rname').value.trim() || null }, { onConflict: 'email' }).then(function (r) {
        if (r.error) throw r.error;
        $('#remail').value = ''; $('#rname').value = ''; alertMsg('');
        return refresh();
      }).catch(function (e) { alertMsg('Not added: ' + (e && e.message)); });
    });
    function alertMsg(t) { $('#rmsg').className = t ? 'err' : ''; $('#rmsg').textContent = t; }
    refresh();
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
