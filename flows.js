/* Screen walkthroughs: Sokkia FX-103 with MAGNET Field, rebuilt from the Realserve training film.
   Every screen, title-bar icon and press below was checked against the film frame by frame.
   Frame: { cap, screen() -> html, act: [ {tap} | {type} | {keys, into} | {key} | {hold, ms} | {wait} ] }
   Tap targets carry data-t, on-screen keyboard keys carry data-k, physical keys carry data-key. */
(function () {
  /* ---------- small SVG icons drawn to match the MAGNET Field originals ---------- */
  const sv = (body, vb = '0 0 40 40') => `<svg viewBox="${vb}" aria-hidden="true">${body}</svg>`;
  const folder = (fill = '#4fa3e3', dark = '#2f7fc4') => `<path d="M4 12h12l3 3h17v19H4z" fill="${dark}"/><path d="M4 17h32l-3 17H4z" fill="${fill}"/>`;
  const jf = `<path d="M4 12h12l3 3h17v19H4z" fill="#5d9fd3"/><path d="M10 7h14l3 3v12H10z" fill="#fff" stroke="#9ab" stroke-width=".8"/><path d="M13 12h10M13 15h10" stroke="#9ab"/><path d="M4 19h32l-3 15H4z" fill="#8cc6ef" opacity=".95"/>`;
  const IC = {
    job: sv(`${folder()}<path d="M10 6h16l4 4v12H10z" fill="#fff" stroke="#9ab" stroke-width=".8"/><path d="M13 11h12M13 14h12M13 17h9" stroke="#8aa" stroke-width="1"/><path d="M4 19h32l-3 15H4z" fill="#5db0ec" opacity=".95"/>`),
    configure: sv(`<circle cx="20" cy="20" r="15" fill="#2f86d6"/><path d="M10 14c4-3 7 0 9 3s-2 6 1 9 5 2 6 6M26 8c-2 4 2 6 5 6" stroke="#bfe3ff" stroke-width="2.4" fill="none"/><circle cx="20" cy="20" r="15" fill="none" stroke="#1a5fa8" stroke-width="1.2"/><ellipse cx="15" cy="13" rx="5" ry="3" fill="#fff" opacity=".45"/>`),
    exchange: sv(`${folder('#8cc6ef', '#5d9fd3')}<path d="M8 22c2-6 8-8 12-6l-1-3 6 5-7 3 1-3c-3-1-8 0-11 4z" fill="#e8742a"/><path d="M33 22c-2 6-8 8-12 6l1 3-6-5 7-3-1 3c3 1 8 0 11-4z" fill="#62b04a"/>`),
    edit: sv(`${folder('#8cc6ef', '#5d9fd3')}<path d="M10 7h15l4 4v12H10z" fill="#fff" stroke="#9ab" stroke-width=".8"/><path d="M14 30l3-8 14-14 4 4-14 14z" fill="#f2a33a"/><path d="M14 30l3-8 5 4z" fill="#f7d9a8"/><circle cx="33" cy="8" r="1.6" fill="#e24"/>`),
    calculate: sv(`<path d="M6 34L34 34 34 8z" fill="#7b8794"/><path d="M12 31l18 0 0-17z" fill="#d7dde3"/><path d="M8 30l4-9L28 5l5 5-16 16z" fill="#2b74c8"/><path d="M8 30l4-9 5 5z" fill="#f4c89a"/><path d="M28 5l5 5 2-2-5-5z" fill="#e2453a"/>`),
    map: sv(`<path d="M4 9l10-3 12 4 10-3v25l-10 3-12-4-10 3z" fill="#5aa9e6"/><path d="M14 6v25M26 10v25" stroke="#2e79bf" stroke-width="1"/><path d="M7 14c3-2 5 1 6 3l-1 4-4 1zM17 12c3 0 6 2 7 4l-2 4-3-2zM27 15c3-1 6 1 6 4l-4 3-2-3z" fill="#fff"/>`),
    setup: sv(`<path d="M17 6h6v4h-6z" fill="#6b5"/><path d="M18 10L8 35M20 10v26M22 10l10 25" stroke="#e8a92a" stroke-width="2.6" stroke-linecap="round"/><path d="M18 10L8 35M22 10l10 25" stroke="#8a5a12" stroke-width=".7"/><path d="M8 35l-1 2M20 36v2M32 35l1 2" stroke="#555" stroke-width="1.6"/>`),
    survey: sv(`<path d="M9 7h20l3 3v26H9z" fill="#f0c98a"/><path d="M9 7h20l3 3v26H9z" fill="none" stroke="#c99a50"/><path d="M12 14h16M12 18h16M12 22h12" stroke="#c99a50"/><path d="M16 9l14-6 2 3-14 6z" fill="#234f9a"/>`),
    stake: sv(`<ellipse cx="17" cy="7" rx="11" ry="3.5" fill="#4a98dc"/><path d="M16 9h3v25l-1.5 3-1.5-3z" fill="#9aa4ad"/><path d="M21 24l9-3 5 9-9 4z" fill="#fff" stroke="#c33"/><path d="M21 24l5 7-0 3zM30 21l5 9-4 1z" fill="#d23"/>`),
    apps: sv(`<circle cx="15" cy="15" r="9" fill="#c9cfd6"/><circle cx="15" cy="15" r="9" fill="none" stroke="#c9cfd6" stroke-width="5" stroke-dasharray="3 3"/><circle cx="15" cy="15" r="3.5" fill="#eef1f4"/><rect x="20" y="24" width="8" height="8" fill="#3d8fe0"/><rect x="28" y="22" width="7" height="10" fill="#d9463b"/><rect x="25" y="17" width="5" height="7" fill="#6bb54a"/>`),
    newjob: sv(`${jf}<path d="M24 4l6 6-6 6v-3h-6V7h6z" fill="#5cb85c"/>`),
    open: sv(`${jf}<path d="M26 8v8h3l-5 6-5-6h3V8z" fill="#5cb85c"/>`),
    del: sv(`${jf}<path d="M22 6h10v3H22z" fill="#7da7cf"/><path d="M23 9h8l-1 10h-6z" fill="#9cc0e3"/>`),
    info: sv(`${jf}<path d="M24 22l3-9 8-8 3 3-8 8z" fill="#f2a33a"/>`),
    photos: sv(`${jf}<rect x="12" y="20" width="14" height="10" rx="1" fill="#3a5f86"/><circle cx="19" cy="25" r="3" fill="#bfe0fa"/>`),
    saveas: sv(`${jf}<path d="M14 20h12v12H14z" fill="#e8eef5" stroke="#7a9cc0"/>`),
    copy: sv(`<path d="M2 9h10l2 2h12v15H2z" fill="#5d9fd3"/><path d="M2 13h24l-2 13H2z" fill="#9fd0f5"/>${jf.replace(/M4 /g,'M12 ')}`),
    backsight: sv(`<path d="M10 14L4 36M12 14v23M14 14l6 22" stroke="#e8a92a" stroke-width="2"/><rect x="8" y="6" width="9" height="8" rx="1" fill="#5b7fa8"/><path d="M20 10h12" stroke="#e33" stroke-dasharray="2 2"/><path d="M33 6v30" stroke="#d23" stroke-width="2"/><circle cx="33" cy="9" r="3.5" fill="#f2f2f2" stroke="#d23"/>`),
    resection: sv(`<path d="M20 30L6 8M20 30L34 8M6 8h28" stroke="#2f7fc4" stroke-width="1.6" fill="none"/><circle cx="6" cy="8" r="3" fill="#d23"/><circle cx="34" cy="8" r="3" fill="#d23"/><path d="M17 26l-6 12M20 26v12M23 26l6 12" stroke="#e8a92a" stroke-width="2"/><rect x="16" y="22" width="8" height="6" fill="#5b7fa8"/>`),
    benchmark: sv(`<path d="M4 30h32" stroke="#7a8794" stroke-width="3"/><path d="M14 30V12h12v18" fill="#c9cfd6"/><path d="M20 6v12" stroke="#2f7fc4" stroke-width="2.6"/><path d="M15 13l5 6 5-6" fill="#2f7fc4"/><path d="M10 34h20" stroke="#d23" stroke-width="2"/>`),
    refline: sv(`<path d="M5 33L35 7" stroke="#2f7fc4" stroke-width="2.6"/><circle cx="5" cy="33" r="3" fill="#d23"/><circle cx="35" cy="7" r="3" fill="#d23"/><path d="M20 20l6 7" stroke="#e8742a" stroke-width="2" stroke-dasharray="2 2"/><circle cx="27" cy="28" r="2.6" fill="#3caa45"/>`),
    refdir: sv(`<path d="M6 32L30 10" stroke="#2f7fc4" stroke-width="2.6"/><path d="M24 8h8v8z" fill="#2f7fc4"/><circle cx="6" cy="32" r="3" fill="#d23"/><path d="M6 32h22" stroke="#e8742a" stroke-width="1.6" stroke-dasharray="2 2"/>`),
    local: sv(`<circle cx="20" cy="21" r="14" fill="#2f86d6"/><path d="M11 16c4-3 7 0 9 3s-2 6 1 9" stroke="#bfe3ff" stroke-width="2.2" fill="none"/><path d="M26 6c-4 0-6 3-6 6 0 4 6 10 6 10s6-6 6-10c0-3-2-6-6-6z" fill="#d23"/><circle cx="26" cy="12" r="2.2" fill="#fff"/>`),
    topo: sv(`<circle cx="20" cy="20" r="17" fill="#f6c9c2" opacity=".55"/><path d="M19 13h4v20h-4z" fill="#2f7fc4"/><circle cx="21" cy="8" r="3.4" fill="#2f7fc4"/><path d="M15 34h12" stroke="#2f7fc4" stroke-width="2"/>`),
    xsec: sv(`<path d="M20 4l15 15-15 15L5 19z" fill="#f0a36b" stroke="#c96a2b"/><path d="M9 22c4-6 8-6 11-2s7 4 11-2" stroke="#7a3a10" stroke-width="1.6" fill="none"/>`),
    findstn: sv(`<path d="M12 22L6 37M14 22v15M16 22l6 15" stroke="#e8a92a" stroke-width="2"/><rect x="10" y="16" width="8" height="6" fill="#5b7fa8"/><circle cx="25" cy="13" r="8" fill="#cfe6fa" stroke="#3a5a7a" stroke-width="2.4"/><path d="M30 18l7 7" stroke="#3a5a7a" stroke-width="3.4" stroke-linecap="round"/>`),
    tape: sv(`<rect x="4" y="9" width="23" height="23" rx="6" fill="#f2c62c" stroke="#a9861a"/><circle cx="15.5" cy="20.5" r="6" fill="#55606b"/><path d="M27 26h10v5H27z" fill="#e8e1c4" stroke="#a9861a"/><path d="M30 26v2M33 26v2" stroke="#555"/>`),
    surface: sv(`<path d="M3 28c6-10 10-12 17-6s11 2 17-6v18H3z" fill="#4a9a52"/><path d="M3 28c6-10 10-12 17-6s11 2 17-6" stroke="#2c6b33" stroke-width="1.6" fill="none"/>`),
    missing: sv(`<path d="M7 31L33 9" stroke="#2f7fc4" stroke-width="2" stroke-dasharray="3 2"/><circle cx="7" cy="31" r="3.4" fill="#d23"/><circle cx="33" cy="9" r="3.4" fill="#d23"/><circle cx="16" cy="12" r="6" fill="#fff" stroke="#c96a2b" stroke-width="2"/><path d="M14 10c0-2 4-2 4 0s-2 2-2 4" stroke="#c96a2b" stroke-width="1.6" fill="none"/>`),
    setcol: sv(`<path d="M12 18L6 37M14 18v19M16 18l6 19" stroke="#e8a92a" stroke-width="2"/><rect x="10" y="12" width="8" height="6" fill="#5b7fa8"/><path d="M24 30l10-20" stroke="#2f7fc4" stroke-width="2"/><circle cx="34" cy="9" r="3" fill="#d23"/>`),
    scan: sv(`<rect x="4" y="8" width="32" height="24" rx="2" fill="#7fbde9"/><path d="M4 26l9-9 8 8 5-5 10 10v2H4z" fill="#3e8a3f"/><circle cx="28" cy="14" r="3" fill="#ffe27a"/><path d="M2 20h36" stroke="#e33" stroke-width="1.4"/>`)
  };

  /* ---------- title bar pieces ---------- */
  const M = '<span class="mf-logo">M</span>';
  const BATT = '<span class="tb-batt"><i></i><i></i></span>';
  const HOME = `<span class="tb-btn tb-home" data-t="home">${sv('<path d="M3 12L12 4l9 8v9h-6v-6H9v6H3z" fill="#2d8ce0"/>', '0 0 24 24')}</span>`;
  const XB = '<span class="tb-btn tb-x" data-t="x">✕</span>';
  const XO = '<span class="tb-btn tb-xo" data-t="x">✕</span>';
  const OK = '<span class="tb-btn tb-ok" data-t="ok">✓</span>';
  const BACK = `<span class="tb-btn tb-back" data-t="back">${sv('<path d="M9 5L3 10l6 5v-3c5 0 8 1 10 6 0-7-4-10-10-10z" fill="#e8772e"/>', '0 0 22 20')}</span>`;
  const SAT = '<span class="tb-btn tb-sat"></span>';
  const EDM = '<span class="tb-btn tb-edm" data-t="edm">EDM</span>';
  const ENTER1 = '<span class="tb-plain">↵1</span>';
  const bar = (title, right, drop) => `<div class="mf-bar">${M}<span class="mf-title${drop ? ' drop' : ''}">${title}</span>${right}</div>`;
  /* home and first level: battery + orange ✕. Menus below home: battery + home. Work screens: EDM, sat, back, then home or ✕ */
  const workBar = (title, end = HOME, drop) => bar(title, EDM + SAT + BACK + end, drop);

  const icon = (t, label) => `<div class="mf-icon" data-t="${t}">${IC[t] || ''}<span>${label}</span></div>`;
  const grid = (items) => `<div class="mf-grid">${items.map(([t, l]) => icon(t, l)).join('')}</div>`;

  const home = (job) => bar(job, BATT + XO) + grid([['job', 'Job'], ['configure', 'Configure'], ['exchange', 'Exchange'], ['edit', 'Edit'], ['calculate', 'Calculate'], ['map', 'Map'], ['setup', 'Setup'], ['survey', 'Survey'], ['stake', 'Stake'], ['apps', 'Apps']]).replace('data-t="job"', 'data-t="job" data-focus="1"');
  const jobMenu = (job) => bar(job, BATT + HOME) + grid([['newjob', 'New Job'], ['open', 'Open Job'], ['del', 'Delete Job'], ['info', 'Job Info'], ['photos', 'Photos'], ['saveas', 'Save As'], ['copy', 'Copy Job']]);
  const setupMenu = (job) => bar(job, BATT + HOME) + grid([['backsight', 'Backsight'], ['resection', 'Resection'], ['benchmark', 'Benchmark'], ['refline', 'Ref. Line'], ['refdir', 'Ref. Dir.'], ['local', 'Localization']]);
  const surveyMenu = (job) => bar(job, BATT + HOME) + grid([['topo', 'Topo'], ['xsec', 'X-Section'], ['findstn', 'Find Station'], ['tape', 'Tape Dim.'], ['surface', 'Surface'], ['missing', 'Missing Line'], ['setcol', 'Set Collection'], ['scan', 'Image Scan']]);

  const newJob = (name, sel) => bar('New Job', ENTER1 + OK + XB) + `<div class="mf-path">📂 \\ROMDisk\\Program\\MAGNET Field\\Jobs</div>
      <div class="mf-form wide"><label>Name</label><span class="fld${sel ? ' sel-txt' : ''}" data-t="name">${name}</span>
      <label>Created by</label><span class="fld"></span><label>Comments</label><span class="fld tall"></span>
      <label>Current Date</label><span class="plain">12/3/2026 9:41 AM</span></div>
      <div class="mf-actions"><span class="mf-btn" data-t="browse">Browse</span><span class="mf-btn" data-t="next">Next &gt;&gt;</span></div>`;
  const spin = '<i class="spin"></i>';
  const over = (html, msg = '') => html + `<div class="mf-overlay">${spin}${msg ? `<span>${msg}</span>` : ''}</div>`;
  const msgScreen = (title, right, msg) => bar(title, right) + `<div class="mf-busy">${spin}${msg}</div>`;
  const importStatus = () => bar('Import Status', `<span class="tb-btn tb-back">${sv('<path d="M9 5L3 10l6 5v-3c5 0 8 1 10 6 0-7-4-10-10-10z" fill="#e8772e"/>', '0 0 22 20')}</span>`) + `<div class="mf-prog"><i></i></div><div class="mf-log">No layers imported.<br>805 codes imported.<br>1 Quick Codes group imported.</div><p class="mf-ok">Import successfully finished.</p>
      <div class="mf-actions center"><span class="mf-btn" data-t="close">Close</span></div>`;

  /* ---------- on-screen keyboard and numpad (layouts from the film) ---------- */
  const kbBar = (text, sel) => `<div class="mf-bar">${M}<span class="mf-title"></span><span class="tb-plain">¹2₃</span><span class="tb-plain">⌨</span>${ENTER1}${OK}${XB}</div>
      <div class="kb-line"><span class="kbtxt${sel ? ' seltxt' : ''}" data-sel="${sel ? 1 : 0}">${text}<i class="caret"></i></span><span class="mf-btn kbclr">Clear</span></div>`;
  const K = (c, cls = '', label) => `<i class="${cls}" data-k="${c}">${label || c}</i>`;
  const row = (s) => s.split('').map(c => K(c)).join('');
  const kb = (text = '', o = {}) => kbBar(text, o.sel) + (o.sugg ? `<div class="kb-sugg">${o.sugg.split('|').map(s => `<span>${s}</span>`).join('')}</div>` : '') + `<div class="kb">
      <div class="kr">${K('`')}${row('1234567890')}${K('⌫', 'fn')}</div>
      <div class="kr">${K('?')}${row('QWERTYUIOP')}${K('"')}</div>
      <div class="kr">${K('⇧', 'fn shift')}${row('ASDFGHJKL')}${K('⇧', 'fn')}</div>
      <div class="kr">${K('|◁', 'fn')}${row('ZXCVBNM,.')}${K('▷|', 'fn')}</div>
      <div class="kr">${K('◁', 'fn')}${row("'/*")}${K(' ', 'space', '—')}${row('+-=')}${K('▷', 'fn')}</div></div>`;
  const num = (text) => `<div class="mf-bar">${M}<span class="mf-title"></span><span class="tb-plain">¹2₃</span><span class="tb-plain">⌨</span>${ENTER1}${OK}${XB}</div>
      <div class="kb-line"><span class="kbtxt seltxt" data-sel="1">${text}<i class="caret"></i></span><span class="mf-btn kbclr">Clear</span></div>
      <div class="np">${['7', '8', '9', '⌫', '', '4', '5', '6', '→', '', '1', '2', '3', '←', '', '0', '.', '-', '+', '⎵'].map(c => c ? K(c, /[⌫→←⎵]/.test(c) ? 'fn' : '') : '<span></span>').join('')}</div>`;

  /* ---------- Setup screens ---------- */
  const TGT = (t = 'prism') => `<span class="tgt ${t}" data-t="tgt">${t === 'prism' ? sv('<path d="M7 3h6l-3 5zM10 8v6M7 16h6" stroke="#2a5d9c" stroke-width="1.4" fill="#cfe0f5"/>', '0 0 20 18') + '<b>-30</b>' : sv('<path d="M2 15l6-9 4 5 3-3 4 7z" fill="#7c8a99"/><path d="M2 6h9" stroke="#e33" stroke-width="1.3"/>', '0 0 20 18')}</span>`;
  const bsForm = (o) => workBar('Backsight', o.end || HOME) + `<fieldset><legend>Occupation Point</legend>
      <div class="mf-form f4"><label><i class="li">🗼</i>Point</label><span class="fld" data-t="occ">${o.occ || ''}</span><em class="ib">${IC.topo}</em><em class="ib2">≡</em>
      <label><i class="li">⇕</i>HI</label><span class="fld">0.000</span><em>m</em><em></em>
      <label><i class="li">⇕</i>Scale</label><span class="plain">1.000000000000</span><em class="mf-btn sm">…</em><em></em></div></fieldset>
      <fieldset><legend>Backsight Point</legend><div class="mf-form f4"><label><span class="mf-btn" data-t="bsmode">${o.az ? 'Azimuth' : 'Point'}</span></label><span class="fld" data-t="bs">${o.bs || ''}</span>${o.az ? '<em></em><em></em>' : `<em class="ib">${IC.topo}</em><em class="ib2">≡</em>`}
      <label class="r">${TGT('prism')}</label><span class="fld">0.000</span><em>m</em><em></em></div></fieldset>
      <div class="mf-actions spread"><span class="chk">☐ Observation info</span><span class="mf-btn" data-t="next">Next &gt;&gt;</span></div>`;
  const warn = () => bar('Warning', '') + `<div class="mf-warn"><span class="tri">!</span>Occupation point not found.</div>
      <div class="mf-actions spread"><span class="mf-btn" data-t="close">Close</span><span class="mf-btn" data-t="next">Next &gt;&gt;</span></div>`;
  const addPoint = (o) => bar('Add Point', OK + XB) + `<div class="mf-tabs"><span class="on">Point</span><span>Layer</span><span>Photo</span></div>
      <div class="mf-form"><label>Point</label><span class="fld">${o.pt}</span><em></em><label>Code</label><span class="fld sel" data-t="code">${o.code || ''}</span><em></em></div>
      <div class="mf-sub2">Local(m)</div>
      <div class="mf-form"><label>North</label><span class="fld" data-t="n">${o.n || '0.000'}</span><em></em><label>East</label><span class="fld" data-t="e">${o.e || '0.000'}</span><em></em><label>Elev</label><span class="fld" data-t="z">${o.z || '0.000'}</span><em></em>
      <label>Note</label><span class="fld"></span><em></em></div><div class="chk pad">☐ Control Point</div>`;
  const tools = '<div class="mf-tools"><span class="tl-btn tl-play" data-t="menu">▶</span><span class="tl-btn tl-tgt">◉</span></div>';
  const bsNormal = (o) => workBar('Backsight: Normal', o.end || HOME, true) + tools + `<div class="mf-kv k3">
      <span>Occ</span><b>${o.occ}</b><b>0.000 m</b><span>BS</span><b>${o.bs || '---'}</b><b>0.000 m</b><span>Azimuth</span><b>${o.az}</b><b></b>
      <span>Set Circle to</span><b><span class="fld in">0°00′00″</span> <span class="mini">≡</span></b><b></b></div>
      <div class="mf-angles"><span>HA:${o.ha}</span><span>VA:${o.va}<br>To BS:N/A</span></div>
      <div class="mf-actions spread low"><span class="chk" data-t="measdist">${o.md ? '☑' : '☐'} Meas Dist</span><span><span class="mf-btn dim" data-t="check">Check</span> <span class="mf-btn" data-t="set">Set</span></span></div>`;
  const listScreen = (end, rows, scroll) => workBar('Backsight', end) + `<div class="mf-list2"><div class="lh"></div>${rows.map(r => r ? `<span class="${r[2] || ''}">${r[0]}</span><b class="${r[2] || ''}">${r[1]}</b>` : '<span>&nbsp;</span><b></b>').join('')}</div>
      <div class="sb ${scroll ? 'dn' : ''}"><span data-t="up">▲</span><i></i><span data-t="down">▼</span></div>`;
  const bsSummary = () => listScreen(HOME, [['Occupation Point', '0001 0.000'], ['Backsight Point', '---- 0.000'], ['Azimuth', '0°00′00″'], null, ['HR', '0.000 m'], ['HA', '0°00′00″'], ['VA', '88°41′24″'], ['Local Time', '2026-12-03'], ['North', '1000.000'], ['East', '2000.000']]);
  const bsRes1 = () => listScreen(XB, [['Occupation Point', '0002 0.000'], ['Backsight Point', '0001 0.000'], ['Azimuth', '202°28′25″'], null, ['HR', '0.000 m'], ['HA', '0°00′00″'], ['VA', '89°51′12″'], ['SD', '5.728 m'], ['Point', ''], ['Target Type', 'Prism']]);
  const bsRes2 = () => listScreen(XB, [['VA Error', '0°00′12″'], ['SD Error', '0.004 m'], ['HD Error', '0.004 m'], ['VD Error', '0.004 m'], ['dNorth', '0.003 m', 'hl'], ['dEast', '0.002 m', 'hl'], ['dElev', '0.004 m', 'hl'], ['North', '999.997'], ['East', '1999.998'], ['Elevation', '499.996']], true);

  /* ---------- Topo / Sideshot ---------- */
  const MEAS = `<div class="meas-btns"><span class="mb" data-t="meas1">${sv('<path d="M5 3v15" stroke="#d23" stroke-width="2"/><path d="M5 5v3M5 11v3" stroke="#fff" stroke-width="2"/><rect x="11" y="7" width="8" height="8" rx="1" fill="#e89a3a"/><circle cx="15" cy="11" r="2.2" fill="#2a5d9c"/>', '0 0 22 20')}</span><span class="mb" data-t="meas2">${sv('<path d="M3 3v15M8 6v12" stroke="#d23" stroke-width="2"/><path d="M3 5v3M3 11v3M8 9v3" stroke="#fff" stroke-width="2"/><rect x="12" y="7" width="8" height="8" rx="1" fill="#e89a3a"/><circle cx="16" cy="11" r="2.2" fill="#2a5d9c"/>', '0 0 22 20')}</span></div>`;
  const sideshot = (o) => workBar('Sideshot-Direct:…', HOME, true) + tools + `
      <div class="mf-form ss"><label><i class="dot"></i>Point</label><span class="fld" data-t="pt">${o.pt}</span><em></em>
      <label><span class="mf-btn wide">Code</span></label><span class="fld sel${o.csel ? ' seltxt' : ''}" data-t="code">${o.code}</span><em></em>
      <label class="r">${TGT(o.t)}</label><span class="fld">0.000</span><em>m</em></div>
      <div class="mf-meas">Measure FS Direct</div>
      <div class="mf-angles"><span>HA:${o.ha || '140°42′24″'}${o.sd ? `<br>SD:(${o.sd})*` : ''}</span><span>VA:${o.va || '90°04′03″'}</span></div>${MEAS}`;
  const edmMenu = (o, hl) => sideshot(o) + `<div class="mf-drop"><span>Precise EDM: Rapid</span><span>Quick EDM: Rapid</span><hr>
      <span data-t="prism" class="${hl === 'prism' ? 'on' : ''}">${o.t === 'np' ? '' : '✓ '}Prism</span><span data-t="np" class="${hl === 'np' ? 'on' : ''}">${o.t === 'np' ? '✓ ' : ''}Non-Prism</span><span>Sheet</span><hr><span>Guide Light On</span><span>Laser Pointer On</span></div>`;
  const ssMenu = (o, hl) => sideshot(o) + `<div class="mf-menu"><span>Measure ›</span><span class="${hl ? 'on' : ''}" data-t="setup">Setup ›</span><span>Edit Points</span><span>Inverse</span><span>Tilt</span><span>Manual Entry</span><span>Raw Data</span><span>Quick Codes ›</span><span>Help</span></div>
      ${hl ? `<div class="mf-sub"><span>Reference CL</span><span data-t="backsight">Backsight</span><span>Data Output Config</span><span>PTL Mode</span><span>Display Coords</span><span>Grid Lines</span></div>` : ''}`;
  const loading = () => bar('', XB) + '<div class="mf-blank"></div>';

  /* ---------- Tilt: onboard Sokkia screen (power on) and MAGNET Remote Control Tilt (★ key) ---------- */
  const tiltBody = (x, y, bx, by) => `<div class="tilt"><div class="tilt-ring"><i class="cross"></i><i class="bub" style="transform:translate(${bx}px,${by}px)"></i></div>
      <div class="tilt-bar"><i style="transform:translateY(${by}px)"></i></div>
      <div class="tilt-vals"><div><b>X</b><br><span class="tx">${x}</span></div><div><b>Y</b><br><span class="ty">${y}</span></div></div>
      <b class="tilt-h"><i style="transform:translateX(${bx}px)"></i></b></div>`;
  const tilt = (x, y, bx, by) => `<div class="ob-bar">Tilt</div><div class="ob-x"><span>✕</span></div><div class="ob">
      <div class="ob-vals"><span>X</span><b class="tx">${x}</b><span>Y</span><b class="ty">${y}</b></div>
      <div class="ob-ring"><i class="cross"></i><em class="lx">X</em><em class="ly">Y</em><i class="bub" style="transform:translate(${bx}px,${by}px)"></i></div>
      <div class="ob-v"><i style="transform:translateY(${by}px)"></i></div>
      <div class="ob-h"><i style="transform:translateX(${bx}px)"></i></div>
      <div class="ob-ic"><i class="bt"></i><span>⊣</span><span>⁵ppm</span><span>•</span><span>✓</span></div></div>
      <div class="ob-soft"><span></span><span>TLT_OFS</span><span></span><span>BACK</span><span></span></div>`;
  const rcTilt = (x, y, bx, by) => bar('Remote Control Tilt', BACK) + tiltBody(x, y, bx, by) + '<div class="mf-actions"><span class="mf-btn">Auto-Level</span></div>';
    const mfSplash = () => `<div class="splash mf"><b>MAGNET</b><small>Field</small></div>`;
  const off = () => `<div class="lcd-off"></div>`;

  const J0 = 'PRAC', J = '12345 SAMPLE';
  const F = {};

  F['power-on'] = [
    { cap: 'Press the green power key', screen: off, act: [{ key: 'pwr' }] },
    { cap: 'It opens the Tilt screen. **** means it’s not level yet. You need X and Y within 15″.', screen: () => tilt('****', '****', 28, 22), act: [{ wait: 1800 }] }
  ];

  F['level-check'] = [
    { cap: 'X 0′24″ is still too much. Touch up screws 1 and 2.', screen: () => tilt('0°00′24″', '0°00′02″', 2, 0), act: [{ wait: 1800 }] },
    { cap: 'X 8″, Y 2″: both within 15″. Now turn the instrument 90° and check again.', screen: () => tilt('0°00′08″', '0°00′02″', 1, 0), act: [{ wait: 2000 }] },
    { cap: 'Still within 15″ after turning it. Press PRG on the keypad to open MAGNET Field.', screen: () => tilt('-0°00′05″', '0°00′09″', 0, 1), act: [{ wait: 600 }, { key: 'PRG' }] },
    { cap: 'Executing program mode… wait', screen: () => `<div class="mf-busy full">${spin}Executing program mode…</div>`, act: [{ wait: 1600 }] },
    { cap: 'MAGNET Field loads', screen: mfSplash, act: [{ wait: 1600 }] },
    { cap: 'The home screen opens with the last job name at the top', screen: () => home(J0), act: [{ wait: 1600 }] }
  ];

  F['laser-on'] = [
    { cap: 'On the home screen, press and hold the light key (between ★ and the power key)', screen: () => home(J0), act: [{ hold: 'light', ms: 1800 }] },
    { cap: 'The laser pointer comes on. You’ll see a red dot where the telescope is pointing.', screen: () => home(J0), act: [{ wait: 2000 }] },
    { cap: 'To turn it off, press and hold the light key again', screen: () => home(J0), act: [{ hold: 'light', ms: 1800 }] }
  ];

  F['job-new'] = [
    { cap: 'Home screen: tap Job', screen: () => home(J0), act: [{ tap: 'job' }] },
    { cap: 'Tap New Job', screen: () => jobMenu(J0), act: [{ tap: 'newjob' }] },
    { cap: 'The last job name is highlighted. Type the job number on the keypad and it replaces it.', screen: () => newJob(J0, true), act: [{ keys: '12345', into: 'name' }] },
    { cap: 'Tap the Name box to open the keyboard', screen: () => newJob('12345'), act: [{ tap: 'name' }] },
    { cap: 'Type a space and SAMPLE (the job name)', screen: () => kb('12345'), act: [{ type: ' SAMPLE' }] },
    { cap: 'Tap the green ✓ on the keyboard', screen: () => kb(J), act: [{ tap: 'ok' }] },
    { cap: 'Check the name, then tap the green ✓ at the top', screen: () => newJob(J), act: [{ tap: 'ok' }] },
    { cap: 'Creating job… wait', screen: () => over(newJob(J), 'Creating job…'), act: [{ wait: 1500 }] },
    { cap: 'Codes are imported. Tap Close.', screen: importStatus, act: [{ tap: 'close' }] },
    { cap: 'Opening job… wait', screen: () => over(importStatus(), 'Opening job…'), act: [{ wait: 1300 }] },
    { cap: 'Done. The new job name shows at the top of the home screen.', screen: () => home(J), act: [{ wait: 1600 }] }
  ];

  F['job-station'] = [
    { cap: 'Home screen: tap Setup', screen: () => home(J), act: [{ tap: 'setup' }] },
    { cap: 'Tap Backsight', screen: () => setupMenu(J), act: [{ tap: 'backsight' }] },
    { cap: 'Tap the Point box under Occupation Point', screen: () => bsForm({}), act: [{ tap: 'occ' }] },
    { cap: 'Type the station number, 0001', screen: () => kb(''), act: [{ type: '0001' }] },
    { cap: 'Tap the green ✓', screen: () => kb('0001'), act: [{ tap: 'ok' }] },
    { cap: 'First setup, no other point yet: tap the Point button under Backsight Point', screen: () => bsForm({ occ: '0001' }), act: [{ tap: 'bsmode' }] },
    { cap: 'It changes to Azimuth, 0°00′00″. Tap Next >>.', screen: () => bsForm({ occ: '0001', az: 1, bs: '0°00′00″' }), act: [{ tap: 'next' }] },
    { cap: 'The point is new, so it isn’t found. Tap Close.', screen: warn, act: [{ tap: 'close' }] },
    { cap: 'Add Point opens: tap the Code box', screen: () => addPoint({ pt: '0001' }), act: [{ tap: 'code' }] },
    { cap: 'Type STN (station)', screen: () => kb('', { sugg: 'KI|BL|STN|W' }), act: [{ type: 'STN' }] },
    { cap: 'Tap the green ✓', screen: () => kb('STN', { sugg: 'STN' }), act: [{ tap: 'ok' }] },
    { cap: 'Tap the North box', screen: () => addPoint({ pt: '0001', code: 'STN' }), act: [{ tap: 'n' }] },
    { cap: 'The number is highlighted, so just type 1000, then ✓', screen: () => num('0.000'), act: [{ type: '1000' }, { tap: 'ok' }] },
    { cap: 'Tap the East box', screen: () => addPoint({ pt: '0001', code: 'STN', n: '1000.000' }), act: [{ tap: 'e' }] },
    { cap: 'Type 2000, then ✓', screen: () => num('0.000'), act: [{ type: '2000' }, { tap: 'ok' }] },
    { cap: 'Tap the Elev box', screen: () => addPoint({ pt: '0001', code: 'STN', n: '1000.000', e: '2000.000' }), act: [{ tap: 'z' }] },
    { cap: 'Type 500, then ✓', screen: () => num('0.000'), act: [{ type: '500' }, { tap: 'ok' }] },
    { cap: 'Check the point, then tap the green ✓ at the top to save it', screen: () => addPoint({ pt: '0001', code: 'STN', n: '1000.000', e: '2000.000', z: '500.000' }), act: [{ tap: 'ok' }] }
  ];

  const bsN1 = (md) => bsNormal({ occ: '0001', az: '0°00′00″', ha: '159°09′10″', va: '88°40′40″', md });
  F['job-backsight'] = [
    { cap: 'Backsight: Normal. Check Occ 0001 and Azimuth 0°00′00″.', screen: () => bsN1(1), act: [{ wait: 1800 }] },
    { cap: 'Turn the instrument so the telescope points roughly north (use your phone compass)', screen: () => bsN1(1), act: [{ wait: 2600 }] },
    { cap: 'No prism to measure to, so untick Meas Dist', screen: () => bsN1(1), act: [{ tap: 'measdist' }] },
    { cap: 'Meas Dist is unticked. Still pointing north? Tap Set.', screen: () => bsN1(0), act: [{ wait: 900 }, { tap: 'set' }] },
    { cap: 'It shows a summary of the setup while it saves', screen: bsSummary, act: [{ wait: 2000 }] },
    { cap: 'Wait. It goes back to the home screen by itself.', screen: () => over(bsSummary()), act: [{ wait: 1300 }] },
    { cap: 'Back on the home screen. Setup is done.', screen: () => home(J), act: [{ wait: 1500 }] }
  ];

  /* Shoot the next station prism. On the first station it starts from home; on later ones you are already in Sideshot. */
  const prismShot = (next, fromHome) => [
    ...(fromHome ? [
      { cap: 'Home screen: tap Survey', screen: () => home(J), act: [{ tap: 'survey' }] },
      { cap: 'Tap Topo', screen: () => surveyMenu(J), act: [{ tap: 'topo' }] },
      { cap: 'Topo opens. Wait a moment.', screen: loading, act: [{ wait: 1400 }] },
      { cap: 'Sideshot-Direct. First shoot the prism for your next station. Tap the Point box.', screen: () => sideshot({ pt: '100', code: '' }), act: [{ tap: 'pt' }] },
      { cap: `Type ${next} (the next station number)`, screen: () => kb('100', { sel: 1 }), act: [{ type: next }] },
      { cap: 'Tap the green ✓', screen: () => kb(next), act: [{ tap: 'ok' }] },
      { cap: 'Tap the Code box', screen: () => sideshot({ pt: next, code: '' }), act: [{ tap: 'code' }] },
      { cap: 'Type STN', screen: () => kb('', { sugg: 'KI|BL|STN|W' }), act: [{ type: 'STN' }] },
      { cap: 'Tap the green ✓', screen: () => kb('STN', { sugg: 'STN' }), act: [{ tap: 'ok' }] }
    ] : [
      { cap: `Point is already ${next} and Code is STN, so this is your next station prism`, screen: () => sideshot({ pt: next, code: 'STN', sd: '5.707' }), act: [{ wait: 1800 }] }
    ]),
    { cap: 'Check it’s set to Prism: tap EDM at the top', screen: () => sideshot({ pt: next, code: 'STN' }), act: [{ tap: 'edm' }] },
    { cap: 'Prism has the tick. Tap Prism.', screen: () => edmMenu({ pt: next, code: 'STN' }, 'prism'), act: [{ tap: 'prism' }] },
    { cap: 'The prism icon shows -30 (the prism constant). Sight the centre of the prism, then press ENT.', screen: () => sideshot({ pt: next, code: 'STN' }), act: [{ wait: 800 }, { key: 'ENT' }] },
    { cap: 'Measuring…', screen: () => over(sideshot({ pt: next, code: 'STN' })), act: [{ wait: 1200 }] },
    { cap: `Stored ${next}. The point number counts up. Don’t touch that prism tripod from now on.`, screen: () => sideshot({ pt: String(+next + 1).padStart(4, '0'), code: 'STN', sd: '25.762', ha: '202°28′25″', va: '89°45′12″' }), act: [{ wait: 1800 }] }
  ];
  /* Detail shots: Non-Prism, numbering 1000 at 0001, 2000 at 0002 ... */
  const detail = (start, cur) => [
    { cap: 'Now the walls. Tap EDM.', screen: () => sideshot({ pt: cur, code: 'STN', sd: '25.762' }), act: [{ tap: 'edm' }] },
    { cap: 'Tap Non-Prism', screen: () => edmMenu({ pt: cur, code: 'STN' }, 'np'), act: [{ tap: 'np' }] },
    { cap: `The icon changes to Non-Prism. Tap the Point box. Detail at this station starts at ${start}.`, screen: () => sideshot({ pt: cur, code: 'STN', t: 'np' }), act: [{ tap: 'pt' }] },
    { cap: `Type ${start}`, screen: () => kb(cur, { sel: 1 }), act: [{ type: start }] },
    { cap: 'Tap the green ✓', screen: () => kb(start), act: [{ tap: 'ok' }] },
    { cap: 'Tap the Code box', screen: () => sideshot({ pt: start, code: 'STN', t: 'np' }), act: [{ tap: 'code' }] },
    { cap: 'Type W (wall). Open the code list for the others.', screen: () => kb('', { sugg: 'KI|BL|STN|W' }), act: [{ type: 'W' }] },
    { cap: 'Tap the green ✓', screen: () => kb('W', { sugg: 'W|W 1|W 10425|W1662' }), act: [{ tap: 'ok' }] },
    { cap: 'Aim at the wall and press ENT', screen: () => sideshot({ pt: start, code: 'W', t: 'np' }), act: [{ key: 'ENT' }] },
    { cap: 'Measuring…', screen: () => over(sideshot({ pt: start, code: 'W', t: 'np' })), act: [{ wait: 1000 }] },
    { cap: 'Stored. The point number counts up by itself.', screen: () => sideshot({ pt: String(+start + 1), code: 'W', t: 'np', sd: '5.707', ha: '22°30′02″', va: '90°11′37″' }), act: [{ wait: 1500 }] },
    { cap: 'Next is glass: tap the Code box', screen: () => sideshot({ pt: String(+start + 1), code: 'W', t: 'np', sd: '5.707' }), act: [{ tap: 'code' }] },
    { cap: 'Type G (glass), then ✓', screen: () => kb('W', { sel: 1, sugg: 'W|W 1|W 10425|W1662' }), act: [{ type: 'G' }, { tap: 'ok' }] },
    { cap: 'Aim at the glass line and press ENT', screen: () => sideshot({ pt: String(+start + 1), code: 'G', t: 'np' }), act: [{ key: 'ENT' }] },
    { cap: 'Keep going round: walls, wall corners, glass, frames, doors, awnings. Change the code each time it changes.', screen: () => sideshot({ pt: String(+start + 2), code: 'G', t: 'np', sd: '7.118', ha: '48°02′51″', va: '90°04′10″' }), act: [{ wait: 2400 }] }
  ];

  F['shoot-prism'] = prismShot('0002', true);
  F['shoot-detail'] = detail('1000', '0003');

  F['move-relevel'] = [
    { cap: 'In Sideshot, press the ★ key on the keypad', screen: () => sideshot({ pt: '0003', code: 'STN', sd: '5.707' }), act: [{ key: '★' }] },
    { cap: 'Remote Control Tilt opens. Y is outside 15″. Touch up the footscrews.', screen: () => rcTilt('-0°00′14″', '0°00′33″', 3, -6), act: [{ wait: 2000 }] },
    { cap: 'X and Y both within 15″. Turn it 90° and check again.', screen: () => rcTilt('-0°00′04″', '0°00′02″', 0, 0), act: [{ wait: 2000 }] },
    { cap: 'Still within 15″. Tap the back arrow at the top right.', screen: () => rcTilt('0°00′06″', '-0°00′04″', 1, 0), act: [{ tap: 'back' }] },
    { cap: 'Back in Sideshot', screen: () => sideshot({ pt: '0003', code: 'STN', sd: '5.707' }), act: [{ wait: 1200 }] }
  ];

  const ss3 = { pt: '0003', code: 'STN', sd: '5.707', ha: '22°29′58″', va: '90°11′37″' };
  F['site-backsight'] = [
    { cap: 'In Sideshot, tap the red ▶', screen: () => sideshot(ss3), act: [{ tap: 'menu' }] },
    { cap: 'Tap Setup', screen: () => ssMenu(ss3), act: [{ tap: 'setup' }] },
    { cap: 'Tap Backsight', screen: () => ssMenu(ss3, 1), act: [{ tap: 'backsight' }] },
    { cap: 'Tap the Point box under Occupation Point', screen: () => bsForm({ occ: '0001', az: 1, bs: '0°00′00″', end: XB }), act: [{ tap: 'occ' }] },
    { cap: 'Tap ⌫ to delete the 1, then type 2. It now reads 0002 (where you are now).', screen: () => kb('0001'), act: [{ type: '⌫2' }] },
    { cap: 'Tap the green ✓', screen: () => kb('0002'), act: [{ tap: 'ok' }] },
    { cap: 'Azimuth is showing. Tap the Azimuth button so it changes to Point.', screen: () => bsForm({ occ: '0002', az: 1, bs: '0°00′00″', end: XB }), act: [{ tap: 'bsmode' }] },
    { cap: 'Tap the Point box under Backsight Point', screen: () => bsForm({ occ: '0002', end: XB }), act: [{ tap: 'bs' }] },
    { cap: 'Type 0001 (the station you came from)', screen: () => kb(''), act: [{ type: '0001' }] },
    { cap: 'Tap the green ✓', screen: () => kb('0001'), act: [{ tap: 'ok' }] },
    { cap: 'Check the prism icon shows -30, then tap Next >>', screen: () => bsForm({ occ: '0002', bs: '0001', end: XB }), act: [{ tap: 'next' }] }
  ];

  const bsN2 = (o) => bsNormal(Object.assign({ occ: '0002', bs: '0001', az: '202°28′25″', ha: '22°30′03″', va: '90°11′39″', end: XB }, o));
  F['site-check'] = [
    { cap: 'Backsight: Normal. Occ 0002, BS 0001. The azimuth is worked out for you.', screen: () => bsN2({}), act: [{ wait: 1600 }] },
    { cap: 'Tick Meas Dist so it measures to the prism on 0001', screen: () => bsN2({}), act: [{ tap: 'measdist' }] },
    { cap: 'Sight the centre of the prism on 0001, then tap Set', screen: () => bsN2({ ha: '165°43′23″', va: '89°50′42″', md: 1 }), act: [{ tap: 'set' }] },
    { cap: 'Measuring…', screen: () => over(bsN2({ ha: '165°43′23″', va: '89°50′42″', md: 1 })), act: [{ wait: 1300 }] },
    { cap: 'The backsight results show. Tap ▼ on the scroll bar to go down the list.', screen: bsRes1, act: [{ wait: 800 }, { tap: 'down' }] },
    { cap: 'Read dNorth, dEast and dElev. Each must be 0.005 m (5 mm) or less.', screen: bsRes2, act: [{ wait: 3000 }] },
    { cap: 'Over 5 mm on any of them? Stop and call the PM. Don’t carry on.', screen: bsRes2, act: [{ wait: 2600 }] },
    { cap: '3, 2 and 4 mm: all within 5 mm. Tap ✕ to close.', screen: bsRes2, act: [{ tap: 'x' }] },
    { cap: 'Back in Sideshot on the new station', screen: () => sideshot({ pt: '0003', code: 'STN', ha: '0°00′01″', va: '89°51′08″' }), act: [{ wait: 1600 }] }
  ];

  F['site-carry'] = [
    ...prismShot('0003', false),
    ...detail('2000', '0004')
  ];

  window.FLOWS = F;
  window.flowTilt = tilt;

  /* Instrument face, keypad laid out as on the FX-103 */
  window.fxFace = function (inner) {
    const k = (main, sub, cls, key) => `<i class="${cls || ''}" data-key="${key || main}"><b>${main}</b>${sub ? `<small>${sub}</small>` : ''}</i>`;
    const keys = [k('ESC', '', 'dk'), k('★', '', 'dk'), k('☼', '', 'dk', 'light'), k('⏻', '', 'pwr', 'pwr'),
      k('TAB', '', 'dk'), k('7', 'ABC'), k('8', 'DEF'), k('9', 'GHI'),
      k('B.S.', '', 'dk'), k('4', 'JKL'), k('5', 'MNO'), k('6', 'PQR'),
      k('S.P.', '', 'dk'), k('1', 'STU'), k('2', 'VWX'), k('3', 'YZ!'),
      k('FUNC', '', 'fn'), k('0', '/&'), k('•', '*?$', '', '.'), k('±', '#%@'),
      '<i class="slot"></i>', '<i class="gap"></i>', k('<svg viewBox="0 0 20 20" width="1.1em" height="1.1em"><circle cx="10" cy="10" r="7" fill="none" stroke="#fff" stroke-width="1.6"/><path d="M10 3a7 7 0 0 1 0 14z" fill="#fff"/></svg>', '', 'dk', 'illum'), k('PRG', '', 'dk')].join('');
    return `<div class="fx">
      <div class="fx-lcd"><div class="mf">${inner}</div></div>
      <div class="fx-keys">${keys}
        <div class="fx-pad"><span>▲</span><span>◀</span><span>▶</span><span>▼</span></div>
        <div class="fx-side"><i class="al" data-key="α">α</i><i class="ent" data-key="ENT">ENT</i><i class="sh" data-key="SHIFT">SHIFT</i></div>
      </div>
      <div class="fx-tag">FX-103</div>
    </div>`;
  };

  const KEYNAME = { pwr: 'power key', light: 'light key ☼ (hold)', ENT: 'ENT key', PRG: 'PRG key', '★': '★ key' };
  const STYLUS = `<svg viewBox="0 0 40 120" aria-hidden="true"><path d="M20 0 L26 18 L26 112 Q20 120 14 112 L14 18 Z" fill="#ff6a1a"/><path d="M20 0 L23 9 L17 9 Z" fill="#7a2c06"/><rect x="14" y="70" width="12" height="40" rx="2" fill="#e85a10"/></svg>`;
  const ICON_PAUSE = '<svg viewBox="0 0 20 20"><rect x="4" y="3" width="4" height="14"/><rect x="12" y="3" width="4" height="14"/></svg>';
  const ICON_PLAY = '<svg viewBox="0 0 20 20"><path d="M5 3l12 7-12 7z"/></svg>';

  /* Flow player. opts: autoplay, autoAdvance() -> bool, onEnd, onNext, onPause, isLast */
  window.runFlow = function (host, name, opts = {}) {
    const frames = F[name];
    host.innerHTML = `<div class="flow"><div class="fxwrap"><div class="fxslot"></div><div class="pen">${STYLUS}</div><i class="ripple"></i>
        <div class="endcard" hidden><p>End of this walkthrough</p><div><button class="ec-replay">↺ Replay</button>${opts.isLast ? '' : '<button class="ec-next">Next step ›</button>'}</div></div></div>
      <div class="fcap" aria-live="polite"></div>
      <div class="fctl"><button class="fpp"></button><div class="fbar"><i></i></div><span class="fnum"></span></div>
      <details class="fsteps"><summary>Every tap in this step <small>(tap one to jump to it)</small></summary>
      <ol class="fchips">${frames.map((f, i) => `<li><button data-i="${i}"><span>${i + 1}</span>${f.cap}</button></li>`).join('')}</ol></details></div>`;
    const slot = host.querySelector('.fxslot'), wrap = host.querySelector('.fxwrap'), pen = host.querySelector('.pen'), rip = host.querySelector('.ripple');
    const cap = host.querySelector('.fcap'), bar = host.querySelector('.fbar i'), fnum = host.querySelector('.fnum'), pp = host.querySelector('.fpp'), endc = host.querySelector('.endcard');
    if (matchMedia('(min-width: 901px)').matches) host.querySelector('.fsteps').open = true;
    let i = 0, token = 0, playing = opts.autoplay !== false;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sleep = (ms, tk) => new Promise((res, rej) => setTimeout(() => tk === token ? res() : rej('stop'), reduce ? Math.min(ms, 500) : ms));
    const setPP = () => { pp.innerHTML = (playing ? ICON_PAUSE + '<span>Pause</span>' : ICON_PLAY + '<span>Play</span>'); pp.classList.toggle('paused', !playing); pp.setAttribute('aria-label', playing ? 'Pause this walkthrough' : 'Play this walkthrough'); };
    function place(el) { const a = wrap.getBoundingClientRect(), b = el.getBoundingClientRect(); return [b.left - a.left + b.width / 2, b.top - a.top + b.height / 2]; }
    function movePen(x, y) { pen.style.transform = `translate(${x - 4}px, ${y - 2}px) rotate(-28deg)`; pen.classList.add('on'); }
    async function press(el, tk, holdMs = 260) {
      const [x, y] = place(el); movePen(x, y); await sleep(520, tk);
      pen.classList.add('down'); el.classList.add('pressed'); rip.style.left = x + 'px'; rip.style.top = y + 'px'; rip.classList.remove('go'); void rip.offsetWidth; rip.classList.add('go');
      if (holdMs > 500) { el.style.setProperty('--hold', holdMs + 'ms'); el.classList.add('holding'); }
      await sleep(holdMs, tk); pen.classList.remove('down'); el.classList.remove('pressed', 'holding');
    }
    function draw(k) {
      const f = frames[k];
      endc.hidden = true;
      slot.innerHTML = fxFace(f.screen());
      cap.innerHTML = `<b>${k + 1}</b><span>${f.cap}</span>`;
      fnum.textContent = `${k + 1} / ${frames.length}`;
      bar.style.width = ((k + 1) / frames.length * 100) + '%';
      host.querySelectorAll('.fchips button').forEach((b, j) => { b.classList.toggle('now', j === k); b.classList.toggle('past', j < k); });
      const list = host.querySelector('.fchips'), chip = list.querySelector(`button[data-i="${k}"]`);
      if (chip) list.scrollTop = chip.parentElement.offsetTop - list.clientHeight / 2 + 20;
    }
    function keyLabel(k) { cap.querySelector('span').insertAdjacentHTML('beforeend', ` <i class="keytag">${KEYNAME[k] || k + ' key'}</i>`); }
    const vis = (el) => el && el.offsetParent;
    async function runFrame(k, tk) {
      draw(k);
      const f = frames[k];
      await sleep(650, tk);
      for (const a of f.act) {
        if (a.wait) await sleep(a.wait, tk);
        if (a.tap) {
          const el = slot.querySelector(`[data-t="${a.tap}"]`);
          if (el) await press(el, tk);
          await sleep(250, tk);
        }
        if (a.key || a.hold) {
          const k2 = a.key || a.hold, el = slot.querySelector(`[data-key="${k2}"]`);
          keyLabel(k2);
          if (vis(el)) await press(el, tk, a.hold ? a.ms : 260); else await sleep(a.hold ? a.ms : 700, tk);
          await sleep(300, tk);
        }
        if (a.keys) {
          keyLabel('number');
          const t = slot.querySelector(`[data-t="${a.into}"]`); let txt = '';
          for (const ch of a.keys) {
            const el = slot.querySelector(`[data-key="${ch}"]`);
            if (vis(el)) { const [x, y] = place(el); movePen(x, y); await sleep(260, tk); el.classList.add('pressed'); pen.classList.add('down'); await sleep(140, tk); el.classList.remove('pressed'); pen.classList.remove('down'); }
            txt += ch; if (t) { t.classList.remove('sel-txt'); t.textContent = txt; }
          }
          await sleep(350, tk);
        }
        if (a.type) {
          const t = slot.querySelector('.kbtxt');
          let txt = t ? t.textContent : '';
          if (t && t.dataset.sel === '1') { txt = ''; }
          for (const ch of a.type) {
            const key = slot.querySelector(`[data-k="${ch}"]`);
            if (key) { const [x, y] = place(key); movePen(x, y); await sleep(220, tk); key.classList.add('pressed'); pen.classList.add('down'); await sleep(120, tk); key.classList.remove('pressed'); pen.classList.remove('down'); }
            txt = ch === '⌫' ? txt.slice(0, -1) : txt + ch;
            if (t) { t.classList.remove('seltxt'); t.dataset.sel = '0'; t.innerHTML = txt.replace(/ /g, '&nbsp;') + '<i class="caret"></i>'; }
          }
          await sleep(350, tk);
        }
      }
      await sleep(700, tk);
    }
    function showEnd() { pen.classList.remove('on'); endc.hidden = false; playing = false; setPP(); }
    async function loop(from) {
      const tk = ++token; i = from; endc.hidden = true;
      try {
        while (i < frames.length) {
          if (!playing) { draw(i); return; }
          await runFrame(i, tk);
          if (i === frames.length - 1) break;
          i++;
        }
        if (opts.autoAdvance && opts.autoAdvance()) { opts.onEnd && opts.onEnd(); return; }
        showEnd();
      } catch (e) { /* stopped */ }
    }
    endc.querySelector('.ec-replay').onclick = () => { playing = true; setPP(); loop(0); };
    const nb = endc.querySelector('.ec-next'); if (nb) nb.onclick = () => opts.onNext && opts.onNext();
    host.querySelectorAll('.fchips button').forEach(b => b.onclick = () => { pen.classList.remove('on'); playing = true; setPP(); loop(+b.dataset.i); });
    pp.onclick = () => {
      if (!endc.hidden) { playing = true; setPP(); loop(0); return; }
      playing = !playing; setPP();
      if (playing) loop(i); else { token++; draw(i); opts.onPause && opts.onPause(); }
    };
    setPP();
    if (playing) loop(0); else draw(0);
    return {
      stop() { token++; },
      pause() { playing = false; token++; setPP(); draw(i); },
      play() { if (playing) return; playing = true; setPP(); loop(endc.hidden ? i : 0); },
      restart() { playing = true; setPP(); loop(0); }
    };
  };
})();
