/* Recreated Sokkia FX-103 / MAGNET Field screens. Each entry: caption + html.
   Elements with class "tap" get the pulsing "tap here" ring. */
(function () {
  const bar = (title, extra = '') =>
    `<div class="mf-bar"><span class="mf-logo">M</span><span class="mf-title">${title}</span>${extra}<span class="mf-x">✕</span></div>`;
  const icon = (label, glyph, tap) =>
    `<div class="mf-icon${tap ? ' tap' : ''}"><span class="g">${glyph}</span><span>${label}</span></div>`;
  const tilt = (x, y, bx, by) => `
    ${bar('Tilt')}
    <div class="tilt">
      <div class="tilt-vals"><div><b>X</b> ${x}</div><div><b>Y</b> ${y}</div></div>
      <div class="tilt-ring"><i class="cross"></i><i class="bub" style="transform:translate(${bx}px,${by}px)"></i><b class="tilt-h"><i style="transform:translateX(${bx}px)"></i></b></div>
      <div class="tilt-bar"><i style="transform:translateY(${by}px)"></i></div>
    </div>
    <div class="mf-foot"><span>TLT_OFS</span><span>BACK</span></div>`;
  const homeIcons = (tap) => `
    <div class="mf-grid">
      ${icon('Job', '▤', tap === 'job')}${icon('Configure', '⚙', 0)}${icon('Exchange', '⇄', 0)}${icon('Edit', '✎', 0)}
      ${icon('Calculate', '∑', 0)}${icon('Map', '◫', 0)}${icon('Setup', '⌖', tap === 'setup')}${icon('Survey', '⊹', tap === 'survey')}
      ${icon('Stake', '⚑', 0)}${icon('Apps', '▦', 0)}
    </div>`;
  const sideshot = (pt, code, ha, va, extra = '') => `
    ${bar('Sideshot - Direct ▾', '<span class="mf-chip">EDM</span>')}
    <div class="mf-tools"><span class="mf-btn${extra === 'menu' ? ' tap' : ''}">▶</span><span class="mf-btn">⊗</span></div>
    <div class="mf-form">
      <label>Point</label><span class="fld">${pt}</span>
      <label>Code</label><span class="fld sel">${code}</span>
      <label>Ht</label><span class="fld">0.000</span><em>m</em>
    </div>
    <div class="mf-meas">Measure FS Direct</div>
    <div class="mf-angles"><span>HA: ${ha}</span><span>VA: ${va}</span></div>
    <div class="mf-actions low"><span class="mf-btn big${extra === 'meas' ? ' tap' : ''}">◉ Meas</span></div>`;

  const MENU = (hi) => `<div class="mf-menu"><span>Measure ›</span><span class="${hi === 'setup' ? 'on tap' : ''}">Setup ›</span><span>Edit Points</span><span>Inverse</span><span class="${hi === 'tilt' ? 'tap' : ''}">Tilt</span><span>Manual Entry</span><span>Raw Data</span><span>Quick Codes ›</span><span>Help</span></div>`;
  const bsForm = (occ, bsLabel, bsVal, tapLabel) => bar('Backsight', '<span class="mf-chip">EDM</span>') + `<fieldset><legend>Occupation Point</legend>
        <div class="mf-form"><label>Point</label><span class="fld${tapLabel ? '' : ' tap'}">${occ}</span><label>HI</label><span class="fld">0.000</span><em>m</em><label>Scale</label><span class="fld">1.000000000000</span></div></fieldset>
        <fieldset><legend>Backsight Point</legend><div class="mf-form"><label><span class="mf-btn${tapLabel ? ' tap' : ''}">${bsLabel}</span></label><span class="fld${tapLabel ? ' tap' : ' tap'}">${bsVal}</span><label>Ht</label><span class="fld">0.000</span><em>m</em></div></fieldset>
        <div class="mf-actions"><span class="mf-btn">☐ Observation info</span><span class="mf-btn tap">Next &gt;&gt;</span></div>`;
  window.SCREENS = {
    'boot': { caption: 'Power on. The Sokkia splash shows while it starts.',
      html: `<div class="splash"><b>SOKKIA</b><small>Starting…</small></div>` },
    'tilt-out': { caption: 'Tilt screen: **** means it’s still out of range.', html: tilt('****', '****', 28, 22) },
    'tilt-mid': { caption: 'Getting closer: 4′01″. Keep working the footscrews.', html: tilt('****', '4′01″', 14, 10) },
    'tilt-ok': { caption: 'Level: X 0′24″, Y 0′02″. Both close to zero.', html: tilt('0′24″', '0′02″', 1, 0) },
    'mfield': { caption: 'MAGNET Field loads after you close the tilt screen.',
      html: `<div class="splash mf"><b>◈ Field</b><small>MAGNET</small></div>` },
    'home': { caption: 'MAGNET Field home screen.', html: bar('FINN PRACTICE4') + homeIcons() },
    'home-job': { caption: 'Tap Job.', html: bar('FINN PRACTICE4') + homeIcons('job') },
    'job-menu': { caption: 'Tap New Job.',
      html: bar('Job') + `<div class="mf-grid">${icon('New Job', '✚', 1)}${icon('Open Job', '▤', 0)}${icon('Delete Job', '✖', 0)}${icon('Job Info', 'ⓘ', 0)}${icon('Save As', '⎘', 0)}${icon('Copy Job', '⧉', 0)}</div>` },
    'new-job': { caption: 'Type the job name, then Next.',
      html: bar('New Job') + `<div class="mf-path">\\ROM\\MAGNET Field\\Jobs</div>
        <div class="mf-form wide"><label>Name</label><span class="fld tap">95248 SAMPLE</span>
        <label>Created by</label><span class="fld"></span><label>Comments</label><span class="fld tall"></span></div>
        <div class="mf-actions"><span class="mf-btn">Browse</span><span class="mf-btn tap">Next &gt;&gt;</span></div>` },
    'home-new': { caption: 'Job created. Its name shows at the top.', html: bar('95248 SAMPLE') + homeIcons() },
    'home-setup': { caption: 'Tap Setup, then Backsight.', html: bar('95248 SAMPLE') + homeIcons('setup') },
    'occ-warning': { caption: 'New point? You’ll get this warning. Tap to add the point.',
      html: bar('Warning') + `<div class="mf-warn"><span class="tri">!</span>Occupation point not found.</div>
        <div class="mf-actions"><span class="mf-btn">Close</span><span class="mf-btn tap">Add &gt;&gt;</span></div>` },
    'add-point': { caption: 'Add Point: code STN and the start coordinates.',
      html: bar('Add Point', '<span class="mf-chip">✓</span>') + `<div class="mf-tabs"><span class="on">Point</span><span>Layer</span><span>Photo</span></div>
        <div class="mf-form"><label>Point</label><span class="fld">0001</span><label>Code</label><span class="fld sel">STN</span>
        <label>North</label><span class="fld tap">1000.000</span><label>East</label><span class="fld tap">2000.000</span>
        <label>Elev</label><span class="fld">500.000</span></div>` },
    'bs-first': { caption: 'Sight your backsight direction, then tap Set.',
      html: bar('Backsight: Normal ▾', '<span class="mf-chip">EDM</span>') + `<div class="mf-kv">
        <span>Occ</span><b>0001</b><span>BS</span><b>(none)</b><span>Azimuth</span><b>0°00′00″</b><span>Set Circle to</span><b>0°00′00″</b></div>
        <div class="mf-angles"><span>HA: 356°29′46″</span><span>VA: 88°36′30″</span></div>
        <div class="mf-actions"><span class="mf-btn">☑ Meas Dist</span><span class="mf-btn dim">Check</span><span class="mf-btn tap">Set</span></div>` },
    'bs-summary': { caption: 'Summary of the setup. Check it and accept.',
      html: bar('Backsight') + `<div class="mf-kv"><span>Occupation Point</span><b>0001</b><span>Backsight Point</span><b>(none)</b>
        <span>Azimuth</span><b>0°00′00″</b><span>HI</span><b>0.000 m</b><span>HA</span><b>0°00′00″</b></div>` },
    'home-survey': { caption: 'Tap Survey.', html: bar('95248 SAMPLE') + homeIcons('survey') },
    'survey-menu': { caption: 'Tap Topo.',
      html: bar('95248 SAMPLE') + `<div class="mf-grid">${icon('Topo', '⊹', 1)}${icon('X-Section', '⋔', 0)}${icon('Find Station', '⌕', 0)}${icon('Tape Dim', '▭', 0)}${icon('Surface', '◠', 0)}${icon('Missing Line', '⟋', 0)}${icon('Set Collection', '⋮', 0)}${icon('Image Scan', '▣', 0)}</div>` },
    'sideshot': { caption: 'Sideshot - Direct: check point, code and height, then measure.',
      html: sideshot('0002', 'STN', '356°42′58″', '88°35′40″', 'meas') },
    'keyboard': { caption: 'Tap the Code field to type a code on the keyboard.',
      html: bar('W', '<span class="mf-chip">Clear</span>') + `<div class="kb">${'1234567890QWERTYUIOPASDFGHJKLZXCVBNM'.split('').map(c => `<i${c === 'W' ? ' class="tap"' : ''}>${c}</i>`).join('')}</div>` },
    'sideshot-done': { caption: 'Measured. The point number counts up for the next shot.',
      html: sideshot('1051', 'W', '22°30′02″', '90°11′37″').replace('Measure FS Direct', 'Measure FS Direct<br>SD: 5.707') },
    'menu-tilt': { caption: 'Tap ▶ to open the menu, then Tilt to check the level.',
      html: sideshot('0003', 'STN', '22°30′02″', '90°11′37″', 'menu') + MENU('tilt') },
    'menu-backsight': { caption: 'Tap ▶, then Setup, then Backsight.',
      html: sideshot('0003', 'STN', '22°30′02″', '90°11′37″', 'menu') + MENU('setup') + `<div class="mf-sub"><span>Reference CL</span><span class="tap">Backsight</span><span>Data Output Config</span><span>PTL Mode</span><span>Display Coords</span><span>Grid Lines</span></div>` },
    'bs-form': { caption: 'Occupation point 0002, backsight point 0001. Check heights, then Next.', html: bsForm('0002', 'Point', '0001', false) },
    'bs-azimuth': { caption: 'First setup: tap Point so it changes to Azimuth, enter 0°00′00″, then Next.', html: bsForm('0001', 'Azimuth', '0°00′00″', true) },
    'bs-normal': { caption: 'Tick Meas Dist, sight 0001, then Check.',
      html: bar('Backsight: Normal ▾', '<span class="mf-chip">EDM</span>') + `<div class="mf-kv">
        <span>Occ</span><b>0002</b><span>BS</span><b>0001</b><span>Azimuth</span><b>202°28′25″</b><span>Set Circle to</span><b>0°00′00″</b></div>
        <div class="mf-angles"><span>HA: 165°43′23″</span><span>VA: 89°50′42″</span></div>
        <div class="mf-actions"><span class="mf-btn tap">☑ Meas Dist</span><span class="mf-btn tap">Check</span><span class="mf-btn">Set</span></div>` },
    'bs-results': { caption: 'Read HD and VD Error. Within tolerance? Close this (✕) to go back to Backsight: Normal, then tap Set.',
      html: bar('Backsight', '<span class="mf-chip">EDM</span>') + `<div class="mf-kv res">
        <span>VA Error</span><b>0°02′38″</b><span>SD Error</span><b>0.021 m</b><span class="tap">HD Error</span><b>0.021 m</b>
        <span class="tap">VD Error</span><b>0.004 m</b><span>dNorth</span><b>0.019 m</b><span>dEast</span><b>0.008 m</b>
        <span>dElev</span><b>0.004 m</b><span>North</span><b>999.981</b><span>East</span><b>1999.992</b><span>Elevation</span><b>499.996</b></div>`, note: 'Example values only, not a pass mark. Use your job tolerance on site.' }
  };

  /* Instrument face around the LCD. */
  window.fxFace = function (inner) {
    const keys = ['ESC', '★', '⟳', '⏻', 'TAB', '7', '8', '9', 'B.S.', '4', '5', '6', 'S.P.', '1', '2', '3', 'FUNC', '0', '.', '±', '', '', '⊙', 'PRG'];
    return `<div class="fx">
      <div class="fx-lcd"><div class="mf">${inner}</div></div>
      <div class="fx-keys">${keys.map(k => `<i class="${k === '⏻' ? 'pwr' : k === 'FUNC' ? 'fn' : k === '' ? 'gap' : ''}">${k}</i>`).join('')}
        <div class="fx-pad"><span>▲</span><span>◀</span><span>▶</span><span>▼</span></div>
        <div class="fx-side"><i class="ent">ENT</i><i class="al">α</i><i class="sh">SHFT</i></div>
      </div>
      <div class="fx-tag">FX-103</div>
    </div>`;
  };
})();
