/* Authenticated Communications route. Content lives in the admin-only jt_docs table, not in Git. */
(function () {
  'use strict';
  var JT = window.JT, sb = JT.sb, view = JT.view, e = JT.esc;
  var section = 'Communications', statuses = {plan:'Planned', doc:'Draft', decision:'Sent / published'};
  var kinds = ['doc','plan','decision'], run = 0;
  function url(value) { return /^https:\/\/[^\s/]+(?:\/[^\s]*)?$/i.test(value || '') ? value : ''; }
  function active(token) { return token === run && location.hash === '#communications' && !view.hidden; }
  function render() {
    var token = ++run;
    view.innerHTML = '<div class="head"><div><p class="eyebrow">Private · Career</p><h1>Communications</h1><p>Outreach plans, drafts, and what actually went out. Saving here never sends anything.</p></div></div><div class="comm-toolbar"><label>Status <select id="comm-filter"><option value="">All</option><option value="doc">Drafts</option><option value="plan">Planned</option><option value="decision">Sent / published</option></select></label><button class="btn primary" type="button" id="comm-new">New record</button></div><div id="comm-editor"></div><div id="comm-results" aria-live="polite"><p class="muted">Loading…</p></div>';
    var results = view.querySelector('#comm-results'), filter = view.querySelector('#comm-filter');
    var rows = [];
    function draw() {
      var shown=rows.filter(function (row) { return !filter.value || filter.value===row.kind; });
      results.innerHTML=shown.length ? '<div class="comm-grid">'+shown.map(function (x) {
        var id=e(x.slug), source=url(x.link);
        return '<article class="card comm-card"><div class="row1"><span class="area">'+e(statuses[x.kind] || 'Record')+'</span><span class="meta">'+e(JT.when(x.updated_at))+'</span></div><h2>'+e(x.title)+'</h2>'+
        (x.source ? '<p class="muted">'+e(x.source)+'</p>' : '') +(x.summary ? '<p>'+e(x.summary)+'</p>' : '')+
        (x.body ? '<details><summary>Read message or notes</summary><div class="comm-body">'+e(x.body)+'</div><button class="btn small" type="button" data-copy="'+id+'">Copy text</button> <span class="muted" role="status"></span></details>' : '')+
        '<div class="actions"><button class="btn small" type="button" data-edit="'+id+'">Edit</button>' +
        (source ? '<a class="btn small" href="'+e(source)+'" target="_blank" rel="noopener noreferrer">Open reference</a>' : '')+'</div></article>';
      }).join('')+'</div>':'<p class="muted">No records in this view.</p>';
    }
    filter.onchange=draw;
    view.querySelector('#comm-new').onclick=function(){ edit(null); };
    results.onclick=function(ev) {
      var btn=ev.target.closest('button');
      if(!btn) return;
      var row=rows.find(function(x){return x.slug===(btn.dataset.edit||btn.dataset.copy);});
      if(!row)return;
      if(btn.dataset.edit) return edit(row);
      if(btn.dataset.copy) {
        var msg=btn.nextElementSibling;
        if(!navigator.clipboard) {msg.textContent='Select the text above to copy it.';return;}
        navigator.clipboard.writeText(row.body||'').then(function(){msg.textContent='Copied.';},function(){msg.textContent='Select the text above to copy it.';});
      }
    };
    function edit(row) {
      var x=row||{}, area=view.querySelector('#comm-editor');
      area.innerHTML='<form class="card comm-form"><h2>'+(row?'Edit record':'New record')+'</h2>'+
        '<label>Title<input name="title" maxlength="120" required value="'+e(x.title)+'"></label>'+
        '<label>Status<select name="kind">'+kinds.map(function(k){return '<option value="'+k+'"'+(k===x.kind?' selected':'')+'>'+e(statuses[k])+'</option>';}).join('')+'</select></label>'+
        '<label>Audience, channel, or sent date<input name="source" maxlength="200" value="'+e(x.source)+'" placeholder="Example: Field team · Email"></label>'+
        '<label>Purpose or next step<input name="summary" maxlength="600" value="'+e(x.summary)+'"></label>'+
        '<label>Message or notes<textarea name="body" rows="8" maxlength="60000">'+e(x.body)+'</textarea></label>'+
        '<label>Reference link (optional)<input name="link" type="url" maxlength="500" value="'+e(x.link)+'" placeholder="https://"></label>'+
        '<div class="actions"><button class="btn primary" type="submit">Save record</button><button class="btn" type="button" id="comm-cancel">Cancel</button></div><p class="err" role="alert"></p></form>';
      var form=area.querySelector('form'), fields=form.elements;
      area.querySelector('#comm-cancel').onclick=function(){ area.replaceChildren(); };
      fields.title.focus();
      form.onsubmit=function(ev){
        ev.preventDefault();
        var value=function(n){return fields[n].value.trim();}, error=form.querySelector('[role=alert]');
        var title=value('title'), kind=value('kind'), link=value('link');
        if(!title||!kinds.includes(kind)|| (link&&!url(link))){error.textContent='Enter a title, a status, and an HTTPS link if needed.';return;}
        var rec={title:title,kind:kind,section:section,source:value('source')||null,summary:value('summary')||null,body:value('body')||null,link:link||null};
        var save=form.querySelector('button[type=submit]'); save.disabled=true;
        var query=row ? sb.from('jt_docs').update(rec).eq('slug',row.slug).eq('section',section) : sb.from('jt_docs').insert(Object.assign({slug:'comm-'+crypto.randomUUID()},rec));
        query.select('slug').single().then(function(r){
          if(!active(token))return;
          if(r.error||!r.data){save.disabled=false;error.textContent='Could not save. '+(r.error?r.error.message:'Check your sign-in.');return;}
          render();
        }).catch(function(){ if(active(token)){ save.disabled=false;error.textContent='Could not save. Try again.'; } });
      };
    }
    sb.from('jt_docs').select('slug,title,kind,source,summary,body,link,updated_at').eq('section',section).order('updated_at',{ascending:false})
      .then(function(r){if(!active(token))return;if(r.error){results.textContent='Could not load records. Check your sign-in and refresh.';return;}rows=r.data||[];draw();})
      .catch(function(){if(active(token))results.textContent='Could not connect. Try again.';});
  }
  JT.routes.communications=render;
})();
