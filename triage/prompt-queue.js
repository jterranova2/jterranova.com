/* Manual service prompts in the existing admin-only document store. */
(function () {
  'use strict';
  var JT = window.JT, sb = JT.sb, esc = JT.esc;
  var section = 'Service dispatch';
  var statuses = { plan: 'Queued', doc: 'Ready', decision: 'Done' };

  function field(label, name, max, extra) {
    return '<label>' + label + '<input name="' + name + '" maxlength="' + max + '" required' + (extra || '') + '></label>';
  }

  JT.promptQueue = {
    markup: function () {
      return '<details class="overview-panel overview-ownership" id="prompt-queue"><summary>Service prompt queue</summary>' +
        '<div class="prompt-queue-body"><div class="prompt-list"></div><details class="prompt-create"><summary>Add prompt</summary>' +
        '<form>' + field('Destination', 'destination', 200, ' list="prompt-destinations"') +
        '<datalist id="prompt-destinations"><option>Gemini</option><option>Midjourney</option><option>ElevenLabs</option></datalist>' +
        field('Project', 'project', 120) + field('Purpose', 'purpose', 120) +
        '<label>Prompt<textarea name="prompt" rows="4" maxlength="60000" required></textarea></label>' +
        '<button class="btn small" type="submit">Save prompt</button></form></details>' +
        '<p class="prompt-feedback" role="status"></p></div></details>';
    },
    bind: function (panel) {
      var list = panel.querySelector('.prompt-list');
      var form = panel.querySelector('form');
      var feedback = panel.querySelector('.prompt-feedback');
      var rows = [], loaded = false, busy = false;

      function load() {
        list.textContent = 'Loading prompts…';
        return sb.from('jt_docs').select('slug,title,source,summary,body,kind')
          .eq('section', section).order('created_at', { ascending: false }).then(function (result) {
            if (!panel.isConnected) return;
            if (result.error) { list.textContent = 'Could not load prompts. Close and reopen to retry.'; return; }
            rows = result.data || [];
            loaded = true;
            list.innerHTML = rows.map(function (row) {
              return '<details class="overview-card" data-prompt="' + esc(row.slug) + '"><summary><span>' + esc(row.title) +
                '</span><span class="overview-meta">' + esc(row.source) + ' · ' + esc(row.summary) + ' · ' +
                esc(statuses[row.kind] || 'Unspecified') + '</span></summary><div class="overview-detail">' +
                '<textarea aria-label="Prompt text" rows="4" readonly>' + esc(row.body) + '</textarea>' +
                '<div class="prompt-tools"><button type="button" class="btn small" data-copy>Copy prompt</button>' +
                '<label>Status <select data-status>' + Object.keys(statuses).map(function (key) {
                  return '<option value="' + key + '"' + (row.kind === key ? ' selected' : '') + '>' + statuses[key] + '</option>';
                }).join('') + '</select></label><button type="button" class="btn small" data-save-status>Save status</button></div></div></details>';
            }).join('') || '<p>No prompts queued.</p>';
          }).catch(function () {
            if (panel.isConnected) list.textContent = 'Could not load prompts. Close and reopen to retry.';
          });
      }

      function save(query, message, onSaved) {
        busy = true;
        feedback.textContent = 'Saving…';
        return query.then(function (result) {
          if (result.error || !result.data) throw new Error('Save failed. Reopen the queue to refresh.');
          if (!panel.isConnected) return;
          if (onSaved) onSaved();
          feedback.textContent = message;
          return load();
        }).catch(function (error) {
          if (panel.isConnected) feedback.textContent = error.message || 'Save failed.';
        }).finally(function () { busy = false; });
      }

      panel.addEventListener('toggle', function () {
        if (panel.open && !loaded) load();
      });

      form.addEventListener('submit', function (event) {
        event.preventDefault();
        if (busy) return;
        var fields = new FormData(form);
        var record = {
          slug: 'prompt-' + crypto.randomUUID(),
          section: section, kind: 'plan',
          title: fields.get('purpose').trim(), source: fields.get('destination').trim(),
          summary: fields.get('project').trim(), body: fields.get('prompt')
        };
        if (!record.title || !record.source || !record.summary || !record.body.trim()) {
          feedback.textContent = 'Fill in all four fields.';
          return;
        }
        save(sb.from('jt_docs').insert(record).select('slug').maybeSingle(), 'Prompt saved.', function () {
          form.reset();
          form.closest('details').open = false;
        });
      });

      list.addEventListener('click', function (event) {
        var button = event.target.closest('button');
        if (!button) return;
        var card = button.closest('[data-prompt]');
        var row = rows.find(function (item) { return item.slug === card.dataset.prompt; });
        if (!row) return;
        if (button.hasAttribute('data-copy')) {
          Promise.resolve().then(function () {
            return navigator.clipboard.writeText(row.body || '');
          }).then(function () { feedback.textContent = 'Prompt copied.'; }).catch(function () {
            card.querySelector('textarea').select();
            feedback.textContent = 'Copy the selected prompt.';
          });
          return;
        }
        var next = card.querySelector('[data-status]').value;
        if (busy || !Object.prototype.hasOwnProperty.call(statuses, next) || row.kind === next) return;
        var query = sb.from('jt_docs').update({ kind: next }).eq('section', section)
          .eq('slug', row.slug).eq('kind', row.kind).select('slug').maybeSingle();
        save(query, 'Status saved.');
      });
    }
  };
})();
