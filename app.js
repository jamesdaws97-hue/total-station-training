(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Flatten steps with global numbers */
  const FLAT = [];
  SECTIONS.forEach((sec, si) => sec.steps.forEach((st, i) => FLAT.push({ ...st, sec, si, idx: FLAT.length, inSec: i })));
  const byId = Object.fromEntries(FLAT.map(s => [s.id, s]));

  /* playing = "Play all": run each step and move on by itself */
  let cur = null, mediaIdx = 0, playing = false, ctl = null, advanceTimer = null;
  const seen = new Set(JSON.parse(safeGet('ts-seen') || '[]'));
  function safeGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
  const ICON_PLAY = '<svg viewBox="0 0 20 20"><path d="M5 3l12 7-12 7z"/></svg>';
  const ICON_PAUSE = '<svg viewBox="0 0 20 20"><rect x="4" y="3" width="4" height="14"/><rect x="12" y="3" width="4" height="14"/></svg>';

  /* ---------- Index (sidebar) ---------- */
  function buildIndex() {
    $('#index').innerHTML = `<a class="ix-codes" href="#codes"><span class="cl-ico">W</span>Code list<small>W, G, WC, A, FR…</small></a>` + SECTIONS.map((sec, si) => `
      <section class="ix-sec" data-sec="${sec.id}">
        <h3><span class="ix-n">${si + 1}</span>${sec.title}</h3>
        <ol>${sec.steps.map(st => { const f = byId[st.id]; return `<li><a href="#${st.id}" data-id="${st.id}"><span class="no">${f.idx + 1}</span><span class="tx">${st.title}</span></a></li>`; }).join('')}</ol>
      </section>`).join('');
    markSeen();
  }
  function markSeen() { $$('#index a[data-id]').forEach(a => a.classList.toggle('seen', seen.has(a.dataset.id))); }

  /* ---------- Search (steps and codes) ---------- */
  const norm = t => ' ' + String(t).toLowerCase().replace(/[^a-z0-9°′″.]+/g, ' ');
  function search(qs) {
    const q = qs.trim().toLowerCase();
    const words = q.split(/\s+/).map(w => w.replace(/[^a-z0-9°′″.]+/g, '')).filter(Boolean);
    $$('#index li').forEach(li => {
      const st = byId[li.querySelector('a').dataset.id];
      const hay = norm([st.title, st.sec.title, st.keys || '', ...(st.do || []), st.tip || '', st.warn || ''].join(' '));
      li.hidden = words.length && !words.every(w => hay.includes(' ' + w));
    });
    $$('.ix-sec').forEach(s => s.hidden = words.length && !$$('li', s).some(li => !li.hidden));
    const codeHit = !words.length || words.every(w => norm('code list codes wall glass corner awning frame door ' + CODES.map(c => c.code + ' ' + c.name).join(' ')).includes(' ' + w));
    $('.ix-codes').hidden = !codeHit;
    const n = $$('#index li').filter(li => !li.hidden).length;
    $('#noresults').hidden = !(words.length && n === 0 && !codeHit);
  }

  /* ---------- Code list ---------- */
  const codeRows = () => CODES.map(c => `<tr><td class="cc">${c.code}</td><td>${c.name}</td><td class="cn">${c.note || ''}</td></tr>`).join('');
  function codeTable() {
    return `<div class="codes"><input class="code-q" type="search" placeholder="Filter codes, e.g. glass" aria-label="Filter codes">
      <table><thead><tr><th>Code</th><th>What it is</th><th>Notes</th></tr></thead><tbody>${codeRows()}</tbody></table>
      <p class="codes-note">${CODES_NOTE}</p></div>`;
  }
  function wireCodeFilter(root) {
    const inp = $('.code-q', root); if (!inp) return;
    inp.oninput = () => { const q = inp.value.trim().toLowerCase(); $$('tbody tr', root).forEach(tr => tr.hidden = q && !tr.textContent.toLowerCase().includes(q)); };
  }
  function renderCodes() {
    stopMedia(); cur = null; setPlaying(false);
    document.body.classList.remove('is-home');
    $$('#index a').forEach(a => a.removeAttribute('aria-current'));
    $('.ix-codes').setAttribute('aria-current', 'page');
    document.title = 'Code list | Realserve total station training';
    $('#main').innerHTML = `<div class="codes-page"><p class="crumb">Reference</p><h1 class="pg-h">Code list</h1>
      <p class="lede2">Type these in the Code box in Topo. Change the code every time the thing you’re shooting changes.</p>${codeTable()}</div>`;
    wireCodeFilter($('#main'));
    updateControls();
  }
  function openCodes() {
    const d = $('#codeDlg');
    $('.dlg-body', d).innerHTML = codeTable(); wireCodeFilter(d);
    d.showModal ? d.showModal() : d.setAttribute('open', '');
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
          <p class="lede">Two ways to use it: press <b>Play all</b> and watch start to finish, or jump straight to the step you need from the list or the search. Every step shows the instrument screen or an animation of the gear.</p>
          <div class="home-cta">
            <button class="btn primary" id="homePlay"><svg viewBox="0 0 24 24"><path d="M7 4l12 8-12 8z" fill="currentColor" stroke="none"/></svg>Play all</button>
            <button class="btn" id="homeFind"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>Find a step</button>
            <a class="btn teal" href="#level-two"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/></svg>Levelling</a>
            <a class="btn" href="#move-swap"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>Moving</a>
            <a class="btn" href="#site-check"><svg viewBox="0 0 24 24"><path d="M5 13l4 4 10-10"/></svg>Backsight check</a>
            <a class="btn" href="#codes"><svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10"/></svg>Code list</a>
          </div>
          <p class="kit">Kit: Sokkia FX-103 running MAGNET Field, two tripods with tribrachs and a single prism.</p>
        </div>
        <div class="home-stage" id="homeStage"></div>
      </div>
      <ol class="home-secs">${SECTIONS.map((s, i) => { const a = byId[s.steps[0].id].idx + 1, b = a + s.steps.length - 1; return `<li><a href="#${s.steps[0].id}"><span class="hs-n">${i + 1}</span><span class="hs-t">${s.title}</span><span class="hs-s">${s.summary}</span><span class="hs-r">Steps ${a} to ${b}</span></a></li>`; }).join('')}</ol>`;
    $('#homePlay').onclick = () => go(FLAT[0].id, true);
    $('#homeFind').onclick = () => { openMenu(); setTimeout(() => $('#q').focus(), 60); };
    ctl = runScene($('#homeStage'), 'prismLevel', { loop: true });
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
    const nxt = FLAT[st.idx + 1];
    $('#main').innerHTML = `
      <article class="step">
        <header class="step-head">
          <div class="crumbrow"><p class="crumb"><a href="#${st.sec.steps[0].id}">${st.si + 1}. ${st.sec.title}</a></p><button class="codes-btn" id="codesBtn">Code list</button></div>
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
          ${nxt ? `<a class="upnext" href="#${nxt.id}"><small>Next step</small>${nxt.idx + 1}. ${nxt.title} ›</a>` : `<p class="upnext done">That’s the last step. You’re set up and surveying.</p>`}
        </div>
      </article>`;
    $$('.tabs button').forEach(b => b.onclick = () => { mediaIdx = +b.dataset.m; showMedia(); });
    $('#codesBtn').onclick = openCodes;
    updateControls();
    if (!keepPlaying) setPlaying(false); else setPlaying(true);
    showMedia();
    $('#main').scrollTop = 0; window.scrollTo(0, 0);
  }

  function stopMedia() {
    clearTimeout(advanceTimer);
    if (ctl && ctl.stop) ctl.stop(); ctl = null;
  }

  function mediaOpts() {
    return {
      autoplay: true,
      force: playing,
      isLast: cur && cur.idx === FLAT.length - 1 && mediaIdx === cur.media.length - 1,
      autoAdvance: () => playing,
      onEnd: () => mediaDone(),
      onNext: () => { if (cur.idx < FLAT.length - 1) go(FLAT[cur.idx + 1].id, false); },
      onPause: () => setPlaying(false)
    };
  }

  function showMedia() {
    stopMedia();
    const m = cur.media[mediaIdx], stage = $('#stage');
    $$('.tabs button').forEach(b => b.setAttribute('aria-selected', +b.dataset.m === mediaIdx));
    stage.className = 'stage ' + m.type;
    if (m.type === 'anim') {
      ctl = runScene(stage, m.scene, mediaOpts());
    } else if (m.type === 'flow') {
      ctl = runFlow(stage, m.flow, mediaOpts());
    } else if (m.type === 'live') {
      stage.innerHTML = `<div class="live"><div class="live-anim"></div><div class="live-fx">${fxFace(flowTilt('****', '****', 22, -18))}</div></div>`;
      ctl = runScene(stage.querySelector('.live-anim'), 'levelLive', mediaOpts());
    }
  }

  function mediaDone() {
    clearTimeout(advanceTimer);
    if (!playing) return;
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
  function setPlaying(on) {
    playing = on;
    const b = $('#play');
    b.setAttribute('aria-pressed', on);
    b.classList.toggle('on', on);
    b.querySelector('.lbl').textContent = on ? 'Pause' : 'Play all';
    b.querySelector('.ico').innerHTML = on ? ICON_PAUSE : ICON_PLAY;
    document.body.classList.toggle('is-playing', on);
    $('#playState').textContent = on ? 'Playing all steps. It will move on by itself.' : '';
    if (!on) clearTimeout(advanceTimer);
  }
  function togglePlay() {
    if (!cur) { go(FLAT[0].id, true); return; }
    if (playing) { setPlaying(false); ctl && ctl.pause && ctl.pause(); }
    else { setPlaying(true); showMedia(); }
  }
  function updateControls() {
    const i = cur ? cur.idx : -1;
    $('#prev').disabled = !cur;
    $('#prev').querySelector('.lbl').textContent = i <= 0 ? 'Home' : 'Back';
    $('#next').disabled = i === FLAT.length - 1;
    $('#pos').innerHTML = cur ? `<span class="lg">Step </span>${i + 1}<span class="lg"> of </span><span class="sh">/</span>${FLAT.length}` : `${FLAT.length}<span class="lg"> steps</span>`;
  }
  let pendingPlay = false;
  function go(id, keepPlaying) {
    if (location.hash.slice(1) === id) { pendingPlay = !!keepPlaying; route(); return; }
    pendingPlay = !!keepPlaying; location.hash = id;
  }
  function route() {
    const id = decodeURIComponent(location.hash.slice(1));
    closeMenu();
    if (byId[id]) renderStep(byId[id], pendingPlay);
    else if (id === 'codes') renderCodes();
    else { renderHome(); updateControls(); }
    pendingPlay = false;
  }

  /* ---------- Mobile menu ---------- */
  function openMenu() { document.body.classList.add('menu-open'); $('#menuBtn').setAttribute('aria-expanded', 'true'); }
  function closeMenu() { document.body.classList.remove('menu-open'); $('#menuBtn').setAttribute('aria-expanded', 'false'); }

  /* ---------- Boot ---------- */
  buildIndex();
  $('#q').addEventListener('input', e => search(e.target.value));
  $('#q').addEventListener('keydown', e => {
    if (e.key === 'Enter') { const a = $$('#index li').find(li => !li.hidden); if (a) go(a.querySelector('a').dataset.id); else if (!$('.ix-codes').hidden) location.hash = 'codes'; }
    if (e.key === 'Escape') { e.target.value = ''; search(''); }
  });
  $('#index').addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
  $('#prev').onclick = () => { if (!cur) { location.hash = ''; return; } if (cur.idx === 0) location.hash = ''; else go(FLAT[cur.idx - 1].id, playing); };
  $('#next').onclick = () => { if (!cur) go(FLAT[0].id); else if (cur.idx < FLAT.length - 1) go(FLAT[cur.idx + 1].id, playing); };
  $('#play').onclick = togglePlay;
  $('#menuBtn').onclick = () => document.body.classList.contains('menu-open') ? closeMenu() : openMenu();
  $('#mCodes').onclick = openCodes;
  $('#scrim').onclick = closeMenu;
  $('#codeDlg .dlg-x').onclick = () => $('#codeDlg').close();
  $('#codeDlg').addEventListener('click', e => { if (e.target.id === 'codeDlg') $('#codeDlg').close(); });
  document.addEventListener('keydown', e => {
    if (e.target.matches('input, textarea') || $('#codeDlg').open) return;
    if (e.key === 'ArrowRight') $('#next').click();
    else if (e.key === 'ArrowLeft') $('#prev').click();
    else if (e.key === ' ' && !e.target.matches('button, a, summary')) { e.preventDefault(); togglePlay(); }
    else if (e.key === '/') { e.preventDefault(); openMenu(); $('#q').focus(); }
  });
  addEventListener('hashchange', () => route());
  route();
})();
