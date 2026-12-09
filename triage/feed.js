/* jterranova.com command center: Signal feed, Lists and Import (jterranova.com/triage/).
   Loaded after triage.js, which signs in and hands over the client through window.JT. Everything here is fetched
   after sign-in from admin-only tables (jt_docs, jt_signals, jt_projects) and admin-only functions (lm_control,
   jt_pulse); nothing private is in this file. Database setup: jt_intel.sql in this folder. */
(function () {
  'use strict';
  var JT = window.JT, sb = JT.sb, esc = JT.esc, safeLink = JT.safeLink, $ = JT.$;
  var LEVELS = ['alert', 'warn', 'ready', 'good', 'info'];
  var SECTIONS = ['Money', 'Career', 'People and outreach', 'Business', 'Live Miniatures', 'Ideas', 'Creative'];
  var KIND = { plan: 'Plan', list: 'List', idea: 'Idea', decision: 'Your call', doc: 'Doc' };
  // Sites the feed pings when you open it. A failed request means the site didn't answer from your browser.
  var SITES = [['justinterranova.com', 'https://www.justinterranova.com/'], ['liveminiatures.com', 'https://liveminiatures.com/']];

  function ago(t) {
    var m = Math.round((Date.now() - new Date(t)) / 60000);
    if (m < 60) return m <= 1 ? 'just now' : m + ' min ago';
    var h = Math.round(m / 60); if (h < 36) return h + ' h ago';
    return Math.round(h / 24) + ' days ago';
  }
  function day(d) { return new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); }
  function linkBtn(href, label, cls) {
    href = safeLink(href); if (!href) return '';
    var ext = /^https:/i.test(href);
    return '<a class="btn small' + (cls ? ' ' + cls : '') + '" href="' + esc(href) + '"' + (ext ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + esc(label || 'Open') + '</a>';
  }
  function settle(p) { return p.then(function (r) { return r; }, function (e) { return { error: e }; }); }
  function ping(url) {
    var t0 = performance.now(), ctl = new AbortController(), to = setTimeout(function () { ctl.abort(); }, 10000);
    return fetch(url + '?ping=' + Date.now(), { mode: 'no-cors', cache: 'no-store', signal: ctl.signal })
      .then(function () { return { ok: true, ms: performance.now() - t0 }; }, function () { return { ok: false, ms: performance.now() - t0 }; })
      .finally(function () { clearTimeout(to); });
  }

  // ---------- feed ----------
  function feed() {
    JT.view.innerHTML = '<div class="head"><div><p class="eyebrow">Only you can see this</p><h1>Signal feed</h1>' +
      '<p>Only what changed or needs you, loudest first. Numbers on the side.</p></div></div>' +
      '<div class="cc"><div id="feed"><p class="muted">Reading your signals…</p></div><aside class="rail" id="rail"></aside></div>';
    Promise.all([
      settle(sb.from('jt_signals').select('*').is('resolved_at', null).order('created_at', { ascending: false })),
      settle(sb.from('jt_docs').select('slug,title,section,kind,summary,link,link_label,pinned,sort,created_at,updated_at').order('sort')),
      settle(sb.rpc('lm_control', { p_days: 7 })),
      settle(sb.rpc('jt_pulse')),
      Promise.all(SITES.map(function (s) { return ping(s[1]); }))
    ]).then(function (r) { drawFeed(r[0], r[1], r[2], r[3], r[4]); });
  }
  function drawFeed(sig, docs, lm, pulse, pings) {
    var items = [], now = new Date().toISOString();
    (sig.data || []).forEach(function (s) {
      items.push({ level: s.level, title: s.title, detail: [s.detail, s.due_on ? 'Due ' + day(s.due_on) : ''].filter(Boolean).join(' · '),
        link: s.link, label: s.link_label, at: s.created_at, id: s.id });
    });
    pings.forEach(function (p, i) {
      if (!p.ok) items.push({ level: 'alert', title: SITES[i][0] + ' didn’t answer', detail: 'Checked from your browser just now. Open it to see if it’s down for you too.', link: SITES[i][1], label: 'Open site', at: now });
      else if (p.ms > 4000) items.push({ level: 'warn', title: SITES[i][0] + ' is slow', detail: 'Took ' + (p.ms / 1000).toFixed(1) + ' s to answer just now.', link: SITES[i][1], label: 'Open site', at: now });
    });
    var L = lm.data || null, numbers = [];
    if (L) {
      var d = L.daily || [], last = d.length ? d[d.length - 1] : null, prev = d.slice(0, -1);
      var avg = prev.length ? prev.reduce(function (a, x) { return a + (x.visitors || 0); }, 0) / prev.length : 0;
      var li = (L.refs || []).filter(function (x) { return /linkedin|lnkd/i.test(x.ref || ''); }).reduce(function (a, x) { return a + x.visitors; }, 0);
      if (last && last.visitors >= 15 && last.visitors >= 3 * Math.max(avg, 1)) {
        var top = (L.refs || [])[0];
        items.push({ level: 'good', title: 'Live Miniatures is spiking', detail: last.visitors + ' visitors on ' + day(last.d) + ', ' + Math.round(last.visitors / Math.max(avg, 1)) + 'x a usual day' + (top ? '. Most from ' + top.ref : '') + '.', link: 'https://liveminiatures.com/admin/', label: 'See traffic', at: now });
      }
      numbers.push(['Live Miniatures visitors', (L.totals && L.totals.visitors) || 0]);
      numbers.push(['On it right now', L.live || 0]);
      numbers.push(['From LinkedIn', li]);
    } else numbers.push(['Traffic', '—']);
    if (pulse.data) {
      numbers.push(['New accounts', pulse.data.accounts_7d]);
      if (pulse.data.accounts_1d > 0) items.push({ level: 'info', title: pulse.data.accounts_1d + ' new account' + (pulse.data.accounts_1d > 1 ? 's' : '') + ' today', detail: 'Soulflake project, ' + pulse.data.accounts_7d + ' this week.', at: now });
    }
    numbers.push(['Sites answering', pings.filter(function (p) { return p.ok; }).length + '/' + pings.length]);
    var D = docs.data || [], fresh = D.filter(function (x) { return Date.now() - new Date(x.updated_at) < 2 * 864e5 && !x.pinned && x.section !== 'Launch priorities' && x.section !== 'Service dispatch'; });
    if (fresh.length > 3) items.push({ level: 'info', title: fresh.length + ' lists and plans added', detail: fresh.slice(0, 4).map(function (x) { return x.title.split(':')[0]; }).join(', ') + ' and more.', link: '#lists', label: 'Open Lists', at: fresh[0].updated_at });
    else fresh.forEach(function (x) { items.push({ level: 'info', title: 'New: ' + x.title, detail: x.summary, link: '#doc/' + x.slug, label: 'Read', at: x.updated_at }); });
    items.sort(function (a, b) { return LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level) || String(b.at).localeCompare(String(a.at)); });

    var pinned = D.filter(function (x) { return x.pinned; });
    var html = pinned.map(function (x) {
      return '<a class="pin" href="#doc/' + esc(x.slug) + '"><span class="eyebrow">Pinned · ' + esc(x.section) + '</span><b>' + esc(x.title) + '</b><span>' + esc(x.summary || '') + '</span></a>';
    }).join('');
    html += items.length ? items.map(sigCard).join('') : '<p class="empty">Nothing needs you. All quiet.</p>';
    var errs = [sig, docs].filter(function (r) { return r.error; });
    if (errs.length) html += '<p class="err">Some signals didn’t load: ' + esc(errs[0].error.message) + '</p>';
    $('#feed').innerHTML = html;
    $('#feed').querySelectorAll('[data-done]').forEach(function (b) { b.addEventListener('click', resolve); });

    var lists = D.filter(function (x) { return !x.pinned; }).slice().sort(function (a, b) {
      return SECTIONS.indexOf(a.section) - SECTIONS.indexOf(b.section) || a.sort - b.sort;
    }).slice(0, 7);
    $('#rail').innerHTML = '<section class="box"><h2>Numbers, 7 days</h2>' + numbers.map(function (n) {
      return '<div class="num"><span>' + esc(n[0]) + '</span><b>' + esc(n[1]) + '</b></div>';
    }).join('') + '</section><section class="box"><h2>Lists</h2>' + lists.map(function (x) {
      return '<a class="ln" href="#doc/' + esc(x.slug) + '">' + esc(x.title) + '</a>';
    }).join('') + '<a class="ln all" href="#lists">All ' + D.length + ' lists and plans</a></section>';
  }
  function sigCard(s) {
    return '<article class="sig ' + esc(s.level) + '"><div><h3>' + esc(s.title) + '</h3>' + (s.detail ? '<p>' + esc(s.detail) + '</p>' : '') +
      '<p class="meta">' + esc(ago(s.at)) + '</p></div><div class="actions">' + (s.link ? linkBtn(s.link, s.label) : '') +
      (s.id ? '<button type="button" class="btn small" data-done="' + esc(s.id) + '">Done</button>' : '') + '</div></article>';
  }
  function resolve(ev) {
    var b = ev.currentTarget; b.disabled = true;
    sb.from('jt_signals').update({ resolved_at: new Date().toISOString() }).eq('id', b.dataset.done).then(function (r) {
      if (r.error) { b.disabled = false; b.textContent = 'Not saved'; return; }
      b.closest('.sig').remove();
    });
  }

  // ---------- lists ----------
  function lists() {
    JT.view.innerHTML = '<div class="head"><div><p class="eyebrow">Only you can see this</p><h1>Lists and plans</h1>' +
      '<p>Every list, plan and idea worth keeping, in one place instead of buried in tasks.</p></div></div><div id="groups"><p class="muted">Loading…</p></div>' +
      '<section class="imp"><label>Load a bundle from a session (JSON)<input type="file" id="imp" accept=".json,application/json"></label><p id="impmsg" class="muted"></p></section>';
    $('#imp').addEventListener('change', importBundle);
    sb.from('jt_docs').select('slug,title,section,kind,summary,link,link_label,pinned,sort,updated_at,source').order('sort').then(function (r) {
      if (r.error) { $('#groups').innerHTML = '<p class="err">Couldn’t load: ' + esc(r.error.message) + '</p>'; return; }
      var by = {}; (r.data || []).forEach(function (x) { (by[x.section] || (by[x.section] = [])).push(x); });
      var secs = Object.keys(by).sort(function (a, b) { return (SECTIONS.indexOf(a) + 1 || 99) - (SECTIONS.indexOf(b) + 1 || 99); });
      $('#groups').innerHTML = secs.length ? secs.map(function (s) {
        return '<section class="group"><h2>' + esc(s) + ' · ' + by[s].length + '</h2><div class="cards">' + by[s].map(docCard).join('') + '</div></section>';
      }).join('') : '<p class="empty">No lists yet.</p>';
    });
  }
  function docCard(x) {
    return '<article class="card"><div class="row1"><span class="area">' + esc(KIND[x.kind] || x.kind) + (x.pinned ? ' · Pinned' : '') + '</span><span class="meta">' + esc(ago(x.updated_at)) + '</span></div>' +
      '<h3>' + esc(x.title) + '</h3>' + (x.summary ? '<p>' + esc(x.summary) + '</p>' : '') +
      '<div class="actions"><a class="btn small primary" href="#doc/' + esc(x.slug) + '">Read</a>' + linkBtn(x.link, x.link_label) + '</div></article>';
  }
  function importBundle(ev) {
    var f = ev.target.files[0], msg = $('#impmsg'); if (!f) return;
    msg.textContent = 'Loading ' + f.name + '…';
    f.text().then(function (t) {
      var b = JSON.parse(t);
      if (!b || b.jt_import !== 1) throw new Error('That file isn’t a jterranova bundle.');
      var jobs = [];
      if ((b.docs || []).length) jobs.push(sb.from('jt_docs').upsert(b.docs, { onConflict: 'slug' }));
      if ((b.signals || []).length) jobs.push(sb.from('jt_signals').upsert(b.signals, { onConflict: 'slug' }));
      return Promise.all(jobs).then(function (rs) {
        var e = rs.filter(function (r) { return r.error; })[0];
        if (e) throw e.error;
        msg.textContent = 'Loaded ' + (b.docs || []).length + ' lists and ' + (b.signals || []).length + ' signals.';
        msg.className = 'ok'; ev.target.value = '';
        setTimeout(lists, 600);
      });
    }).catch(function (e) { msg.textContent = 'Not loaded: ' + e.message; msg.className = 'err'; });
  }

  // ---------- notes ----------
  function notes() {
    JT.view.innerHTML = '<div class="head"><div><h1>Notes</h1></div></div>' +
      '<div class="cards" id="notes-list" aria-live="polite"><p class="muted">Loading.</p></div>';
    var list = $('#notes-list');
    sb.from('jt_docs').select('slug,title,kind,summary,link,link_label,pinned,updated_at')
      .eq('section', 'Notes').order('sort').order('updated_at', { ascending: false }).then(function (r) {
        if (r.error) { list.innerHTML = '<p class="err">Couldn’t load notes: ' + esc(r.error.message) + '</p>'; return; }
        list.innerHTML = (r.data || []).map(docCard).join('') || '<p class="empty">No notes yet.</p>';
      });
  }

  // ---------- one doc ----------
  function doc(slug) {
    JT.view.innerHTML = '<p class="muted">Loading…</p>';
    var loading = JT.view.firstElementChild;
    sb.from('jt_docs').select('*').eq('slug', slug).maybeSingle().then(function (r) {
      if (!loading.isConnected) return;
      if (r.error || !r.data) { JT.view.innerHTML = '<p class="err">' + esc(r.error ? r.error.message : 'No such list.') + '</p><p><a href="#lists" class="muted">← Lists</a></p>'; return; }
      var x = r.data, isNote = x.section === 'Notes';
      var back = isNote ? '<a href="#notes">← Notes</a>' : '<a href="#lists">← Lists</a> · ' + esc(x.section);
      if (isNote) {
        $('[data-tab="library"]').classList.remove('on');
        $('[data-tab="notes"]').classList.add('on');
      }
      JT.view.innerHTML = '<div class="head"><div><p class="eyebrow">' + back + '</p><h1>' + esc(x.title) + '</h1>' +
        (x.summary ? '<p>' + esc(x.summary) + '</p>' : '') + '<p class="meta">' + esc([x.source, 'Updated ' + JT.when(x.updated_at)].filter(Boolean).join(' · ')) + '</p>' +
        '<div class="actions">' + linkBtn(x.link, x.link_label, 'primary') + '</div></div></div>' +
        (x.body ? '<article class="md">' + md(x.body) + '</article>' : '');
      window.scrollTo(0, 0);
    });
  }
  // Small markdown renderer. Escapes everything first, then adds headings, lists, tables, bold, code and https links.
  function inline(s) {
    return s.replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
      .replace(/\[([^\]]+)\]\(((?:https:\/\/|\/)[^)\s]+)\)/g, function (m, t, u) {
        return '<a href="' + u + '"' + (/^https/.test(u) ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + t + '</a>';
      });
  }
  function md(src) {
    var lines = esc(src).split('\n'), out = [], list = null, para = [], tbl = null, code = null;
    function flush() {
      if (para.length) { out.push('<p>' + inline(para.join(' ')) + '</p>'); para = []; }
      if (list) { out.push('</' + list + '>'); list = null; }
      if (tbl) { out.push('<div class="tw"><table>' + tbl.join('') + '</table></div>'); tbl = null; }
    }
    lines.forEach(function (l) {
      if (code !== null) { if (/^```/.test(l)) { out.push('<pre>' + code.join('\n') + '</pre>'); code = null; } else code.push(l); return; }
      if (/^```/.test(l)) { flush(); code = []; return; }
      var m;
      if (/^\s*$/.test(l)) { flush(); return; }
      if ((m = l.match(/^(#{1,4})\s+(.*)/))) { flush(); var n = Math.min(m[1].length + 1, 4); out.push('<h' + n + '>' + inline(m[2]) + '</h' + n + '>'); return; }
      if (/^\s*\|/.test(l)) {
        if (para.length || list) flush();
        if (/^\s*\|[\s:|-]+\|\s*$/.test(l)) return;
        var cells = l.trim().replace(/^\||\|$/g, '').split('|');
        tbl = tbl || [];
        var tag = tbl.length ? 'td' : 'th';
        tbl.push('<tr>' + cells.map(function (c) { return '<' + tag + '>' + inline(c.trim()) + '</' + tag + '>'; }).join('') + '</tr>');
        return;
      }
      if ((m = l.match(/^\s*([-*]|\d+\.)\s+(.*)/))) {
        var want = /\d/.test(m[1]) ? 'ol' : 'ul';
        if (para.length || tbl) flush();
        if (list !== want) { if (list) out.push('</' + list + '>'); out.push('<' + want + '>'); list = want; }
        out.push('<li>' + inline(m[2]) + '</li>'); return;
      }
      if (list && /^\s{2,}\S/.test(l)) { out[out.length - 1] = out[out.length - 1].replace(/<\/li>$/, '<br>' + inline(l.trim()) + '</li>'); return; }
      if (list || tbl) flush();
      para.push(l.trim());
    });
    if (code !== null) out.push('<pre>' + code.join('\n') + '</pre>');
    flush();
    return out.join('');
  }

  JT.routes.notes = notes; JT.routes.feed = feed; JT.routes.lists = lists; JT.routes.doc = doc;
})();
