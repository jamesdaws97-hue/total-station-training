(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Flatten steps with global numbers */
  const FLAT = [];
  SECTIONS.forEach((sec, si) => sec.steps.forEach((st, i) => FLAT.push({ ...st, sec, si, idx: FLAT.length, inSec: i })));
  const byId = Object.fromEntries(FLAT.map(s => [s.id, s]));

  let cur = null, mediaIdx = 0, playing = false, ctl = null, advanceTimer = null;
  const seen = new Set(JSON.parse(safeGet('ts-seen') || '[]'));
  function safeGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }

  /* ---------- Index (sidebar) ---------- */
  function buildIndex() {
    $('#index').innerHTML = SECTIONS.map((sec, si) => `
      <section class="ix-sec" data-sec="${sec.id}">
        <h3><span class="ix-n">${si + 1}</span>${sec.title}</h3>
        <ol>${sec.steps.map(st => { const f = byId[st.id]; return `<li><a href="#${st.id}" data-id="${st.id}"><span class="no">${f.idx + 1}</span><span class="tx">${st.title}</span></a></li>`; }).join('')}</ol>
      </section>`).join('');
    markSeen();
  }
  function markSeen() { $$('#index a').forEach(a => a.classList.toggle('seen', seen.has(a.dataset.id))); }

  /* ---------- Search ---------- */
  function search(qs) {
    const q = qs.trim().toLowerCase();
    $$('#index li').forEach(li => {
      const st = byId[li.querySelector('a').dataset.id];
      const hay = ' ' + [st.title, st.sec.title, st.keys || '', ...(st.do || []), st.tip || '', st.warn || ''].join(' ').toLowerCase().replace(/[^a-z0-9°′″.]+/g, ' ');
      li.hidden = q && !q.split(/\s+/).every(w => hay.includes(' ' + w.replace(/[^a-z0-9°′″.]+/g, '')));
    });
    $$('.ix-sec').forEach(s => s.hidden = q && !$$('li', s).some(li => !li.hidden));
    const n = $$('#index li').filter(li => !li.hidden).length;
    $('#noresults').hidden = !(q && n === 0);
  }

  /* ---------- Home ---------- */
  function renderHome() {
    stopMedia(); cur = null; setPlaying(false);
    document.body.classList.add('is-home');
    $$('#index a').forEach(a => a.removeAttribute('aria-current'));
    document.title = 'Total station training | Realserve';
    $('#main').innerHTML = `
      <div class="home-head"><h1>Total station training</h1><p>${SECTIONS.length} sections, ${FLAT.length} steps, from tripod legs to your second setup</p></div>
      <div class="home">
        <div class="home-copy card">
          <h2>Set up, level and move a total station</h2>
          <p class="lede">Work through it step by step, or press Play and let it run. Every step shows the instrument screen or an animation of the equipment, so you can follow along on site.</p>
          <div class="home-cta">
            <a class="btn primary" href="#${FLAT[0].id}"><svg viewBox="0 0 24 24"><path d="M7 4l12 8-12 8z" fill="currentColor" stroke="none"/></svg>Start at step 1</a>
            <a class="btn teal" href="#level-two"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/></svg>Levelling</a>
            <a class="btn" href="#job-new"><svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="12" rx="2"/><path d="M8 21h8"/></svg>MAGNET Field</a>
            <a class="btn" href="#move-plan"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>Moving</a>
          </div>
          <p class="kit">Kit: Sokkia FX-103 running MAGNET Field, two tripods with tribrachs and a single prism.</p>
        </div>
        <div class="home-stage" id="homeStage"></div>
      </div>
      <ol class="home-secs">${SECTIONS.map((s, i) => { const a = byId[s.steps[0].id].idx + 1, b = a + s.steps.length - 1; return `<li><a href="#${s.steps[0].id}"><span class="hs-n">${i + 1}</span><span class="hs-t">${s.title}</span><span class="hs-s">${s.summary}</span><span class="hs-r">Steps ${a} to ${b}</span></a></li>`; }).join('')}</ol>`;
    ctl = runScene($('#homeStage'), 'prismLevel');
  }

  /* ---------- Step ---------- */
  function renderStep(st, keepPlaying) {
    stopMedia(); cur = st; mediaIdx = 0;
    document.body.classList.remove('is-home');
    seen.add(st.id); safeSet('ts-seen', JSON.stringify([...seen])); markSeen();
    $$('#index a').forEach(a => a.toggleAttribute('aria-current', a.dataset.id === st.id));
    const link = $(`#index a[data-id="${st.id}"]`); if (link) link.scrollIntoView({ block: 'nearest' });
    document.title = `${st.idx + 1}. ${st.title} | Realserve total station training`;
    const total = FLAT.length;
    $('#main').innerHTML = `
      <article class="step">
        <header class="step-head">
          <p class="crumb"><a href="#${st.sec.steps[0].id}">${st.si + 1}. ${st.sec.title}</a></p>
          <h1><span class="sn">${st.idx + 1}</span>${st.title}</h1>
          <div class="prog" role="progressbar" aria-valuemin="1" aria-valuemax="${total}" aria-valuenow="${st.idx + 1}" aria-label="Step ${st.idx + 1} of ${total}">
            ${FLAT.map(f => `<a href="#${f.id}" class="${f.idx < st.idx ? 'done' : f.idx === st.idx ? 'now' : ''}${f.si !== (FLAT[f.idx - 1] || {}).si ? ' secstart' : ''}" title="${f.idx + 1}. ${f.title}"></a>`).join('')}
          </div>
        </header>
        <div class="stage-wrap">
          ${st.media.length > 1 ? `<div class="tabs" role="tablist">${st.media.map((m, i) => `<button role="tab" data-m="${i}" aria-selected="${i === 0}">${m.label}</button>`).join('')}</div>` : `<div class="tabs one"><span>${st.media[0].label}</span></div>`}
          <div class="stage" id="stage"></div>
        </div>
        <div class="instr">
          <ol class="do">${st.do.map(d => `<li>${d}</li>`).join('')}</ol>
          ${st.tip ? `<p class="tip"><b>Tip</b>${st.tip}</p>` : ''}
          ${st.warn ? `<p class="warn"><b>Careful</b>${st.warn}</p>` : ''}
        </div>
      </article>`;
    $$('.tabs button').forEach(b => b.onclick = () => { mediaIdx = +b.dataset.m; showMedia(); });
    updateControls();
    showMedia();
    if (!keepPlaying) setPlaying(false); else startPlayback();
    $('#main').scrollTop = 0; window.scrollTo(0, 0);
  }

  function stopMedia() {
    clearTimeout(advanceTimer);
    if (ctl && ctl.stop) ctl.stop(); ctl = null;
  }

  function showMedia() {
    stopMedia();
    const m = cur.media[mediaIdx], stage = $('#stage');
    $$('.tabs button').forEach(b => b.setAttribute('aria-selected', +b.dataset.m === mediaIdx));
    stage.className = 'stage ' + m.type;
    if (m.type === 'anim') {
      ctl = runScene(stage, m.scene, { onEnd: () => playing && mediaDone(), force: playing });
    } else if (m.type === 'flow') {
      ctl = runFlow(stage, m.flow, { autoplay: true, loop: !playing, onEnd: () => playing && mediaDone() });
    } else if (m.type === 'live') {
      stage.innerHTML = `<div class="live"><div class="live-anim"></div><div class="live-fx">${fxFace(flowTilt('****', '****', 22, -18))}</div></div>`;
      const sc = runScene(stage.querySelector('.live-anim'), 'levelLive', { onEnd: () => playing && mediaDone(), force: playing });
      ctl = sc;
    } else if (m.type === 'video') {
      stage.innerHTML = `<div class="vid"><video src="${m.src}" poster="${m.poster}" playsinline muted controls preload="metadata"></video>${m.note ? `<span class="vnote">${m.note}</span>` : ''}</div>`;
      const v = $('video', stage);
      v.onended = () => playing && mediaDone();
      v.onplay = () => { if (!playing) setPlaying(true, true); };
      v.onpause = () => { if (playing && !v.ended) setPlaying(false); };
      ctl = { stop() { v.onpause = v.onplay = v.onended = null; v.pause(); }, pause() { v.pause(); }, play() { v.play().catch(() => { }); }, restart() { v.currentTime = 0; v.play().catch(() => { }); } };
      if (playing) v.play().catch(e => { if (e.name !== 'AbortError' && v.isConnected) setPlaying(false); });
    } else if (m.type === 'screen') {
      let i = 0, timer = null;
      const draw = () => {
        const key = m.screens[i], S = SCREENS[key];
        stage.innerHTML = `<div class="scr-wrap">${fxFace(S.html)}
          <div class="scr-cap"><button class="sc-prev" aria-label="Previous screen">‹</button><p aria-live="polite"><span class="sc-k">Screen ${i + 1} of ${m.screens.length}</span>${S.caption}</p><button class="sc-next" aria-label="Next screen">›</button></div>${S.note ? `<p class="scr-note">${S.note}</p>` : ''}</div>`;
        $('.sc-prev', stage).disabled = i === 0; $('.sc-next', stage).disabled = i === m.screens.length - 1;
        $('.sc-prev', stage).onclick = () => { i = Math.max(0, i - 1); clearTimeout(timer); draw(); if (playing) tick(); };
        $('.sc-next', stage).onclick = () => { i = Math.min(m.screens.length - 1, i + 1); clearTimeout(timer); draw(); if (playing) tick(); };
      };
      const tick = () => { timer = setTimeout(() => { if (i < m.screens.length - 1) { i++; draw(); tick(); } else if (playing) mediaDone(); }, 4200); };
      draw();
      ctl = { stop() { clearTimeout(timer); }, pause() { clearTimeout(timer); }, play() { clearTimeout(timer); tick(); }, restart() { i = 0; draw(); clearTimeout(timer); tick(); } };
      if (playing) tick();
    }
  }

  function mediaDone() {
    clearTimeout(advanceTimer);
    if (cur && mediaIdx < cur.media.length - 1) {
      advanceTimer = setTimeout(() => { if (playing) { mediaIdx++; showMedia(); } }, 1200);
    } else queueNext();
  }
  function queueNext() {
    clearTimeout(advanceTimer);
    advanceTimer = setTimeout(() => {
      if (!playing || !cur) return;
      if (cur.idx < FLAT.length - 1) go(FLAT[cur.idx + 1].id, true);
      else setPlaying(false);
    }, 1500);
  }

  /* ---------- Controls ---------- */
  function setPlaying(on, fromVideo) {
    playing = on;
    const b = $('#play');
    b.setAttribute('aria-pressed', on);
    b.querySelector('.lbl').textContent = on ? 'Pause' : 'Play';
    b.querySelector('.ico').innerHTML = on ? '<svg viewBox="0 0 20 20"><rect x="4" y="3" width="4" height="14"/><rect x="12" y="3" width="4" height="14"/></svg>' : '<svg viewBox="0 0 20 20"><path d="M5 3l12 7-12 7z"/></svg>';
    if (!on) { clearTimeout(advanceTimer); }
    if (fromVideo) return;
  }
  function startPlayback() {
    setPlaying(true);
    if (!ctl) return;
    const m = cur.media[mediaIdx];
    if (m.type === 'anim') { showMedia(); }
    else ctl.restart();
  }
  function togglePlay() {
    if (!cur) { go(FLAT[0].id, true); return; }
    if (playing) { setPlaying(false); ctl && ctl.pause && ctl.pause(); }
    else startPlayback();
  }
  function updateControls() {
    const i = cur ? cur.idx : -1;
    $('#prev').disabled = !cur;
    $('#prev').querySelector('.lbl').textContent = i <= 0 ? 'Home' : 'Back';
    $('#next').disabled = i === FLAT.length - 1;
    $('#pos').innerHTML = cur ? `<span class="lg">Step </span>${i + 1}<span class="lg"> of </span><span class="sh">/</span>${FLAT.length}` : `${FLAT.length}<span class="lg"> steps</span>`;
  }
  function go(id, keepPlaying) {
    if (location.hash.slice(1) === id) { route(keepPlaying); return; }
    pendingPlay = !!keepPlaying; location.hash = id;
  }
  let pendingPlay = false;
  function route(force) {
    const id = decodeURIComponent(location.hash.slice(1));
    closeMenu();
    if (byId[id]) renderStep(byId[id], force || pendingPlay);
    else { renderHome(); updateControls(); }
    pendingPlay = false;
  }

  /* ---------- Mobile menu ---------- */
  function openMenu() { document.body.classList.add('menu-open'); $('#menuBtn').setAttribute('aria-expanded', 'true'); $('#q').focus(); }
  function closeMenu() { document.body.classList.remove('menu-open'); $('#menuBtn').setAttribute('aria-expanded', 'false'); }

  /* ---------- Boot ---------- */
  buildIndex();
  $('#q').addEventListener('input', e => search(e.target.value));
  $('#q').addEventListener('keydown', e => {
    if (e.key === 'Enter') { const a = $$('#index li').find(li => !li.hidden); if (a) go(a.querySelector('a').dataset.id); }
    if (e.key === 'Escape') { e.target.value = ''; search(''); }
  });
  $('#index').addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
  $('#prev').onclick = () => { if (!cur) return; if (cur.idx === 0) location.hash = ''; else go(FLAT[cur.idx - 1].id, playing); };
  $('#next').onclick = () => { if (!cur) go(FLAT[0].id); else if (cur.idx < FLAT.length - 1) go(FLAT[cur.idx + 1].id, playing); };
  $('#play').onclick = togglePlay;
  $('#menuBtn').onclick = () => document.body.classList.contains('menu-open') ? closeMenu() : openMenu();
  $('#scrim').onclick = closeMenu;
  document.addEventListener('keydown', e => {
    if (e.target.matches('input, textarea')) return;
    if (e.key === 'ArrowRight') $('#next').click();
    else if (e.key === 'ArrowLeft') $('#prev').click();
    else if (e.key === ' ' && !e.target.matches('button, video, a')) { e.preventDefault(); togglePlay(); }
    else if (e.key === '/') { e.preventDefault(); if (innerWidth < 900) openMenu(); else $('#q').focus(); }
  });
  addEventListener('hashchange', () => route());
  route();
})();
