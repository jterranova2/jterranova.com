// The radio along the top: live internet stations, the same ones as Soulflake's player. Nothing loads or plays until
// someone presses play. While it plays, window.jtRadio tells the head where the beat is and how this station is nodded to.
(function () {
  'use strict';
  // nod: how he moves. p nods, r tips side to side, y turns, sharp is how sudden, every is beats per move, lag is how late.
  var ST = [
    { id: 'reyfm', name: 'LoFi', bpm: 80, url: 'https://listen.reyfm.de/lofi_128kbps.mp3', nod: { p: .13, r: .05, sharp: 1.6, lag: .1, lids: .42 }, say: 'Beats to <avoid people|relax> to.' },
    { id: 'piano', name: 'Solo Piano', bpm: 60, url: 'https://stream.epic-piano.com/chillout-piano', nod: { p: .03, r: .1, y: .07, sharp: .8, every: 4, lids: .97 }, say: 'This one is for <nobody|you>.' },
    { id: 'guitar', name: 'Classical Guitar', bpm: 76, url: 'https://stream.epic-classical.com/classical-guitar', nod: { p: .04, r: .12, sharp: .9, every: 2, lids: .3 }, say: "I'd play along. ^No arms." },
    { id: 'classical', name: 'Classical', bpm: 72, url: 'https://relax.stream.publicradio.org/relax.mp3', nod: { p: .018, r: .012, sharp: 1, every: 2, chin: -.13, lids: .25 }, say: 'Justin plays this when people are <judging him|over>.' },
    { id: 'cinemix', name: 'Cinematic', bpm: 70, url: 'https://kathy.torontocast.com:1825/stream', nod: { p: .02, sharp: 1, every: 4, chin: .09, near: 1.1, stare: 1 }, say: "Something is about to happen. ^It isn't." },
    { id: 'p1920', name: 'Vintage', bpm: 110, url: 'https://streaming.positivity.radio/pr/1920/icecast.audio', nod: { p: .06, r: .15, sharp: 2, bob: .05 }, say: 'Everyone on this record is <dead|resting>.' },
    { id: 'psychill', name: 'Psychill', bpm: 90, url: 'https://radio.paradisehunter.de/listen/chillout/radio.mp3', nod: { p: .1, y: .16, circle: 1, every: 4, sharp: 1, melt: .55, lids: .35 }, say: "*Breathe in. ^That's all I have." },
    { id: 'synthwave', name: 'Synthwave', bpm: 105, url: 'https://radiorecord.hostingradio.ru/synth96.aacp', nod: { p: .15, sharp: 3 }, say: 'I was <assembled|born> for this.' },
    { id: 'spacesynth', name: 'Spacesynth', bpm: 122, url: 'https://stream.nightride.fm/spacesynth.mp3', nod: { p: .05, y: .3, robot: 1, sharp: 5 }, say: 'This is what it sounds like in here.' },
    { id: 'liquid', name: 'Liquid Bass', bpm: 87, url: 'https://radiorecord.hostingradio.ru/liquidfunk96.aacp', nod: { p: .22, r: .04, sharp: 2.4, bob: .07 }, say: 'My neck would hurt. ^If.' },
    { id: 'breaks', name: 'Breaks', bpm: 130, url: 'https://radiorecord.hostingradio.ru/brks96.aacp', nod: { p: .24, r: .1, sharp: 4, broken: 1, bob: .05 }, say: 'This is the one that [br]broke me.' }
  ];
  var KEY = 'jt-radio', mem = {}; try { mem = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  function keep() { try { localStorage.setItem(KEY, JSON.stringify({ id: cur.id, vol: vol })); } catch (e) {} }
  var cur = ST.filter(function (s) { return s.id === mem.id; })[0] || ST[0], vol = typeof mem.vol === 'number' ? Math.min(1, Math.max(0, mem.vol)) : .7;
  var audio = null, ctx = null, an = null, gain = null, bins, on = false, live = false, plain = false, tries = 0, timer = 0;
  // phones play it as plain audio, so it keeps going with the screen locked; there he nods at the station's usual speed
  var desk = matchMedia('(pointer: fine)').matches && !!(window.AudioContext || window.webkitAudioContext);

  // ---- finding the beat: the rhythm of the last 8 seconds, 80 samples a second, compared with itself shifted by one,
  // two and four beats. The best tempo near the station's usual one wins, then the spot where the pulse lands.
  var HZ = 80, LEN = 640, env = [], at = 0, per = 60 / cur.bpm, ph = 0, avg = 0, last = 0, fitAt = 0, lock = 0, prev = [], lo = .5, hi = .6, gap = 0;
  function fit(e, bpm) {
    var n = e.length, i, k, m = 0, v = 0; if (n < 320) return null;
    for (i = 0; i < n; i++) m += e[i]; m /= n; var d = e.map(function (x) { return x - m; }); for (i = 0; i < n; i++) v += d[i] * d[i]; v = v / n || 1e-9;
    function ac(lag) { var a = Math.floor(lag), f = lag - a, t = 0; if (a + 1 >= n * .75) return 0; for (i = a + 1; i < n; i++) t += d[i] * (d[i - a] * (1 - f) + d[i - a - 1] * f); return t / (n - a - 1) / v; }
    var best = -9, P = 0; for (k = 0; k <= 110; k++) { var b = bpm * (.74 + k * .005), L = 60 * HZ / b, w = Math.log(b / bpm) / .22, sc = (ac(L) + .8 * ac(2 * L) + .6 * ac(4 * L)) * Math.exp(-.5 * w * w); if (sc > best) { best = sc; P = L; } }
    var top = -9, off = 0; for (k = 0; k < 48; k++) { var o = k / 48 * P, t = 0, c = 0; for (var x = n - 1 - o; x > 1; x -= P) { var q = Math.floor(x); t += Math.max(e[q], e[q - 1], e[q + 1] || 0); c++; } t /= c; if (t > top) { top = t; off = o / P; } }
    return { p: P / HZ, off: off, m: Math.max(0, best / 2.4), punch: top / (m || 1e-9) };       // off: how much of a beat has passed since the last one
  }
  var J = window.jtRadio = { on: false, nod: cur.nod, beat: 0, bass: 0, level: 0, hit: 0, fresh: null, fit: fit,
    tick: function () {                                   // called by the head once a frame
      var now = performance.now() / 1000, dt = Math.min(.25, Math.max(0, now - at)); at = now;       // its own clock, so slow frames don't bend the tempo
      J.on = on && live; J.nod = cur.nod; J.hit = 0; if (!J.on) { J.bass *= .9; J.level *= .9; return; }
      last += dt; ph += dt / per;
      if (an) { gap += dt; an.getFloatFrequencyData(bins); var b = 0, l = 0, fx = 0, i, v;      // loudness in dB, squeezed to 0..1
        for (i = 1; i < 180; i++) { v = Math.min(1, Math.max(0, (bins[i] + 85) / 75)); if (i < 7) b += v / 6; l += v / 179; if (gap >= 1 / HZ) { var up = v - (prev[i] || 0); if (up > 0) fx += up * (i < 5 ? .2 : .004); prev[i] = v; } }
        lo += (b - lo) * Math.min(1, dt * (b < lo ? 4 : .25)); hi += (b - hi) * Math.min(1, dt * (b > hi ? 12 : .25));    // bass against its own recent range, so loud stations still pump
        J.bass += (Math.min(1, Math.max(0, (b - lo) / Math.max(.08, hi - lo))) - J.bass) * Math.min(1, dt * 16); J.level += (l - J.level) * Math.min(1, dt * 5);
        if (gap >= 1 / HZ) { for (var g = Math.floor(gap * HZ); g > 0; g--) { env.push(fx); gap -= 1 / HZ; } while (env.length > LEN) env.shift(); if (fx > avg * 3 + .05) J.hit = Math.min(1, fx * 2); avg += (fx - avg) * .03; }
        if (last - fitAt > .8) { fitAt = last; var f = fit(env, cur.bpm); lock = f ? f.m : 0;
          if (f && f.m > .1) { per += (f.p - per) * (Math.abs(f.p - per) > .06 ? 1 : .4); var df = f.off - (ph - Math.floor(ph)); df -= Math.round(df); ph += df * .6; } }
      } else { J.bass = .35 + .25 * Math.pow(.5 + .5 * Math.cos(ph * 6.283185), 3); J.level = .4; }
      J.beat = ph;
    }, info: function () { return { station: cur.id, on: on, live: live, plain: plain, bpm: Math.round(60 / per), lock: +lock.toFixed(2), hits: env.length, bass: +J.bass.toFixed(2), level: +J.level.toFixed(2) }; } };

  // ---- playing
  function reset() { env = []; gap = 0; prev = []; lo = .5; hi = .6; per = 60 / cur.bpm; ph = 0; avg = 0; last = 0; fitAt = 0; lock = 0; }
  function build() {
    audio = new Audio(); audio.setAttribute('playsinline', ''); audio.preload = 'none'; an = null;
    if (desk && !plain) { try { audio.crossOrigin = 'anonymous'; ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); gain = ctx.createGain(); an = ctx.createAnalyser(); an.fftSize = 1024; an.smoothingTimeConstant = 0; bins = new Float32Array(an.frequencyBinCount);
      var s = ctx.createMediaElementSource(audio); s.connect(an); s.connect(gain); gain.connect(ctx.destination); } catch (e) { an = null; } }
    var a = audio;
    a.addEventListener('playing', function () { if (a !== audio) return; live = true; tries = 0; clearTimeout(timer); ui(); });
    a.addEventListener('waiting', function () { if (a === audio) ui(); });
    a.addEventListener('error', function () { if (a === audio && on) fail(); });
    a.addEventListener('pause', function () { if (a === audio && on && live) stop(); });
  }
  function drop() { clearTimeout(timer); if (audio) { var a = audio; audio = null; try { a.pause(); a.removeAttribute('src'); a.load(); } catch (e) {} } live = false; }
  function fail() { drop(); if (!plain && desk) { plain = true; start(); return; } on = false; plain = false; note = "Can't reach it"; ui(); }   // second try without listening for the beat
  function setVol() { if (an) { gain.gain.value = vol * vol; } else if (audio) audio.volume = vol * vol; }
  function start() { drop(); reset(); note = ''; on = true; build(); setVol(); audio.src = cur.url; if (ctx && ctx.state === 'suspended') ctx.resume();
    var a = audio, p = a.play(); if (p && p.catch) p.catch(function (e) { if (a !== audio || !on) return; if (e && e.name === 'NotAllowedError') stop(); else if (e && e.name !== 'AbortError') fail(); });
    timer = setTimeout(function () { if (on && !live) fail(); }, 12000);
    if (navigator.mediaSession) try { navigator.mediaSession.metadata = new MediaMetadata({ title: cur.name, artist: 'jterranova radio' }); navigator.mediaSession.setActionHandler('pause', stop); navigator.mediaSession.setActionHandler('play', start); } catch (e) {}
    J.fresh = cur.say; ui(); }
  function stop() { on = false; plain = false; drop(); ui(); }
  function tune(s) { cur = s; plain = false; keep(); start(); }

  // ---- the bar
  var css = document.createElement('style'); css.textContent = '.rd{position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:2;font:500 15px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif;color:#e9efed}.rd button{font:inherit;color:inherit;cursor:pointer;background:none;border:0}.rd :focus-visible{outline:2px solid #8ff5cf;outline-offset:-2px}'
    + '.rd-bar{display:flex;align-items:center;height:44px;border-radius:22px;background:#0a0c0de6;border:1px solid #2f3a3e}.rd-play{width:46px;height:44px;border-radius:22px 0 0 22px;display:grid;place-items:center}.rd-play svg{width:16px;height:16px;fill:currentColor}.rd-name{height:44px;min-width:136px;padding:0 16px 0 4px!important;text-align:left;border-radius:0 22px 22px 0;white-space:nowrap}.rd-name i{font-style:normal;color:#a3afab;margin-left:8px}'
    + '.rd-list{position:absolute;top:52px;left:50%;transform:translateX(-50%);width:220px;max-height:calc(100dvh - 90px);overflow:auto;box-sizing:border-box;padding:6px;border-radius:16px;background:#0a0c0df5;border:1px solid #2f3a3e}.rd-list[hidden]{display:none}.rd-list button{display:block;width:100%;min-height:40px;padding:0 12px;text-align:left;border-radius:10px}.rd-list button:hover{background:#1a2326}.rd-list button[aria-pressed=true]{color:#8ff5cf}.rd-list label{display:flex;align-items:center;gap:10px;padding:10px 12px 8px;margin-top:4px;border-top:1px solid #232c2f;color:#a3afab;font-size:14px}.rd-list input{flex:1;min-width:0;accent-color:#8ff5cf}';
  document.head.appendChild(css);
  var note = '', box = document.createElement('div'); box.className = 'rd'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Radio');
  box.innerHTML = '<div class="rd-bar"><button type="button" class="rd-play"></button><button type="button" class="rd-name" aria-expanded="false"></button></div><div class="rd-list" hidden></div>';
  var bp = box.querySelector('.rd-play'), bn = box.querySelector('.rd-name'), li = box.querySelector('.rd-list'), bs = ST.map(function (s) { var b = document.createElement('button'); b.type = 'button'; b.textContent = s.name; b.onclick = function () { open(false); tune(s); bn.focus({ preventScroll: true }); }; li.appendChild(b); return b; });
  if (!/iP(hone|ad|od)/.test(navigator.userAgent)) { var lb = document.createElement('label'); lb.innerHTML = 'Volume <input type="range" min="0" max="1" step=".01">'; var vi = lb.querySelector('input'); vi.value = vol; vi.oninput = function () { vol = +vi.value; setVol(); keep(); }; li.appendChild(lb); }
  function open(v) { li.hidden = !v; bn.setAttribute('aria-expanded', v); }
  function ui() { bp.innerHTML = on ? '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2h4v12H3zM9 2h4v12H9z"/></svg>' : '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2l10 6-10 6z"/></svg>'; bp.setAttribute('aria-label', (on ? 'Pause ' : 'Play ') + cur.name);
    bn.textContent = cur.name; var i = document.createElement('i'); i.textContent = note || (on && !live ? 'Tuning in' : '\u25BE'); bn.appendChild(i); bn.setAttribute('aria-label', 'Station: ' + cur.name + (note ? '. ' + note : '') + '. Choose a station'); bs.forEach(function (b, k) { b.setAttribute('aria-pressed', ST[k] === cur); }); }
  bp.onclick = function () { on ? stop() : start(); }; bn.onclick = function () { open(li.hidden); };
  box.addEventListener('pointerdown', function (e) { e.stopPropagation(); });                      // radio taps don't count toward the five-tap way in
  document.addEventListener('pointerdown', function () { open(false); }); box.addEventListener('keydown', function (e) { if (e.key === 'Escape') { open(false); bn.focus(); } });
  ui(); document.body.appendChild(box);
})();
