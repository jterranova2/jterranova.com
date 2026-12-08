/* Owner-only overview. The existing triage router checks admin access before invoking this route. */
(function () {
  'use strict';

  var JT = window.JT, sb = JT.sb, esc = JT.esc;
  var buckets = [
    ['next', 'Next up'], ['motion', 'In motion'], ['decision', 'Decision needed'], ['shipped', 'Shipped']
  ];
  var modes = {
    Balanced: { order: ['decision', 'next', 'motion'], hint: 'Review decisions, then the next open actions.' },
    Build: { order: ['motion', 'next', 'decision'], hint: 'Continue work already in motion.' },
    Grow: { order: ['next', 'decision', 'motion'], hint: 'Bring Career, outreach, and portfolio work forward.' },
    Launch: { order: ['decision', 'next', 'motion'], hint: 'Resolve decisions and release checks first.' }
  };

  function projectItem(project) {
    var column = { building: 'motion', review: project.decision ? 'next' : 'decision', live: 'shipped' }[project.status];
    if (!column || (project.status === 'review' && /^(park|drop)$/.test(project.decision))) return null;
    return {
      column: column, title: project.title, area: project.area, detail: project.summary,
      next: project.next_step, note: project.decision_note, link: '#edit/' + encodeURIComponent(project.slug),
      label: 'Open project'
    };
  }

  function signalItem(signal) {
    if (signal.level === 'good') return null;
    var link = JT.safeLink(signal.link);
    return {
      column: signal.level === 'ready' ? 'decision' : 'next',
      title: signal.title, area: signal.site || 'Signal', detail: signal.detail,
      due: signal.due_on, urgent: signal.level === 'alert' || signal.level === 'warn',
      link: link && !link.startsWith('//') ? link : '#feed', label: 'Open signal'
    };
  }

  function prioritize(items, mode) {
    var order = modes[mode].order;
    function growth(item) { return /career|outreach|portfolio|audience|growth|linkedin/i.test(item.area + ' ' + item.title); }
    function release(item) { return /launch|release|publish|ship|sign.off/i.test(item.area + ' ' + item.title); }
    return items.slice().sort(function (a, b) {
      return Number(!!b.urgent) - Number(!!a.urgent) ||
        (mode === 'Grow' ? Number(growth(b)) - Number(growth(a)) : 0) ||
        (mode === 'Launch' ? Number(release(b)) - Number(release(a)) : 0) ||
        order.indexOf(a.column) - order.indexOf(b.column);
    });
  }

  function card(item) {
    return '<details class="overview-card"><summary><span>' + esc(item.title) + '</span>' +
      '<span class="overview-meta">' + esc(item.area || 'Project') + '</span></summary><div class="overview-detail">' +
      (item.detail ? '<p>' + esc(item.detail) + '</p>' : '') +
      (item.next ? '<p><strong>Next step</strong> ' + esc(item.next) + '</p>' : '') +
      (item.note ? '<p>' + esc(item.note) + '</p>' : '') +
      (item.due ? '<p>Due ' + esc(item.due) + '</p>' : '') +
      '<a href="' + esc(item.link) + '">' + esc(item.label) + '</a></div></details>';
  }

  function team() {
    return '<section class="overview-panel" aria-labelledby="overview-team"><h2 id="overview-team">Ownership</h2>' +
      '<div class="overview-team">' +
      '<details open><summary>Owner</summary><p>Justin approves releases and outbound actions.</p></details>' +
      '<details><summary>Acting CEO</summary><p>GPT or Gemini coordinates, one at a time. <a href="#doc/executive-launch-board">Executive handoff</a></p></details>' +
      '<details><summary>Career</summary><p>Reports to the private executive hub. Owns private positioning and outreach. <a href="#communications">Communications</a></p></details>' +
      '<details><summary>Portfolio</summary><p>The separate public portfolio team owns its site. Career informs it as needed.</p></details>' +
      '<details><summary>Gallery and maps</summary><p>Gallery owns navigation and cross-map QA. Map owners handle their own changes. <a href="#projects">Projects</a></p></details>' +
      '</div></section>';
  }

  function read(query) {
    return Promise.resolve(query).catch(function () { return { error: true }; });
  }

  JT.routes.overview = function () {
    JT.view.innerHTML = '<div class="overview"><div class="head overview-head"><div><h1>Command center</h1>' +
      '<p id="overview-mode-hint"></p></div><label for="overview-mode">Focus mode <select id="overview-mode" aria-describedby="overview-mode-hint">' +
      Object.keys(modes).map(function (mode) { return '<option>' + mode + '</option>'; }).join('') +
      '</select></label></div><div class="overview-top">' + team() +
      '<section class="overview-panel" aria-labelledby="overview-moves"><h2 id="overview-moves">Recommended moves</h2>' +
      '<div id="overview-recommendations" aria-live="polite"><p class="muted">Loading records.</p></div></section></div>' +
      '<section id="overview-board" class="overview-board" aria-label="Task board" aria-busy="true"></section>' +
      '<div class="overview-foot"><a href="#feed">Signal feed and available metrics</a><a href="#projects">All project records</a></div></div>';
    var root = JT.view.firstElementChild;
    var select = root.querySelector('#overview-mode');
    var hint = root.querySelector('#overview-mode-hint');
    var suggestions = root.querySelector('#overview-recommendations');
    var board = root.querySelector('#overview-board');
    var items = [], problems = [], loaded = false;
    try {
      var saved = localStorage.getItem('jt-overview-mode');
      if (Object.prototype.hasOwnProperty.call(modes, saved)) select.value = saved;
    } catch (e) {}

    function paint() {
      var mode = select.value;
      hint.textContent = modes[mode].hint;
      if (!loaded) return;
      var active = items.filter(function (item) { return item.column !== 'shipped'; });
      var recommended = prioritize(active, mode).slice(0, 3);
      var warnings = problems.length ? '<p class="err">Unavailable: ' + esc(problems.join(' and ')) + '.</p>' : '';
      suggestions.innerHTML = warnings + (recommended.length ? recommended.map(card).join('') :
        '<p class="muted">' + (problems.length ? 'No recommendations from the available records.' : 'No open recommendations.') + '</p>');
      board.innerHTML = buckets.map(function (bucket) {
        var group = prioritize(items.filter(function (item) { return item.column === bucket[0]; }), mode);
        return '<section class="overview-column"><h2>' + bucket[1] + ' <span>' + group.length + '</span></h2>' +
          (group.length ? group.map(card).join('') : '<p class="muted">' +
          (problems.length ? 'No items from the available records.' : 'No items.') + '</p>') + '</section>';
      }).join('');
    }

    select.addEventListener('change', function () {
      try { localStorage.setItem('jt-overview-mode', select.value); } catch (e) {}
      paint();
    });
    paint();
    Promise.all([
      read(sb.from('jt_projects').select('slug,title,area,status,summary,next_step,decision,decision_note').order('sort').order('updated_at', { ascending: false })),
      read(sb.from('jt_signals').select('title,site,level,detail,due_on,link').is('resolved_at', null).order('due_on', { nullsFirst: false }).order('created_at', { ascending: false }))
    ]).then(function (results) {
      if (!root.isConnected) return;
      var projects = results[0], signals = results[1];
      if (projects.error) problems.push('projects');
      if (signals.error) problems.push('signals');
      items = (projects.data || []).map(projectItem).concat((signals.data || []).map(signalItem)).filter(Boolean);
      loaded = true;
      board.setAttribute('aria-busy', 'false');
      paint();
    });
  };
})();
