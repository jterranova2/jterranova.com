/* Owner-only overview. The existing triage router checks admin access before invoking this route. */
(function () {
  'use strict';

  var JT = window.JT, sb = JT.sb, esc = JT.esc;
  var decisions = [['ship', 'Approve'], ['keep', 'Keep building'], ['park', 'Defer']];
  var buckets = [
    ['next', 'Next up'], ['motion', 'In motion'], ['decision', 'Decision needed'], ['shipped', 'Shipped']
  ];
  var modes = {
    Balanced: { order: ['decision', 'next', 'motion'], hint: 'Review decisions, then the next open actions.' },
    Build: { order: ['motion', 'next', 'decision'], hint: 'Continue work already in motion.' },
    Grow: { order: ['next', 'decision', 'motion'], hint: 'Bring Career, outreach, and portfolio work forward.' },
    Launch: { order: ['decision', 'next', 'motion'], hint: 'Resolve decisions and release checks first.' }
  };


  var providers = ['GPT', 'Gemini', 'Grok', 'Claude'];
  var availabilityKey = 'jt-ai-availability';

  function availability() {
    return '<section class="availability" aria-labelledby="availability-title"><div class="availability-head">' +
      '<h2 id="availability-title">AI availability</h2><span>Manual · this browser</span></div>' +
      '<div class="availability-grid">' + providers.map(function (name) {
        return '<div class="availability-status"><strong>' + name + '</strong><span data-availability="' + name + '">Unknown</span></div>';
      }).join('') + '</div><details class="availability-edit"><summary>Update status</summary>' +
      '<div class="availability-grid">' + providers.map(function (name) {
        return '<label>' + name + '<select data-provider="' + name + '"><option>Unknown</option><option>Available</option>' +
          '<option>Exhausted</option></select></label>';
      }).join('') + '</div><p class="muted">Record only a status you checked. Entries expire after 24 hours.</p>' +
      '<p id="availability-feedback" role="status"></p></details></section>';
  }

  function bindAvailability(root) {
    var records = {};
    var feedback = root.querySelector('#availability-feedback');
    try { records = JSON.parse(localStorage.getItem(availabilityKey)) || {}; } catch (e) {}
    providers.forEach(function (name) {
      var label = root.querySelector('[data-availability="' + name + '"]');
      var control = root.querySelector('[data-provider="' + name + '"]');

      function paint() {
        var entry = records[name];
        var age = entry ? Date.now() - Date.parse(entry.checkedAt) : Infinity;
        var valid = age >= 0 && age < 86400000 && /^(Available|Exhausted)$/.test(entry.status);
        control.value = valid ? entry.status : 'Unknown';
        label.textContent = control.value;
        var old = label.parentNode.querySelector('time');
        if (old) old.remove();
        if (valid) {
          var stamp = document.createElement('time');
          stamp.dateTime = entry.checkedAt;
          stamp.textContent = JT.when(entry.checkedAt);
          label.after(stamp);
        }
      }

      control.addEventListener('change', function () {
        var prior = records[name];
        if (control.value === 'Unknown') delete records[name];
        else records[name] = { status: control.value, checkedAt: new Date().toISOString() };
        try {
          localStorage.setItem(availabilityKey, JSON.stringify(records));
          feedback.textContent = name + ' status updated.';
        } catch (e) {
          if (prior) records[name] = prior;
          else delete records[name];
          feedback.textContent = 'This browser could not save the status.';
        }
        paint();
      });
      paint();
    });
  }

  function projectItem(project) {
    var column = { building: 'motion', review: project.decision ? 'next' : 'decision', live: 'shipped' }[project.status];
    if (!column || (project.status === 'review' && /^(park|drop)$/.test(project.decision))) return null;
    return {
      column: column, title: project.title, area: project.area, detail: project.summary,
      next: project.next_step, note: project.decision_note, link: '#edit/' + encodeURIComponent(project.slug),
      label: 'Open project', project: project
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

  function canRecommend(item) {
    var project = item.project;
    return project && project.next_step && !/^(park|drop)$/.test(project.decision) &&
      item.column !== 'shipped' && Date.parse(project.updated_at) >= Date.now() - 3 * 86400000;
  }

  function controls(item) {
    var project = item.project;
    if (!project || project.status !== 'review') return '';
    return '<div class="overview-decisions" role="group" aria-label="Record decision">' +
      decisions.map(function (decision) {
        return '<button type="button" class="btn small" data-project="' + esc(project.slug) + '" data-choice="' + decision[0] + '"' +
          ' aria-pressed="' + (project.decision === decision[0]) + '">' + decision[1] + '</button>';
      }).join('') + '</div><p>Records a decision for the project owner.</p>';
  }

  function card(item) {
    return '<details class="overview-card"><summary><span>' + esc(item.title) + '</span>' +
      '<span class="overview-meta">' + esc(item.area || 'Project') + '</span></summary><div class="overview-detail">' +
      (item.detail ? '<p>' + esc(item.detail) + '</p>' : '') +
      (item.next ? '<p><strong>Next step</strong> ' + esc(item.next) + '</p>' : '') +
      (item.note ? '<p>' + esc(item.note) + '</p>' : '') +
      (item.due ? '<p>Due ' + esc(item.due) + '</p>' : '') +
      '<div class="overview-card-links"><a href="' + esc(item.link) + '">' +
      esc(item.project && item.project.status === 'review' ? 'Edit next step' : item.label) + '</a></div>' +
      controls(item) + '</div></details>';
  }

  function team() {
    return '<details class="overview-panel overview-ownership"><summary>Ownership and routing</summary>' +
      '<div class="overview-team">' +
      '<details><summary>Owner</summary><p>Justin approves releases and outbound actions.</p></details>' +
      '<details><summary>Acting CEO</summary><p>GPT or Gemini coordinates, one at a time. <a href="#doc/executive-launch-board">Executive handoff</a></p></details>' +
      '<details><summary>Career</summary><p>Reports to the private executive hub. Owns private positioning and outreach. <a href="#communications">Communications</a></p></details>' +
      '<details><summary>Portfolio</summary><p>The separate public portfolio team owns its site. Career informs it as needed.</p></details>' +
      '<details><summary>Gallery and maps</summary><p>Gallery owns navigation and cross-map QA. Map owners handle their own changes. <a href="#projects">Projects</a></p></details>' +
      '<details><summary>Soulflake</summary><p>The Soulflake project owns its site and Supabase operations. Route account usage questions there. <a href="#doc/soulflake-quota-status">Latest quota check</a> · <a href="https://soulflake.com/">Open Soulflake</a></p></details>' +
      '</div></details>';
  }

  function read(query) {
    return Promise.resolve(query).catch(function () { return { error: true }; });
  }

  JT.routes.overview = function () {
    JT.view.innerHTML = '<div class="overview"><div class="head overview-head"><div><h1>Command center</h1>' +
      '<p id="overview-mode-hint"></p></div><label for="overview-mode">Focus mode <select id="overview-mode" aria-describedby="overview-mode-hint">' +
      Object.keys(modes).map(function (mode) { return '<option>' + mode + '</option>'; }).join('') +
      '</select></label></div>' + availability() + '<section class="overview-panel overview-focus" aria-labelledby="overview-moves"><h2 id="overview-moves">Up next</h2>' +
      '<div id="overview-recommendations"><p class="muted">Loading records.</p></div></section>' +
      '<p class="overview-feedback" id="overview-feedback" role="status" tabindex="-1"></p>' +
      '<section id="overview-board" class="overview-board" aria-label="Task board" aria-busy="true"></section>' +
      team() + JT.promptQueue.markup() + '</div>';
    var root = JT.view.firstElementChild;
    bindAvailability(root);
    JT.promptQueue.bind(root.querySelector('#prompt-queue'));
    var select = root.querySelector('#overview-mode');
    var hint = root.querySelector('#overview-mode-hint');
    var suggestions = root.querySelector('#overview-recommendations');
    var board = root.querySelector('#overview-board');
    var feedback = root.querySelector('#overview-feedback');
    var items = [], problems = [], loaded = false, saving = false;
    try {
      var saved = localStorage.getItem('jt-overview-mode');
      if (Object.prototype.hasOwnProperty.call(modes, saved)) select.value = saved;
    } catch (e) {}

    function paint() {
      var mode = select.value;
      hint.textContent = modes[mode].hint;
      if (!loaded) return;
      var recommended = prioritize(items.filter(canRecommend), mode).slice(0, 2);
      var warnings = problems.length ? '<p class="err">Unavailable: ' + esc(problems.join(' and ')) + '.</p>' : '';
      suggestions.innerHTML = warnings + (recommended.length ? recommended.map(card).join('') :
        '<p class="muted">' + (problems.length ? 'No recommendations from the available records.' : 'No recently updated projects with a next step.') + '</p>');
      var expanded = Array.from(board.querySelectorAll('.overview-column[open]')).map(function (column) { return column.dataset.column; });
      board.innerHTML = buckets.map(function (bucket) {
        var group = prioritize(items.filter(function (item) { return item.column === bucket[0]; }), mode);
        return '<details class="overview-column" data-column="' + bucket[0] + '"' +
          (expanded.includes(bucket[0]) ? ' open' : '') + '><summary>' + bucket[1] + ' <span>' + group.length + '</span></summary>' +
          (group.length ? group.map(card).join('') : '<p class="muted">' +
          (problems.length ? 'No items from the available records.' : 'No items.') + '</p>') + '</details>';
      }).join('');
    }

    root.addEventListener('click', function (event) {
      var button = event.target.closest('button[data-choice]');
      if (!button || saving) return;
      var slug = button.dataset.project;
      var item = items.find(function (entry) { return entry.project && entry.project.slug === slug; });
      if (!item) return;
      var next = item.project.decision === button.dataset.choice ? null : button.dataset.choice;
      saving = true;
      button.disabled = true;
      feedback.textContent = 'Saving decision…';
      JT.saveDecision(item.project, next).then(function (updated) {
        if (!root.isConnected) return;
        var revised = projectItem(updated);
        items = items.map(function (entry) { return entry === item ? revised : entry; }).filter(Boolean);
        paint();
        feedback.textContent = next ? 'Decision recorded. Follow-up stays with the project owner.' : 'Decision cleared.';
        feedback.focus();
      }).catch(function (error) {
        if (root.isConnected) feedback.textContent = error.message || 'Decision was not saved.';
      }).finally(function () {
        saving = false;
        button.disabled = false;
      });
    });

    select.addEventListener('change', function () {
      try { localStorage.setItem('jt-overview-mode', select.value); } catch (e) {}
      paint();
    });
    paint();
    Promise.all([
      read(sb.from('jt_projects').select('slug,title,area,status,summary,next_step,decision,decision_note,updated_at').order('sort').order('updated_at', { ascending: false })),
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
