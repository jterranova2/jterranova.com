/* Owner overview and records routes. The triage router checks admin access before rendering. */
(function () {
  'use strict';
  var JT = window.JT, sb = JT.sb, esc = JT.esc;

  function row(href, title, detail) {
    return '<a class="record-row" href="' + esc(href) + '"><span><strong>' + esc(title) + '</strong>' +
      (detail ? '<span>' + esc(detail) + '</span>' : '') + '</span><span aria-hidden="true">›</span></a>';
  }

  JT.routes.overview = function () {
    JT.view.innerHTML = '<div class="overview overview-compact"><div class="head"><h1>Command center</h1></div>' +
      '<section class="overview-panel" aria-labelledby="launch-heading"><h2 id="launch-heading">Launch priorities</h2>' +
      '<div class="records-list" data-priorities aria-live="polite"><p class="muted">Loading priorities.</p></div></section>' +
      '<div data-ready-prompts hidden></div></div>';
    var root = JT.view.firstElementChild;
    var priorities = root.querySelector('[data-priorities]');
    var prompts = root.querySelector('[data-ready-prompts]');
    sb.from('jt_docs').select('slug,title,kind,summary').eq('section', 'Launch priorities')
      .in('kind', ['plan', 'decision']).order('sort').then(function (result) {
        if (!root.isConnected) return;
        if (result.error) {
          priorities.textContent = 'Could not load launch priorities.';
          return;
        }
        priorities.innerHTML = (result.data || []).map(function (item) {
          return '<article class="launch-item"><p class="launch-label">' +
            (item.kind === 'decision' ? 'Decision needed' : 'Verification') + '</p>' +
            row('#doc/' + encodeURIComponent(item.slug), item.title, item.summary) + '</article>';
        }).join('') || '<p class="muted">No open launch priorities.</p>';
      });
    sb.from('jt_docs').select('slug', { count: 'exact', head: true }).eq('section', 'Service dispatch')
      .in('kind', ['plan', 'doc']).then(function (result) {
        if (!root.isConnected || result.error || !result.count) return;
        var count = result.count;
        prompts.innerHTML = row('#prompts', 'Service prompts', count + (count === 1 ? ' pending prompt' : ' pending prompts'));
        prompts.hidden = false;
      });
  };

  JT.routes.library = function () {
    JT.view.innerHTML = '<div class="overview overview-compact"><div class="head"><h1>Library</h1></div>' +
      '<div class="overview-panel records-list">' +
      row('/diary/', 'Diary') + row('#lists', 'Lists and documents') + row('#prompts', 'Service prompts') +
      row('#feed', 'Signals and traffic') + row('#history', 'Reminder history') + '</div>' +
      '<section class="overview-panel records-list"><h2>Reference</h2>' +
      row('#doc/executive-launch-board', 'Executive handoff') + row('#doc/soulflake-quota-status', 'Soulflake quota check') +
      '</section></div>';
  };

  JT.routes.prompts = function () {
    JT.view.innerHTML = '<div class="overview overview-compact"><div class="head"><h1>Service prompts</h1></div>' +
      JT.promptQueue.markup() + '</div>';
    var panel = JT.view.querySelector('#prompt-queue');
    JT.promptQueue.bind(panel);
    panel.open = true;
  };

  JT.routes.history = function () {
    JT.view.innerHTML = '<div class="overview overview-compact"><div class="head"><h1>Reminder history</h1></div>' +
      '<div class="overview-panel records-list" data-history aria-live="polite">Loading reminders.</div></div>';
    var content = JT.view.querySelector('[data-history]');
    sb.from('jt_signals').select('title,detail,resolved_at').not('resolved_at', 'is', null)
      .order('resolved_at', { ascending: false }).then(function (result) {
        if (!content.isConnected) return;
        if (result.error) {
          content.textContent = 'Could not load reminder history.';
          return;
        }
        content.innerHTML = (result.data || []).map(function (item) {
          return '<details class="overview-card"><summary>' + esc(item.title) +
            '</summary><div class="overview-detail"><p>' + esc(item.detail) + '</p><p>Archived ' +
            esc(JT.when(item.resolved_at)) + '</p></div></details>';
        }).join('') || '<p class="muted">No archived reminders.</p>';
      });
  };
})();
