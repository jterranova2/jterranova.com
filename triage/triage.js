/* jterranova.com triage area (jterranova.com/triage/).
   Sign-in is the Soulflake account (Google), checked against Soulflake's admin list in the database, the same check
   liveminiatures.com/admin/ uses. Everything shown here is fetched after sign-in; the database refuses it to anyone
   who is not on that list, so nothing private is in this file or anywhere in the public repo.
   Database setup: jt_triage.sql in this folder (table jt_projects, bucket jt-private). */
(function () {
  'use strict';
  var SB_URL = 'https://bbrznvcfsrkdcppsphfi.supabase.co';
  var SB_KEY = 'sb_publishable_VcvK39pFfjGDswffVIMQEw_xuq4jHgh';
  var BUCKET = 'jt-private';
  var HOME = '/triage/';
  var sb = window.supabase.createClient(SB_URL, SB_KEY, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce', storageKey: 'jt-triage-auth' }
  });

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var gate = $('#gate'), view = $('#view'), menu = $('#menu');
  var state = { admin: false, user: null, rows: [], filter: 'all' };

  var STATUS = [
    ['review', 'Ready for you'],
    ['building', 'Building'],
    ['live', 'Live'],
    ['parked', 'Parked'],
    ['dropped', 'Dropped']
  ];
  var STATUS_NAME = {}; STATUS.forEach(function (s) { STATUS_NAME[s[0]] = s[1]; });
  var DECISIONS = [['ship', 'Ship it'], ['keep', 'Keep building'], ['park', 'Park'], ['drop', 'Drop']];
  var DECISION_NAME = {}; DECISIONS.forEach(function (d) { DECISION_NAME[d[0]] = d[1]; });

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function when(t) {
    if (!t) return '';
    return new Date(t).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'America/Los_Angeles' }) + ' PT';
  }
  function safeLink(u) {
    u = String(u || '');
    return /^(https:\/\/|\/)/i.test(u) ? u : '';
  }

  // ---------- sign-in gate ----------
  function showGate(html) { view.hidden = true; view.replaceChildren(); menu.hidden = true; gate.hidden = false; gate.innerHTML = html; }
  function signInScreen(msg) {
    showGate('<h1>Command center</h1><p>Your private feed, lists and builds. Sign in with the Google account you use for Soulflake.</p>' +
      '<button type="button" class="btn primary" id="google">Sign in with Google</button>' + (msg ? '<p class="err">' + esc(msg) + '</p>' : ''));
    $('#google').addEventListener('click', function () {
      this.disabled = true; this.textContent = 'Opening Google…';
      if (/^#(?:overview|communications|projects|notes|library|history|prompts|feed|lists|new|doc\/[a-z0-9-]+)$/.test(location.hash)) {
        try { localStorage.setItem('jt-return', HOME + location.hash); } catch (e) {}
      }
      sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + HOME } }).then(function (r) {
        if (r.error) signInScreen(r.error.message);
      });
    });
  }
  function notAdmin(email) {
    showGate('<h1>Not on the list</h1><p>' + esc(email || 'This account') + ' isn’t this site’s admin, so there’s nothing to show.</p>' +
      '<button type="button" class="btn" id="out2">Sign out</button>');
    $('#out2').addEventListener('click', signOut);
  }
  function signOut() { sb.auth.signOut().finally(function () { state.admin = false; history.replaceState(null, '', HOME); signInScreen(); }); }
  $('#signout').addEventListener('click', signOut);

  function start() {
    var q = new URLSearchParams(location.search);
    if (q.get('error_description')) { signInScreen(q.get('error_description')); history.replaceState(null, '', HOME); return; }
    sb.auth.getSession().then(function (r) {
      var s = r.data && r.data.session;
      if (location.search) history.replaceState(null, '', HOME + location.hash);
      if (!s || !s.user || s.user.is_anonymous) return signInScreen();
      state.user = s.user;
      // Signed in from the Diary or the homepage: Google returns here (the allowed redirect URL), so send the reader back,
      // admin or not. The Diary itself decides what this account may see.
      var back = null;
      try { back = localStorage.getItem('jt-return'); localStorage.removeItem('jt-return'); } catch (e) {}
      if (back && /^\/triage\/#(?:overview|communications|projects|notes|library|history|prompts|feed|lists|new|doc\/[a-z0-9-]+)$/.test(back)) history.replaceState(null, '', back);
      if (back && /^\/(diary\/(#[a-z0-9-]*)?)?$/.test(back)) { location.replace(back); return; }
      return sb.rpc('am_i_admin').then(function (a) {
        if (a.error) return signInScreen('Couldn’t check the admin list: ' + a.error.message);
        if (a.data !== true) { state.admin = false; return notAdmin(s.user.email); }
        state.admin = true;
        gate.hidden = true; menu.hidden = false; view.hidden = false;
        route();
      });
    }).catch(function (e) { signInScreen(e && e.message); });
  }
  sb.auth.onAuthStateChange(function (ev) { if (ev === 'SIGNED_OUT' && state.admin) { state.admin = false; signInScreen(); } });

  // ---------- routing ----------
  // #overview (default) comes from overview.js. #feed, #lists and #doc/<slug> come from feed.js. #projects, #new, #edit/<slug>, #open/<slug> are here.
  var routes = Object.create(null);
  function route() {
    if (!state.admin) return;
    closeFrame();
    var h = (location.hash || '').slice(1).split('/'), tab = h[0] || 'overview';
    var on = { overview: 'overview', notes: 'notes', library: 'library', prompts: 'library', history: 'library', feed: 'library', lists: 'library', doc: 'library', communications: 'communications', new: 'new' }[tab] || 'projects';
    menu.querySelectorAll('a[data-tab]').forEach(function (a) { a.classList.toggle('on', a.dataset.tab === on); });
    if (tab === 'new') return editor(null);
    if (tab === 'edit' && h[1]) return editor(decodeURIComponent(h[1]));
    if (tab === 'open' && h[1]) return openBuild(decodeURIComponent(h[1]));
    if (tab === 'doc' && h[1] && routes.doc) return routes.doc(decodeURIComponent(h[1]));
    if (routes[tab]) return routes[tab]();
    return list();
  }
  addEventListener('hashchange', route);
  menu.addEventListener('click', function (event) {
    var group = event.target.closest('.tnav-more');
    if (group && event.target.closest('a')) group.open = false;
  });

  // ---------- list ----------
  function load() {
    return sb.from('jt_projects').select('*').order('sort').order('updated_at', { ascending: false }).then(function (r) {
      if (r.error) throw r.error;
      state.rows = r.data || [];
      return state.rows;
    });
  }
  function list() {
    view.innerHTML = '<div class="head"><div><p class="eyebrow">Only you can see this</p><h1>What’s in the works</h1>' +
      '<p>Everything being built right now, where it lives, and what it’s waiting on. Make the call on each one.</p></div>' +
      '<div><a class="btn small" href="#new">Add project</a><div class="counts" id="chips"></div></div></div><div id="groups"><p class="muted">Loading…</p></div>';
    load().then(draw).catch(function (e) { $('#groups').innerHTML = '<p class="err">Couldn’t load the list: ' + esc(e.message) + '</p>'; });
  }
  function draw() {
    var rows = state.rows, by = {};
    STATUS.forEach(function (s) { by[s[0]] = []; });
    rows.forEach(function (r) { (by[r.status] || (by[r.status] = [])).push(r); });
    var chips = '<button type="button" class="chip' + (state.filter === 'all' ? ' on' : '') + '" data-f="all">All<b>' + rows.length + '</b></button>' +
      STATUS.filter(function (s) { return by[s[0]].length; }).map(function (s) {
        return '<button type="button" class="chip' + (state.filter === s[0] ? ' on' : '') + '" data-f="' + s[0] + '">' + esc(s[1]) + '<b>' + by[s[0]].length + '</b></button>';
      }).join('');
    $('#chips').innerHTML = chips;
    $('#chips').querySelectorAll('.chip').forEach(function (b) { b.addEventListener('click', function () { state.filter = b.dataset.f; draw(); }); });

    if (!rows.length) { $('#groups').innerHTML = '<p class="empty">Nothing in the works yet. Add the first project.</p>'; return; }
    var html = STATUS.filter(function (s) { return (state.filter === 'all' || state.filter === s[0]) && by[s[0]].length; }).map(function (s) {
      return '<section class="group"><h2>' + esc(s[1]) + ' · ' + by[s[0]].length + '</h2><div class="cards">' + by[s[0]].map(card).join('') + '</div></section>';
    }).join('');
    $('#groups').innerHTML = html;
    $('#groups').querySelectorAll('[data-decide]').forEach(function (b) { b.addEventListener('click', decide); });
    $('#groups').querySelectorAll('img[data-thumb]').forEach(loadThumb);
  }
  function card(r) {
    var open = '';
    if (r.file_path) open += '<a class="btn small primary" href="#open/' + encodeURIComponent(r.slug) + '">Open build</a>';
    var link = safeLink(r.link);
    if (link) open += '<a class="btn small' + (r.file_path ? '' : ' primary') + '" href="' + esc(link) + '" target="_blank" rel="noopener noreferrer">' + esc(r.link_label || 'Open') + '</a>';
    open += '<a class="btn small" href="#edit/' + encodeURIComponent(r.slug) + '">Edit</a>';
    var meta = [r.machine ? 'On ' + r.machine : '', 'Updated ' + when(r.updated_at)].filter(Boolean).join(' · ');
    var dec = DECISIONS.map(function (d) {
      return '<button type="button" data-decide="' + d[0] + '" data-slug="' + esc(r.slug) + '"' + (r.decision === d[0] ? ' class="on"' : '') + '>' + esc(d[1]) + '</button>';
    }).join('');
    var call = r.decision ? '<span class="call">Your call: ' + esc(DECISION_NAME[r.decision]) + (r.decided_at ? ' · ' + esc(when(r.decided_at)) : '') + '</span>' : '';
    return '<article class="card st-' + esc(r.status) + '">' +
      '<div class="row1"><span class="area">' + esc(r.area) + '</span><span class="pill ' + esc(r.status) + '">' + esc(STATUS_NAME[r.status] || r.status) + '</span></div>' +
      (r.thumb_path ? '<div class="thumb"><img alt="" data-thumb="' + esc(r.thumb_path) + '"></div>' : '') +
      '<h3>' + esc(r.title) + '</h3>' +
      (r.summary ? '<p>' + esc(r.summary) + '</p>' : '') +
      (r.next_step ? '<p class="next"><b>Next</b>' + esc(r.next_step) + '</p>' : '') +
      '<p class="meta">' + esc(meta) + '</p>' +
      '<div class="actions">' + open + '</div>' +
      '<div class="decide" role="group" aria-label="Your call on ' + esc(r.title) + '">' + dec + call + '</div>' +
      '</article>';
  }
  function decide(ev) {
    var b = ev.currentTarget, slug = b.dataset.slug, d = b.dataset.decide;
    var row = state.rows.filter(function (r) { return r.slug === slug; })[0];
    if (!row) return;
    var next = row.decision === d ? null : d;
    b.disabled = true;
    saveDecision(row, next).then(function (updated) {
      state.rows = state.rows.map(function (x) { return x.slug === slug ? updated : x; });
      if (b.isConnected) draw();
    }).catch(function (error) {
      if (b.isConnected) { b.disabled = false; alertLine(b, error.message); }
    });
  }
  function saveDecision(row, next) {
    if (!state.admin) return Promise.reject(new Error('Sign in to record a decision.'));
    var query = sb.from('jt_projects').update({ decision: next }).eq('slug', row.slug).eq('status', row.status);
    query = row.decision == null ? query.is('decision', null) : query.eq('decision', row.decision);
    return query.select().maybeSingle().then(function (result) {
      if (result.error) throw result.error;
      if (!result.data) throw new Error('This project changed. Refresh and try again.');
      return result.data;
    });
  }
  function alertLine(el, msg) {
    var p = document.createElement('span'); p.className = 'call'; p.style.color = 'var(--err)'; p.textContent = msg;
    el.parentNode.appendChild(p);
  }
  var thumbCache = {};
  function loadThumb(img) {
    var path = img.dataset.thumb;
    if (thumbCache[path]) { img.src = thumbCache[path]; return; }
    sb.storage.from(BUCKET).download(path).then(function (r) {
      if (r.error || !r.data) return;
      thumbCache[path] = URL.createObjectURL(r.data); img.src = thumbCache[path];
    });
  }

  // ---------- private builds (single-file HTML in the jt-private bucket) ----------
  var frameEl = null, frameUrl = null;
  function closeFrame() {
    if (frameEl) { frameEl.remove(); frameEl = null; }
    if (frameUrl) { URL.revokeObjectURL(frameUrl); frameUrl = null; }
    document.body.style.overflow = '';
  }
  function openBuild(slug) {
    var go = state.rows.length ? Promise.resolve(state.rows) : load();
    go.then(function (rows) {
      var r = rows.filter(function (x) { return x.slug === slug; })[0];
      if (!r || !r.file_path) { list(); return; }
      if (!view.innerHTML) list();
      return sb.storage.from(BUCKET).download(r.file_path).then(function (d) {
        if (d.error || !d.data) throw d.error || new Error('No file.');
        var isHtml = /\.html?$/i.test(r.file_path);
        var blob = isHtml ? new Blob([d.data], { type: 'text/html' }) : d.data;
        frameUrl = URL.createObjectURL(blob);
        frameEl = document.createElement('div'); frameEl.className = 'frame';
        frameEl.innerHTML = '<div class="fbar"><span>' + esc(r.title) + ' <span class="muted">· private build</span></span><a href="#projects" class="btn small">Close</a></div>' +
          // Sandboxed without same-origin: the build can run its own scripts but can't read this page or the sign-in.
          '<iframe sandbox="allow-scripts allow-pointer-lock allow-popups allow-forms" referrerpolicy="no-referrer"></iframe>';
        frameEl.querySelector('iframe').src = frameUrl;
        document.body.appendChild(frameEl); document.body.style.overflow = 'hidden';
      });
    }).catch(function (e) { view.insertAdjacentHTML('afterbegin', '<p class="err">Couldn’t open that build: ' + esc(e && e.message) + '</p>'); });
  }

  // ---------- add / edit ----------
  function editor(slug) {
    var go = slug ? (state.rows.length ? Promise.resolve(state.rows) : load()) : Promise.resolve([]);
    view.innerHTML = '<p class="muted">Loading…</p>';
    go.then(function (rows) {
      var r = slug ? rows.filter(function (x) { return x.slug === slug; })[0] : null;
      if (slug && !r) { view.innerHTML = '<p class="err">No such project.</p><p><a href="#projects" class="muted">← Back</a></p>'; return; }
      r = r || { status: 'building', area: '', sort: 100 };
      function opt(list, cur) { return list.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === cur ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join(''); }
      view.innerHTML = '<div class="head"><div><p class="eyebrow"><a href="#">← All projects</a></p><h1>' + (slug ? 'Edit ' + esc(r.title) : 'Add a project') + '</h1></div></div>' +
        '<form class="edit" id="f">' +
        '<label>Title<input name="title" required maxlength="120" value="' + esc(r.title) + '"></label>' +
        '<div class="two"><label>Area<input name="area" maxlength="40" value="' + esc(r.area) + '" placeholder="Live Miniatures, Soulflake, Music…"></label>' +
        '<label>Status<select name="status">' + opt(STATUS, r.status) + '</select></label></div>' +
        '<label>What it is<textarea name="summary" maxlength="600">' + esc(r.summary) + '</textarea></label>' +
        '<label>Next step<textarea name="next_step" maxlength="400">' + esc(r.next_step) + '</textarea></label>' +
        '<div class="two"><label>Link (https:// or /path)<input name="link" maxlength="500" value="' + esc(r.link) + '"></label>' +
        '<label>Link label<input name="link_label" maxlength="60" value="' + esc(r.link_label) + '" placeholder="Open"></label></div>' +
        '<div class="two"><label>Machine<input name="machine" maxlength="40" value="' + esc(r.machine) + '" placeholder="Desktop, Laptop, MacBook, Cloud"></label>' +
        '<label>Order (lower shows first)<input name="sort" type="number" value="' + esc(r.sort) + '"></label></div>' +
        '<label>Private build file (single HTML file, kept private)<input name="file" type="file" accept=".html,text/html"></label>' +
        (r.file_path ? '<p class="muted" style="font-size:13px">Current file: ' + esc(r.file_path) + '</p>' : '') +
        '<div class="actions"><button class="btn primary" type="submit">Save</button><a class="btn" href="#projects">Cancel</a>' +
        (slug ? '<button class="btn" type="button" id="del" style="margin-left:auto">Remove</button>' : '') + '</div>' +
        '<p class="err" id="ferr" hidden></p></form>';
      $('#f').addEventListener('submit', function (ev) { ev.preventDefault(); save(slug, r); });
      if (slug) $('#del').addEventListener('click', function () {
        if (!confirm('Remove “' + r.title + '” from the list?')) return;
        sb.from('jt_projects').delete().eq('slug', slug).then(function (x) {
          if (x.error) return showErr(x.error.message);
          state.rows = []; location.hash = 'projects';
        });
      });
    }).catch(function (e) { view.innerHTML = '<p class="err">' + esc(e.message) + '</p>'; });
  }
  function showErr(m) { var e = $('#ferr'); e.hidden = false; e.textContent = m; }
  function slugify(t) {
    return String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 50) || ('p-' + Date.now().toString(36));
  }
  function save(slug, old) {
    var f = $('#f'), v = function (n) { var x = f.elements[n].value.trim(); return x === '' ? null : x; };
    var rec = {
      title: v('title'), area: v('area') || 'Other', status: v('status'), summary: v('summary'), next_step: v('next_step'),
      link: v('link'), link_label: v('link_label'), machine: v('machine'), sort: parseInt(v('sort') || '100', 10) || 100
    };
    if (rec.link && !safeLink(rec.link)) return showErr('The link has to start with https:// or /.');
    var id = slug || slugify(rec.title);
    var file = f.elements.file.files[0];
    var up = Promise.resolve(null);
    if (file) {
      var path = id + '/' + file.name.replace(/[^A-Za-z0-9._-]/g, '_');
      up = sb.storage.from(BUCKET).upload(path, file, { upsert: true, contentType: 'text/html' }).then(function (u) {
        if (u.error) throw u.error; return path;
      });
    }
    f.querySelector('button[type=submit]').disabled = true;
    up.then(function (path) {
      if (path) rec.file_path = path;
      var q = slug ? sb.from('jt_projects').update(rec).eq('slug', slug) : sb.from('jt_projects').insert(Object.assign({ slug: id }, rec));
      return q.then(function (x) { if (x.error) throw x.error; });
    }).then(function () { state.rows = []; location.hash = 'projects'; })
      .catch(function (e) { f.querySelector('button[type=submit]').disabled = false; showErr(e.message); });
  }

  window.JT = { sb: sb, esc: esc, safeLink: safeLink, when: when, $: $, view: view, routes: routes };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
