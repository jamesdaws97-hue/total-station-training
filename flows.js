/* Screen walkthroughs: recreated Sokkia FX-103 / MAGNET Field pages, played like a video.
   Each flow is a list of frames: { cap, screen() -> html, act: [ {tap:selector} | {type:text, clear} | {key:name} | {wait:ms} ] }
   Tap targets carry data-t="name"; keyboard keys carry data-k="char". */
(function () {
  const X = '<span class="mf-x" data-t="x">✕</span>';
  const bar = (title, extra = '', tick = false) =>
    `<div class="mf-bar"><span class="mf-logo">M</span><span class="mf-title">${title}</span>${extra}${tick ? '<span class="mf-tick" data-t="ok">✓</span>' : ''}${X}</div>`;
  const icon = (t, label, glyph) => `<div class="mf-icon" data-t="${t}"><span class="g">${glyph}</span><span>${label}</span></div>`;

  const home = (job) => bar(job) + `<div class="mf-grid">
      ${icon('job', 'Job', '▤')}${icon('configure', 'Configure', '⚙')}${icon('exchange', 'Exchange', '⇄')}${icon('edit', 'Edit', '✎')}
      ${icon('calculate', 'Calculate', '∑')}${icon('map', 'Map', '◫')}${icon('setup', 'Setup', '⌖')}${icon('survey', 'Survey', '⊹')}
      ${icon('stake', 'Stake', '⚑')}${icon('apps', 'Apps', '▦')}</div>`;
  const jobMenu = (job) => bar(job) + `<div class="mf-grid">${icon('newjob', 'New Job', '✚')}${icon('open', 'Open Job', '▤')}${icon('del', 'Delete Job', '✖')}${icon('info', 'Job Info', 'ⓘ')}${icon('saveas', 'Save As', '⎘')}${icon('copy', 'Copy Job', '⧉')}</div>`;
  const setupMenu = (job) => bar(job) + `<div class="mf-grid">${icon('backsight', 'Backsight', '⌖')}${icon('resection', 'Resection', '△')}${icon('benchmark', 'Benchmark', '⊥')}${icon('refline', 'Ref. Line', '⟋')}${icon('refdir', 'Ref. Dir', '➚')}${icon('local', 'Localization', '⌗')}</div>`;
  const surveyMenu = (job) => bar(job) + `<div class="mf-grid">${icon('topo', 'Topo', '⊹')}${icon('xsec', 'X-Section', '⋔')}${icon('findstn', 'Find Station', '⌕')}${icon('tape', 'Tape Dim', '▭')}${icon('surface', 'Surface', '◠')}${icon('missing', 'Missing Line', '⟋')}${icon('setcol', 'Set Collection', '⋮')}${icon('scan', 'Image Scan', '▣')}</div>`;
  const newJob = (name, sel) => bar('New Job', '', true) + `<div class="mf-path">\\ROMDisk\\Program\\MAGNET Field\\Jobs</div>
      <div class="mf-form wide"><label>Name</label><span class="fld${sel ? ' sel-txt' : ''}" data-t="name">${name}</span>
      <label>Created by</label><span class="fld"></span><label>Comments</label><span class="fld tall"></span>
      <label>Current Date</label><span class="plain">3/12/2026 9:41 AM</span></div>
      <div class="mf-actions"><span class="mf-btn" data-t="browse">Browse</span><span class="mf-btn" data-t="next">Next &gt;&gt;</span></div>`;
  const busy = (title, msg) => bar(title) + `<div class="mf-busy"><i class="spin"></i>${msg}</div>`;
  const importStatus = () => bar('Import Status') + `<div class="mf-prog"><i></i></div><div class="mf-log">No layers imported.<br>105 codes imported.<br>1 Quick Codes group imported.</div><p class="mf-ok">Import successfully finished.</p>
      <div class="mf-actions center"><span class="mf-btn" data-t="close">Close</span></div>`;

  const KEYS = ['1234567890', 'QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
  const kb = (text, sugg = '') => `<div class="mf-bar kbbar"><span class="mf-logo">M</span><span class="kbtxt">${text}<i class="caret"></i></span><span class="mf-btn kbclr" data-t="clear">Clear</span><span class="mf-tick" data-t="ok">✓</span>${X}</div>
      ${sugg ? `<div class="kb-sugg">${sugg.split('|').map(s => `<span>${s}</span>`).join('')}</div>` : ''}
      <div class="kb">${KEYS.map((r, i) => `<div class="kr r${i}">${r.split('').map(c => `<i data-k="${c}">${c}</i>`).join('')}</div>`).join('')}
      <div class="kr"><i class="wide" data-k=" ">space</i><i data-k="⌫">⌫</i></div></div>`;
  const num = (text) => `<div class="mf-bar kbbar"><span class="mf-logo">M</span><span class="kbtxt">${text}<i class="caret"></i></span><span class="mf-btn kbclr" data-t="clear">Clear</span><span class="mf-tick" data-t="ok">✓</span>${X}</div>
      <div class="np">${['7', '8', '9', '⌫', '4', '5', '6', '→', '1', '2', '3', '←', '0', '.', '-', '+'].map(c => `<i data-k="${c}">${c}</i>`).join('')}</div>`;

  const bsForm = (o) => bar('Backsight', '<span class="mf-chip">EDM</span>') + `<fieldset><legend>Occupation Point</legend>
      <div class="mf-form"><label>Point</label><span class="fld" data-t="occ">${o.occ || ''}</span><em class="ib">▦</em><label>HI</label><span class="fld" data-t="hi">0.000</span><em>m</em><label>Scale</label><span class="fld">1.000000000000</span><em></em></div></fieldset>
      <fieldset><legend>Backsight Point</legend><div class="mf-form"><label><span class="mf-btn" data-t="bsmode">${o.az ? 'Azimuth' : 'Point'}</span></label><span class="fld" data-t="bs">${o.bs || ''}</span><em class="ib">▦</em><label>Ht</label><span class="fld" data-t="ht">0.000</span><em>m</em></div></fieldset>
      <div class="mf-actions"><span class="mf-btn">☐ Observation info</span><span class="mf-btn" data-t="next">Next &gt;&gt;</span></div>`;
  const warn = () => bar('Warning') + `<div class="mf-warn"><span class="tri">!</span>Occupation point not found</div>
      <div class="mf-actions spread"><span class="mf-btn" data-t="close">Close</span><span class="mf-btn" data-t="next">Next &gt;&gt;</span></div>`;
  const addPoint = (o) => bar('Add Point', '', true) + `<div class="mf-tabs"><span class="on">Point</span><span>Layer</span><span>Photo</span></div>
      <div class="mf-form"><label>Point</label><span class="fld">${o.pt}</span><em></em><label>Code</label><span class="fld sel" data-t="code">${o.code || ''}</span><em></em>
      <label>North</label><span class="fld" data-t="n">${o.n || '0.000'}</span><em></em><label>East</label><span class="fld" data-t="e">${o.e || '0.000'}</span><em></em><label>Elev</label><span class="fld" data-t="z">${o.z || '0.000'}</span><em></em></div>`;
  const bsNormal = (o) => bar('Backsight: Normal ▾', '<span class="mf-chip">EDM</span>') + `<div class="mf-tools"><span class="mf-btn">▶</span><span class="mf-btn">⊗</span></div><div class="mf-kv">
      <span>Occ</span><b>${o.occ}</b><span>BS</span><b>${o.bs || ''}</b><span>Azimuth</span><b>${o.az}</b><span>Set Circle to</span><b>0°00′00″</b></div>
      <div class="mf-angles"><span>HA: ${o.ha}</span><span>VA: ${o.va}</span></div>
      <div class="mf-actions"><span class="mf-btn" data-t="measdist">${o.md ? '☑' : '☐'} Meas Dist</span><span class="mf-btn${o.check ? '' : ' dim'}" data-t="check">Check</span><span class="mf-btn" data-t="set">Set</span></div>`;
  const bsSummary = () => bar('Backsight', '', true) + `<div class="mf-kv"><span>Occupation Point</span><b>0001</b><span>Backsight Point</span><b></b><span>Azimuth</span><b>0°00′00″</b><span>HR</span><b>0.000 m</b><span>HA</span><b>0°00′00″</b><span>VA</span><b>88°41′24″</b><span>Local Time</span><b>2026-12-03</b></div>`;
  const bsResults = () => bar('Backsight', '<span class="mf-chip">EDM</span>') + `<div class="mf-kv res">
      <span>VA Error</span><b>0°02′38″</b><span>SD Error</span><b>0.021 m</b><span class="hl">HD Error</span><b class="hl">0.021 m</b><span class="hl">VD Error</span><b class="hl">0.004 m</b>
      <span>dNorth</span><b>0.019 m</b><span>dEast</span><b>0.008 m</b><span>dElev</span><b>0.004 m</b><span>North</span><b>999.981</b><span>East</span><b>1999.992</b><span>Elevation</span><b>499.996</b></div>`;
  const sideshot = (o) => bar('Sideshot - Direct ▾', '<span class="mf-chip">EDM</span>') + `<div class="mf-tools"><span class="mf-btn" data-t="menu">▶</span><span class="mf-btn">⊗</span></div>
      <div class="mf-form"><label>Point</label><span class="fld" data-t="pt">${o.pt}</span><em></em><label>Code</label><span class="fld sel" data-t="code">${o.code}</span><em></em><label>Ht</label><span class="fld">0.000</span><em>m</em></div>
      <div class="mf-meas">Measure FS Direct${o.sd ? `<br>SD: ${o.sd}` : ''}</div>
      <div class="mf-angles"><span>HA: ${o.ha || '356°42′58″'}</span><span>VA: ${o.va || '88°35′40″'}</span></div>`;
  const menu = (o) => sideshot(o) + `<div class="mf-menu"><span>Measure ›</span><span class="${o.hl === 'setup' ? 'on' : ''}" data-t="setup">Setup ›</span><span>Edit Points</span><span>Inverse</span><span data-t="tilt">Tilt</span><span>Manual Entry</span><span>Raw Data</span><span>Quick Codes ›</span><span>Help</span></div>
      ${o.hl === 'setup' ? `<div class="mf-sub"><span>Reference CL</span><span data-t="backsight">Backsight</span><span>Data Output Config</span><span>PTL Mode</span><span>Display Coords</span><span>Grid Lines</span></div>` : ''}`;
  const tilt = (x, y, bx, by) => bar('Tilt') + `<div class="tilt"><div class="tilt-vals"><div><b>X</b> <span class="tx">${x}</span></div><div><b>Y</b> <span class="ty">${y}</span></div></div>
      <div class="tilt-ring"><i class="cross"></i><i class="bub" style="transform:translate(${bx}px,${by}px)"></i><b class="tilt-h"><i style="transform:translateX(${bx}px)"></i></b></div>
      <div class="tilt-bar"><i style="transform:translateY(${by}px)"></i></div></div><div class="mf-foot"><span>TLT_OFS</span><span data-t="back">BACK</span></div>`;
  const splash = () => `<div class="splash"><b>SOKKIA</b><small>Starting…</small></div>`;
  const mfSplash = () => `<div class="splash mf"><b>◈ Field</b><small>MAGNET</small></div>`;
  const off = () => `<div class="lcd-off"></div>`;

  const J0 = 'FINN PRACTICE4', J = '95248 SAMPLE';
  const F = {};

  F['power-on'] = [
    { cap: 'Press the green power key', screen: off, act: [{ key: 'pwr' }] },
    { cap: 'The Sokkia screen shows while it starts', screen: splash, act: [{ wait: 1800 }] },
    { cap: 'It opens the tilt screen. **** means it’s not level yet. You need X and Y within 15″.', screen: () => tilt('****', '****', 28, 22), act: [{ wait: 1800 }] }
  ];

  F['level-check'] = [
    { cap: 'X 0′24″ is still too much. Touch up screws 1 and 2.', screen: () => tilt('0′24″', '0′02″', 2, 0), act: [{ wait: 1800 }] },
    { cap: 'X 0′08″, Y 0′02″: both within 15″. It’s level.', screen: () => tilt('0′08″', '0′02″', 1, 0), act: [{ wait: 1600 }] },
    { cap: 'Tap BACK to close the tilt screen', screen: () => tilt('0′08″', '0′02″', 1, 0), act: [{ tap: 'back' }] },
    { cap: 'MAGNET Field loads', screen: mfSplash, act: [{ wait: 1800 }] },
    { cap: 'The home screen opens with the last job at the top', screen: () => home(J0), act: [{ wait: 1600 }] }
  ];

  F['job-new'] = [
    { cap: 'Home screen: tap Job', screen: () => home(J0), act: [{ tap: 'job' }] },
    { cap: 'Tap New Job', screen: () => jobMenu(J0), act: [{ tap: 'newjob' }] },
    { cap: 'The last job name is filled in. Tap the Name box.', screen: () => newJob(J0, true), act: [{ tap: 'name' }] },
    { cap: 'Tap Clear, then type the job number and name', screen: () => kb(J0), act: [{ tap: 'clear', set: '' }, { type: J }] },
    { cap: 'Tap ✓ to accept the name', screen: () => kb(J), act: [{ tap: 'ok' }] },
    { cap: 'Check the name, then tap the green ✓ to create the job', screen: () => newJob(J), act: [{ tap: 'ok' }] },
    { cap: 'Creating job… wait for it', screen: () => busy('New Job', 'Creating job…'), act: [{ wait: 1500 }] },
    { cap: 'Codes are imported. Tap Close.', screen: importStatus, act: [{ tap: 'close' }] },
    { cap: 'Opening job…', screen: () => busy('Import Status', 'Opening job…'), act: [{ wait: 1300 }] },
    { cap: 'Done. The new job name shows at the top.', screen: () => home(J), act: [{ wait: 1600 }] }
  ];

  F['job-station'] = [
    { cap: 'Home screen: tap Setup', screen: () => home(J), act: [{ tap: 'setup' }] },
    { cap: 'Tap Backsight', screen: () => setupMenu(J), act: [{ tap: 'backsight' }] },
    { cap: 'Tap the Occupation Point box', screen: () => bsForm({}), act: [{ tap: 'occ' }] },
    { cap: 'Type the station number, 0001', screen: () => kb(''), act: [{ type: '0001' }] },
    { cap: 'Tap ✓', screen: () => kb('0001'), act: [{ tap: 'ok' }] },
    { cap: 'First setup, no second point yet: tap Point under Backsight Point', screen: () => bsForm({ occ: '0001' }), act: [{ tap: 'bsmode' }] },
    { cap: 'It changes to Azimuth, set to 0°00′00″. Tap Next.', screen: () => bsForm({ occ: '0001', az: 1, bs: '0°00′00″' }), act: [{ tap: 'next' }] },
    { cap: 'New point, so it’s not found. Tap Next to add it.', screen: warn, act: [{ tap: 'next' }] },
    { cap: 'Add Point: tap the Code box', screen: () => addPoint({ pt: '0001' }), act: [{ tap: 'code' }] },
    { cap: 'Type STN (station)', screen: () => kb('', 'S|ST|STN'), act: [{ type: 'STN' }] },
    { cap: 'Tap ✓', screen: () => kb('STN', 'S|ST|STN'), act: [{ tap: 'ok' }] },
    { cap: 'Tap North and enter 1000', screen: () => addPoint({ pt: '0001', code: 'STN' }), act: [{ tap: 'n' }] },
    { cap: 'Type 1000, then ✓', screen: () => num('0.000'), act: [{ tap: 'clear', set: '' }, { type: '1000' }, { tap: 'ok' }] },
    { cap: 'Tap East and enter 2000', screen: () => addPoint({ pt: '0001', code: 'STN', n: '1000.000' }), act: [{ tap: 'e' }] },
    { cap: 'Type 2000, then ✓', screen: () => num('0.000'), act: [{ tap: 'clear', set: '' }, { type: '2000' }, { tap: 'ok' }] },
    { cap: 'Tap Elev and enter 500', screen: () => addPoint({ pt: '0001', code: 'STN', n: '1000.000', e: '2000.000' }), act: [{ tap: 'z' }] },
    { cap: 'Type 500, then ✓', screen: () => num('0.000'), act: [{ tap: 'clear', set: '' }, { type: '500' }, { tap: 'ok' }] },
    { cap: 'Check the point, then tap the green ✓ to save it', screen: () => addPoint({ pt: '0001', code: 'STN', n: '1000.000', e: '2000.000', z: '500.000' }), act: [{ tap: 'ok' }] }
  ];

  F['job-backsight'] = [
    { cap: 'Backsight: Normal. Check Occ 0001 and Azimuth 0°00′00″.', screen: () => bsNormal({ occ: '0001', az: '0°00′00″', ha: '356°29′46″', va: '88°36′30″', md: 1 }), act: [{ wait: 1800 }] },
    { cap: 'Sight your backsight direction, then tap Set', screen: () => bsNormal({ occ: '0001', az: '0°00′00″', ha: '356°29′46″', va: '88°36′30″', md: 1 }), act: [{ tap: 'set' }] },
    { cap: 'Summary of the setup. Check it, then tap ✓.', screen: bsSummary, act: [{ wait: 1200 }, { tap: 'ok' }] },
    { cap: 'Back on the home screen. Setup is done.', screen: () => home(J), act: [{ wait: 1500 }] }
  ];

  F['shoot-topo'] = [
    { cap: 'Home screen: tap Survey', screen: () => home(J), act: [{ tap: 'survey' }] },
    { cap: 'Tap Topo', screen: () => surveyMenu(J), act: [{ tap: 'topo' }] },
    { cap: 'Sideshot - Direct opens. This is where you measure.', screen: () => sideshot({ pt: '1000', code: '' }), act: [{ wait: 1800 }] }
  ];

  F['shoot-measure'] = [
    { cap: 'Tap the Point box to set the point number', screen: () => sideshot({ pt: '1000', code: '' }), act: [{ tap: 'pt' }] },
    { cap: 'Type the number, then ✓', screen: () => kb(''), act: [{ type: '1050' }, { tap: 'ok' }] },
    { cap: 'Tap the Code box', screen: () => sideshot({ pt: '1050', code: '' }), act: [{ tap: 'code' }] },
    { cap: 'Type the code (W for wall), then ✓', screen: () => kb('', 'W|W1|W 10425|W 1062'), act: [{ type: 'W' }, { tap: 'ok' }] },
    { cap: 'Check the height, sight the prism, then press ENT to measure', screen: () => sideshot({ pt: '1050', code: 'W' }), act: [{ key: 'ENT' }] },
    { cap: 'Measuring…', screen: () => busy('Sideshot - Direct', 'Measuring…'), act: [{ wait: 1200 }] },
    { cap: 'Stored. The point number counts up for the next shot.', screen: () => sideshot({ pt: '1051', code: 'W', sd: '5.707', ha: '22°30′02″', va: '90°11′37″' }), act: [{ wait: 1800 }] }
  ];

  F['shoot-next'] = [
    { cap: 'Tap the Point box and type the next station number, 0002', screen: () => sideshot({ pt: '1051', code: 'W' }), act: [{ tap: 'pt' }] },
    { cap: 'Type 0002, then ✓', screen: () => kb(''), act: [{ type: '0002' }, { tap: 'ok' }] },
    { cap: 'Tap the Code box', screen: () => sideshot({ pt: '0002', code: 'W' }), act: [{ tap: 'code' }] },
    { cap: 'Type STN, then ✓', screen: () => kb('', 'S|ST|STN'), act: [{ type: 'STN' }, { tap: 'ok' }] },
    { cap: 'Sight the centre of the prism carefully, then press ENT', screen: () => sideshot({ pt: '0002', code: 'STN' }), act: [{ key: 'ENT' }] },
    { cap: 'Stored 0002. Don’t touch that prism tripod now.', screen: () => sideshot({ pt: '0003', code: 'STN', sd: '25.762', ha: '202°28′25″', va: '89°45′12″' }), act: [{ wait: 1800 }] }
  ];

  F['move-relevel'] = [
    { cap: 'In Topo, tap ▶ to open the menu', screen: () => sideshot({ pt: '0003', code: 'STN' }), act: [{ tap: 'menu' }] },
    { cap: 'Tap Tilt', screen: () => menu({ pt: '0003', code: 'STN' }), act: [{ tap: 'tilt' }] },
    { cap: 'Y -0′38″ is outside 15″. Touch up the footscrews.', screen: () => tilt('0′11″', '-0′38″', 3, -6), act: [{ wait: 1800 }] },
    { cap: 'Both within 15″. Level. Tap BACK.', screen: () => tilt('0′01″', '0′02″', 0, 0), act: [{ tap: 'back' }] }
  ];

  F['site-backsight'] = [
    { cap: 'In Topo, tap ▶ to open the menu', screen: () => sideshot({ pt: '0003', code: 'STN' }), act: [{ tap: 'menu' }] },
    { cap: 'Tap Setup', screen: () => menu({ pt: '0003', code: 'STN' }), act: [{ tap: 'setup' }] },
    { cap: 'Tap Backsight', screen: () => menu({ pt: '0003', code: 'STN', hl: 'setup' }), act: [{ tap: 'backsight' }] },
    { cap: 'Tap the Occupation Point box', screen: () => bsForm({ occ: '0001', az: 1, bs: '0°00′00″' }), act: [{ tap: 'occ' }] },
    { cap: 'Clear it and type 0002 (where you are now), then ✓', screen: () => kb('0001'), act: [{ tap: 'clear', set: '' }, { type: '0002' }, { tap: 'ok' }] },
    { cap: 'Azimuth is showing. Tap it so it changes back to Point.', screen: () => bsForm({ occ: '0002', az: 1, bs: '0°00′00″' }), act: [{ tap: 'bsmode' }] },
    { cap: 'Tap the Backsight Point box', screen: () => bsForm({ occ: '0002' }), act: [{ tap: 'bs' }] },
    { cap: 'Type 0001 (where you came from), then ✓', screen: () => kb(''), act: [{ type: '0001' }, { tap: 'ok' }] },
    { cap: 'Check HI and Ht, then tap Next', screen: () => bsForm({ occ: '0002', bs: '0001' }), act: [{ tap: 'next' }] }
  ];

  F['site-check'] = [
    { cap: 'Backsight: Normal. Occ 0002, BS 0001. The azimuth is worked out for you.', screen: () => bsNormal({ occ: '0002', bs: '0001', az: '202°28′25″', ha: '22°30′03″', va: '90°11′39″' }), act: [{ wait: 1600 }] },
    { cap: 'Tick Meas Dist so it measures the distance too', screen: () => bsNormal({ occ: '0002', bs: '0001', az: '202°28′25″', ha: '22°30′03″', va: '90°11′39″' }), act: [{ tap: 'measdist' }] },
    { cap: 'Sight the prism on 0001, then tap Check', screen: () => bsNormal({ occ: '0002', bs: '0001', az: '202°28′25″', ha: '165°43′23″', va: '89°50′42″', md: 1, check: 1 }), act: [{ tap: 'check' }] },
    { cap: 'Measuring…', screen: () => busy('Backsight', 'Measuring…'), act: [{ wait: 1200 }] },
    { cap: 'Read HD Error and VD Error. Example values only.', screen: bsResults, act: [{ wait: 2600 }] },
    { cap: 'Within tolerance? Tap ✕ to close the results.', screen: bsResults, act: [{ tap: 'x' }] },
    { cap: 'Now tap Set', screen: () => bsNormal({ occ: '0002', bs: '0001', az: '202°28′25″', ha: '165°43′23″', va: '89°50′42″', md: 1, check: 1 }), act: [{ tap: 'set' }] },
    { cap: 'Set. You’re back in Topo on the new station.', screen: () => sideshot({ pt: '0003', code: 'STN', ha: '202°28′25″' }), act: [{ wait: 1600 }] }
  ];

  F['site-carry'] = [
    { cap: 'Tap Code and pick the code for the next point', screen: () => sideshot({ pt: '0003', code: 'STN' }), act: [{ tap: 'code' }] },
    { cap: 'Type the code, then ✓', screen: () => kb('', 'W|W1|W 10425'), act: [{ type: 'W' }, { tap: 'ok' }] },
    { cap: 'Sight the prism and press ENT', screen: () => sideshot({ pt: '0003', code: 'W' }), act: [{ key: 'ENT' }] },
    { cap: 'Stored. Keep going: check point, code and height each time.', screen: () => sideshot({ pt: '0004', code: 'W', sd: '8.214', ha: '41°12′09″', va: '90°02′51″' }), act: [{ wait: 1800 }] }
  ];

  window.FLOWS = F;
  window.flowTilt = tilt;

  /* Instrument face with keypad keys tagged for presses */
  window.fxFace = function (inner) {
    const keys = [['ESC'], ['★'], ['⟳'], ['⏻', 'pwr'], ['TAB'], ['7'], ['8'], ['9'], ['B.S.'], ['4'], ['5'], ['6'], ['S.P.'], ['1'], ['2'], ['3'], ['FUNC', 'fn'], ['0'], ['.'], ['±'], ['', 'gap'], ['', 'gap'], ['⊙'], ['PRG']];
    return `<div class="fx">
      <div class="fx-lcd"><div class="mf">${inner}</div></div>
      <div class="fx-keys">${keys.map(([k, c]) => `<i class="${c || ''}" data-key="${c === 'pwr' ? 'pwr' : k}">${k}</i>`).join('')}
        <div class="fx-pad"><span>▲</span><span>◀</span><span>▶</span><span>▼</span></div>
        <div class="fx-side"><i class="ent" data-key="ENT">ENT</i><i class="al">α</i><i class="sh">SHFT</i></div>
      </div>
      <div class="fx-tag">FX-103</div>
    </div>`;
  };

  /* Flow player */
  const STYLUS = `<svg viewBox="0 0 40 120" aria-hidden="true"><path d="M20 0 L26 18 L26 112 Q20 120 14 112 L14 18 Z" fill="#ff6a1a"/><path d="M20 0 L23 9 L17 9 Z" fill="#7a2c06"/><rect x="14" y="70" width="12" height="40" rx="2" fill="#e85a10"/></svg>`;
  window.runFlow = function (host, name, opts = {}) {
    const frames = F[name];
    host.innerHTML = `<div class="flow"><div class="fxwrap"><div class="fxslot"></div><div class="pen">${STYLUS}</div><i class="ripple"></i></div>
      <div class="fcap" aria-live="polite"></div>
      <div class="fctl"><button class="fpp" aria-label="Pause walkthrough"></button><div class="fbar"><i></i></div><span class="fnum"></span></div>
      <ol class="fchips">${frames.map((f, i) => `<li><button data-i="${i}"><span>${i + 1}</span>${f.cap}</button></li>`).join('')}</ol></div>`;
    const slot = host.querySelector('.fxslot'), wrap = host.querySelector('.fxwrap'), pen = host.querySelector('.pen'), rip = host.querySelector('.ripple');
    const cap = host.querySelector('.fcap'), bar = host.querySelector('.fbar i'), fnum = host.querySelector('.fnum'), pp = host.querySelector('.fpp');
    let i = 0, token = 0, playing = opts.autoplay !== false, done = false;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sleep = (ms, tk) => new Promise((res, rej) => setTimeout(() => tk === token ? res() : rej('stop'), reduce ? Math.min(ms, 400) : ms));
    const setPP = () => { pp.innerHTML = playing ? '<svg viewBox="0 0 20 20"><rect x="4" y="3" width="4" height="14"/><rect x="12" y="3" width="4" height="14"/></svg>' : '<svg viewBox="0 0 20 20"><path d="M5 3l12 7-12 7z"/></svg>'; pp.setAttribute('aria-label', playing ? 'Pause walkthrough' : 'Play walkthrough'); };
    function place(el) {
      const a = wrap.getBoundingClientRect(), b = el.getBoundingClientRect();
      return [b.left - a.left + b.width / 2, b.top - a.top + b.height / 2];
    }
    function movePen(x, y) { pen.style.transform = `translate(${x - 4}px, ${y - 2}px) rotate(-28deg)`; pen.classList.add('on'); }
    async function press(el, tk) {
      const [x, y] = place(el); movePen(x, y); await sleep(520, tk);
      pen.classList.add('down'); el.classList.add('pressed'); rip.style.left = x + 'px'; rip.style.top = y + 'px'; rip.classList.remove('go'); void rip.offsetWidth; rip.classList.add('go');
      await sleep(260, tk); pen.classList.remove('down'); el.classList.remove('pressed');
    }
    function draw(k) {
      const f = frames[k];
      slot.innerHTML = fxFace(f.screen());
      cap.innerHTML = `<b>${k + 1}</b>${f.cap}`;
      fnum.textContent = `${k + 1} / ${frames.length}`;
      bar.style.width = ((k + 1) / frames.length * 100) + '%';
      host.querySelectorAll('.fchips button').forEach((b, j) => { b.classList.toggle('now', j === k); b.classList.toggle('past', j < k); });
      const chip = host.querySelector(`.fchips button[data-i="${k}"]`); if (chip && chip.scrollIntoView && opts.scrollChips !== false) chip.parentElement.parentElement.scrollTop = chip.parentElement.offsetTop - 60;
    }
    async function runFrame(k, tk) {
      draw(k);
      const f = frames[k];
      await sleep(650, tk);
      for (const a of f.act) {
        if (a.wait) await sleep(a.wait, tk);
        if (a.tap) {
          const el = slot.querySelector(`[data-t="${a.tap}"]`);
          if (el) await press(el, tk);
          if (a.set !== undefined) { const t = slot.querySelector('.kbtxt'); if (t) t.innerHTML = a.set + '<i class="caret"></i>'; }
          await sleep(250, tk);
        }
        if (a.key) {
          const el = slot.querySelector(`[data-key="${a.key}"]`);
          if (el && el.offsetParent) await press(el, tk);
          else { cap.innerHTML += ` <span class="keytag">${a.key === 'pwr' ? 'power key' : a.key + ' key'}</span>`; await sleep(700, tk); }
          await sleep(300, tk);
        }
        if (a.type) {
          const t = slot.querySelector('.kbtxt');
          let txt = t ? t.textContent : '';
          for (const ch of a.type) {
            const key = slot.querySelector(`[data-k="${ch === ' ' ? ' ' : ch}"]`);
            if (key) { const [x, y] = place(key); movePen(x, y); await sleep(200, tk); key.classList.add('pressed'); pen.classList.add('down'); await sleep(110, tk); key.classList.remove('pressed'); pen.classList.remove('down'); }
            txt += ch; if (t) t.innerHTML = txt.replace(/ /g, '&nbsp;') + '<i class="caret"></i>';
          }
          await sleep(350, tk);
        }
      }
      await sleep(700, tk);
    }
    async function loop(from) {
      const tk = ++token; i = from;
      try {
        while (i < frames.length) {
          if (!playing) { draw(i); return; }
          await runFrame(i, tk);
          if (i === frames.length - 1) break;
          i++;
        }
        if (!done) { done = true; opts.onEnd && opts.onEnd(); }
        await sleep(1500, tk);
        if (opts.loop !== false && playing) loop(0);
      } catch (e) { /* stopped */ }
    }
    host.querySelectorAll('.fchips button').forEach(b => b.onclick = () => { i = +b.dataset.i; pen.classList.remove('on'); if (playing) loop(i); else { token++; draw(i); } });
    pp.onclick = () => { playing = !playing; setPP(); if (playing) loop(i); else { token++; draw(i); } };
    setPP();
    if (playing) loop(0); else draw(0);
    return {
      stop() { token++; },
      pause() { playing = false; token++; setPP(); draw(i); },
      play() { if (playing) return; playing = true; setPP(); loop(i); },
      restart() { playing = true; done = false; setPP(); loop(0); }
    };
  };
})();
