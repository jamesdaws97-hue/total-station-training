/* Animated equipment scenes (inline SVG, driven by requestAnimationFrame).
   Each scene: { dur (s), caps:[[t,text]], svg, refs(root)->obj, draw(p, r, t) } */
(function () {
  const C = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => C((t - a) / (b - a));
  const ez = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
  const L = (a, b, p) => a + (b - a) * p;
  const q = (r, s) => r.querySelector(s);
  const ground = `<line class="gnd" x1="20" y1="270" x2="380" y2="270"/><g class="hatch">${Array.from({ length: 18 }, (_, i) => `<line x1="${30 + i * 20}" y1="272" x2="${22 + i * 20}" y2="282"/>`).join('')}</g>`;

  /* Tripod side view. head at (200, hy); legs from head to feet */
  function tripodSVG(extra = '') {
    return `<svg viewBox="0 0 400 300">${ground}
      <g id="tp">
        <line id="lL" class="leg" /><line id="lR" class="leg" /><line id="lC" class="leg back" />
        <line id="eL" class="leg ext" /><line id="eR" class="leg ext" /><line id="eC" class="leg ext back" />
        <circle id="kL" class="clamp" r="6"/><circle id="kR" class="clamp" r="6"/>
        <rect id="head" class="head" width="70" height="12" rx="3"/>
      </g>${extra}</svg>`;
  }
  function placeTripod(r, hy, spread, ext, clampHi) {
    const hx = 200, top = hy + 12;
    const legs = [['L', -1], ['R', 1], ['C', .25]];
    const footY = 270;
    legs.forEach(([k, s]) => {
      const fx = hx + s * spread;
      const upper = .55; // upper section fraction
      const mx = L(hx + s * 22, fx, upper), my = L(top, footY, upper);
      const sx = hx + s * 22;
      q(r, '#l' + k).setAttribute('x1', sx); q(r, '#l' + k).setAttribute('y1', top);
      q(r, '#l' + k).setAttribute('x2', mx); q(r, '#l' + k).setAttribute('y2', my);
      q(r, '#e' + k).setAttribute('x1', L(sx, mx, .7)); q(r, '#e' + k).setAttribute('y1', L(top, my, .7));
      q(r, '#e' + k).setAttribute('x2', fx); q(r, '#e' + k).setAttribute('y2', footY);
      if (k !== 'C') { const c = q(r, '#k' + k); c.setAttribute('cx', mx); c.setAttribute('cy', my); c.classList.toggle('hi', !!clampHi); }
    });
    q(r, '#head').setAttribute('x', hx - 35); q(r, '#head').setAttribute('y', hy);
  }

  const S = {};

  S.tripodExtend = {
    dur: 9, caps: [[0, 'Undo the leg clamps'], [2.5, 'Slide the legs out to about chin height'], [6.5, 'Tighten each clamp']],
    svg: tripodSVG(`<g id="person"><circle cx="330" cy="108" r="14" class="pp"/><line x1="330" y1="122" x2="330" y2="215" class="pp"/><line x1="330" y1="215" x2="318" y2="270" class="pp"/><line x1="330" y1="215" x2="342" y2="270" class="pp"/><line id="chin" x1="240" y1="122" x2="372" y2="122" class="dim"/><text x="345" y="114" class="lbl sm">chin</text></g>`),
    draw(p, r, t) {
      const e = ez(seg(t, 2.5, 6));
      const hy = L(175, 122, e);
      placeTripod(r, hy, L(18, 26, e), e, t < 2.5 || t > 6.5);
      // legs constrained: keep feet at ground, tripod rises
    }
  };

  S.tripodSpread = {
    dur: 9, caps: [[0, 'Spread the legs evenly, about 1 m at the feet'], [4, 'Adjust leg lengths'], [6, 'Head level by eye']],
    svg: tripodSVG(`<line id="lvl" class="lvl" x1="150" y1="122" x2="250" y2="122"/><line id="tilt" class="dim" x1="150" y1="114" x2="250" y2="130"/>`),
    draw(p, r, t) {
      const e = ez(seg(t, .3, 3.5));
      const hy = L(118, 122, e);
      placeTripod(r, hy, L(26, 110, e), 1, false);
      const sh = ez(seg(t, 4, 6));
      q(r, '#head').setAttribute('transform', `rotate(${L(8, 0, sh)} 200 128)`);
      q(r, '#tilt').style.opacity = t > 3.5 && t < 6 ? 1 : 0;
      q(r, '#lvl').style.opacity = t >= 6 ? 1 : 0;
    }
  };

  S.tripodTread = {
    dur: 7, caps: [[0, 'Push each foot in with your boot'], [4.5, 'Check all three clamps are tight']],
    svg: tripodSVG(`<g id="boot"><path d="M0 0 h34 l8 10 h-42z" class="boot"/></g><g id="arrow"><path d="M0 -30 v22 m-7 -8 l7 8 l7 -8" class="arr"/></g>`),
    draw(p, r, t) {
      placeTripod(r, 122, 110, 1, t > 4.5);
      const which = t < 1.5 ? -1 : t < 3 ? 1 : .25;
      const fx = 200 + which * 110;
      const push = Math.abs(Math.sin((t % 1.5) / 1.5 * Math.PI));
      q(r, '#boot').setAttribute('transform', `translate(${fx - 8} ${236 + push * 10})`);
      q(r, '#arrow').setAttribute('transform', `translate(${fx + 10} ${232})`);
      q(r, '#boot').style.opacity = q(r, '#arrow').style.opacity = t < 4.5 ? 1 : 0;
    }
  };

  /* Total station side-on drawing, origin at base centre */
  const tsSVG = `<g class="ts">
      <rect x="-38" y="-14" width="76" height="14" rx="3" class="tb"/>
      <rect x="-30" y="-20" width="60" height="7" class="tb2"/>
      <rect x="-34" y="-96" width="14" height="78" class="std"/><rect x="20" y="-96" width="14" height="78" class="std"/>
      <rect x="-28" y="-30" width="56" height="12" class="base"/>
      <rect x="-20" y="-86" width="40" height="44" rx="8" class="scope"/><circle cx="0" cy="-64" r="13" class="lens"/>
      <rect x="-16" y="-104" width="32" height="9" rx="4" class="hdl"/>
      <rect x="24" y="-58" width="26" height="22" rx="2" class="scr"/>
    </g>`;
  const prismSVG = `<g class="pr"><rect x="-26" y="-14" width="52" height="14" rx="3" class="tb"/><rect x="-6" y="-46" width="12" height="32" class="pole"/>
      <path d="M-30 -46 h60 v-10 l-8 -34 h-44 l-8 34z" class="yoke"/><circle cx="0" cy="-72" r="18" class="glass"/><path d="M0 -90 v36 M-16 -63 l32 -18 M-16 -81 l32 18" class="facet"/></g>`;

  S.mount = {
    dur: 8, caps: [[0, 'Lift by the handle'], [2.6, 'Sit it centrally on the head'], [4.5, 'Do up the centre fixing screw'], [6.8, 'Then let go']],
    svg: tripodSVG(`<g id="ts">${tsSVG}</g><g id="hand"><path d="M-14 0 q14 -14 28 0" class="handp"/></g><g id="screw"><rect x="-6" y="0" width="12" height="16" class="screw"/><path id="rot" d="M-14 22 a14 6 0 1 0 28 0" class="arr"/></g>`),
    draw(p, r, t) {
      placeTripod(r, 122, 110, 1, false);
      const d = ez(seg(t, .4, 2.6));
      const y = L(40, 122, d);
      q(r, '#ts').setAttribute('transform', `translate(200 ${y})`);
      q(r, '#hand').setAttribute('transform', `translate(200 ${y - 108})`);
      q(r, '#hand').style.opacity = t < 6.8 ? 1 : 0;
      q(r, '#screw').setAttribute('transform', `translate(200 ${134 + (t > 4.5 && t < 6.8 ? -Math.min(1, (t - 4.5)) * 4 : t >= 6.8 ? -4 : 0)})`);
      q(r, '#rot').style.opacity = t > 4.5 && t < 6.8 ? 1 : 0;
    }
  };

  /* Top-view levelling. Tech stands at the bottom ("You"), facing footscrews 1 and 2.
     Thumbs sit on the near side of screws 1 and 2. Bubble follows the LEFT thumb.
     mode: 'two' | 'three' | 'both' | 'legs' ; theme: 'ts' | 'prism' */
  function makeLevel(mode, theme, caps) {
    const P = { 1: [125, 200], 2: [275, 200], 3: [200, 62] };
    const V = [200, 150];
    const sc = k => `<g class="fs" id="f${k}" transform="translate(${P[k][0]} ${P[k][1]})"><circle r="22" class="fsb"/><g class="knurl" id="k${k}">${Array.from({ length: 12 }, (_, i) => `<line x1="0" y1="-22" x2="0" y2="-15" transform="rotate(${i * 30})"/>`).join('')}</g><text y="6">${k}</text></g>`;
    const thumb = (k, x, y) => `<g id="th${k}" class="thumbg" transform="translate(${x} ${y})"><ellipse rx="11" ry="15" class="thumb"/><path id="ta${k}" class="arr big" d=""/></g>`;
    const legs = mode === 'legs' ? `<g class="legs"><line id="legT" x1="200" y1="150" x2="200" y2="8" class="legtop"/><circle id="legTf" cx="200" cy="8" r="9" class="legft"/>
        <line x1="200" y1="150" x2="40" y2="292" class="legtop"/><circle cx="40" cy="292" r="9" class="legft"/><line x1="200" y1="150" x2="360" y2="292" class="legtop"/><circle cx="360" cy="292" r="9" class="legft"/></g>` : '';
    const you = mode !== 'legs' ? `<g class="you"><text x="200" y="292" class="lbl">You</text><path d="M178 272 h12 v8 h-12z M210 272 h12 v8 h-12z" class="boot"/></g>` : '';
    const disp = theme === 'ts' && mode !== 'legs' ? `<rect x="160" y="238" width="80" height="12" rx="2" class="disp"/><text x="200" y="232" class="lbl sm">screen</text>` : '';
    const prismTop = theme === 'prism' ? `<g transform="translate(330 58)"><rect x="-26" y="-9" width="52" height="18" rx="3" class="yoke"/><rect x="-14" y="-7" width="28" height="14" rx="2" class="glassP"/><text y="30" class="lbl sm">prism on top</text></g>` : '';
    const svg = `<svg viewBox="0 0 400 300" class="lv ${theme}">${legs}
        <path d="M${P[1]} L${P[2]} L${P[3]}Z" class="tri"/>${disp}${prismTop}
        ${sc(1)}${sc(2)}${sc(3)}
        <g transform="translate(${V[0]} ${V[1]})"><circle r="34" class="vial"/><circle r="11" class="ring"/><circle id="bub" r="9" class="bub"/><path id="bubArr" class="arr" d=""/></g>
        ${mode !== 'legs' ? thumb(1, 125, 236) + thumb(2, 275, 236) + thumb(3, 200, 98) : ''}${you}
        <text id="lt" x="125" y="268" class="lbl sm">left thumb</text></svg>`;
    // horizontal thumb arrow; dir +1 = moving right
    const harrow = (r, k, on, dir) => { const a = q(r, '#ta' + k); if (!a) return; a.setAttribute('d', on ? (dir > 0 ? 'M-16 0 h32 m-7 -6 l7 6 l-7 6' : 'M16 0 h-32 m7 -6 l-7 6 l7 6') : ''); };
    const dur = mode === 'two' ? 12 : mode === 'both' ? 12 : 8;
    return {
      dur, caps, svg,
      draw(p, r, t) {
        let bx = 0, by = 0; const rot = { 1: 0, 2: 0, 3: 0 }; const on = { 1: 0, 2: 0, 3: 0 }; const dir = { 1: 1, 2: -1, 3: 1 };
        if (mode === 'two') {
          // beat 1: thumbs IN (left thumb moves right) -> bubble right to centre
          const e1 = ez(seg(t, 1, 4)), e2 = ez(seg(t, 5.5, 8)), e3 = ez(seg(t, 9, 11.2));
          bx = -20 + 20 * e1 - 16 * e2 + 16 * e3;
          const inA = t > 1 && t < 4, outB = t > 5.5 && t < 8, inC = t > 9 && t < 11.2;
          on[1] = on[2] = inA || outB || inC;
          const d = outB ? -1 : 1; dir[1] = d; dir[2] = -d;
          rot[1] = -(e1 - e2 + e3) * 300; rot[2] = -rot[1];
        } else if (mode === 'three') {
          const e = ez(seg(t, 1, 5)); by = L(18, 0, e);
          on[3] = t > 1 && t < 5; dir[3] = 1; rot[3] = -e * 300;
        } else if (mode === 'both') {
          const e1 = ez(seg(t, 1, 4.5)), e2 = ez(seg(t, 5.5, 9));
          bx = L(-18, 0, e1); by = L(16, 0, e2);
          on[1] = on[2] = t > 1 && t < 4.5; on[3] = t > 5.5 && t < 9;
          rot[1] = -e1 * 300; rot[2] = e1 * 300; rot[3] = -e2 * 300;
        } else if (mode === 'legs') {
          const e = ez(seg(t, 1.5, 6)); by = L(-22, 0, e);
          q(r, '#legT').setAttribute('y2', L(8, 36, e)); q(r, '#legTf').setAttribute('cy', L(8, 36, e));
          q(r, '#legTf').classList.toggle('hi', t > 1.5 && t < 6);
        }
        q(r, '#bub').setAttribute('transform', `translate(${bx} ${by})`);
        q(r, '#bub').classList.toggle('ok', Math.abs(bx) < 1.5 && Math.abs(by) < 1.5);
        [1, 2, 3].forEach(k => {
          q(r, '#k' + k).setAttribute('transform', `rotate(${rot[k]})`);
          harrow(r, k, on[k], dir[k]);
          q(r, '#f' + k).classList.toggle('act', !!on[k]);
          const th = q(r, '#th' + k); if (th) th.style.opacity = (k === 3 ? (mode !== 'two') : (mode !== 'three')) ? 1 : 0;
        });
        const lt = q(r, '#lt'); lt.style.opacity = mode === 'legs' ? 0 : (on[1] ? 1 : .0);
        // bubble direction arrow (same direction as left thumb)
        const ba = q(r, '#bubArr');
        if (on[1] && mode !== 'three') ba.setAttribute('d', dir[1] > 0 ? 'M-14 -22 h28 m-6 -5 l6 5 l-6 5' : 'M14 -22 h-28 m6 -5 l-6 5 l6 5');
        else ba.setAttribute('d', '');
      }
    };
  }
  S.levelTwo = makeLevel('two', 'ts', [[0, 'Stand facing 1 and 2, screen parallel to them'], [1, 'Thumbs in together: left thumb goes right, bubble goes right'], [4.5, 'Bubble centred left to right'], [5.5, 'Thumbs out together: bubble goes left, with your left thumb'], [9, 'Thumbs in again to bring it back. Bubble follows your left thumb.']]);
  S.levelThree = makeLevel('three', 'ts', [[0, 'Leave 1 and 2 alone'], [1, 'Turn only footscrew 3, the one furthest from you'], [5, 'Bubble centred front to back']]);
  S.prismLevel = makeLevel('both', 'prism', [[0, 'Prism tribrach micro level, same method'], [1, 'Footscrews 1 and 2: thumbs in or out together'], [5.5, 'Then footscrew 3 on its own'], [9, 'Bubble in the ring. Done.']]);
  S.legLevel = makeLevel('legs', 'ts', [[0, 'Bubble sits toward the top leg, so that side is high'], [1.5, 'Shorten that leg a little at a time'], [6, 'Bubble near the centre. Footscrews do the rest.']]);

  S.prismSeat = {
    dur: 8, caps: [[0, 'Line up the three lugs with the tribrach'], [2.5, 'Drop it in'], [4.2, 'Turn the locking lever round'], [6.5, 'Locked']],
    svg: `<svg viewBox="0 0 400 300">${ground}<rect x="160" y="200" width="80" height="16" rx="3" class="tb"/><rect x="150" y="216" width="100" height="10" class="tb2"/>
      <g id="lever" transform="translate(240 208)"><rect x="0" y="-3" width="26" height="6" rx="3" class="lever"/></g>
      <g id="pr">${prismSVG}</g><line x1="170" y1="226" x2="150" y2="270" class="leg"/><line x1="230" y1="226" x2="250" y2="270" class="leg"/>
      <text id="lk" x="290" y="200" class="lbl">LOCK</text></svg>`,
    draw(p, r, t) {
      const d = ez(seg(t, .5, 2.5));
      q(r, '#pr').setAttribute('transform', `translate(200 ${L(110, 200, d)})`);
      const l = ez(seg(t, 4.2, 6));
      q(r, '#lever').setAttribute('transform', `translate(240 208) rotate(${L(70, 0, l)})`);
      q(r, '#lever').classList.toggle('hi', t > 4.2);
      q(r, '#lk').style.opacity = t > 6 ? 1 : 0;
    }
  };

  /* Plan view: prism turning to face instrument */
  S.prismAim = {
    dur: 7, caps: [[0, 'Turn the prism toward the instrument'], [3.5, 'Line up the sight on the telescope'], [5.5, 'Square to the instrument']],
    svg: `<svg viewBox="0 0 400 300"><g transform="translate(90 150)"><circle r="20" class="stn"/><rect x="-14" y="-10" width="28" height="20" rx="4" class="tsplan"/><text y="44" class="lbl">Total station</text></g>
      <line id="sl" x1="110" y1="150" x2="290" y2="150" class="sight"/>
      <g id="pp" transform="translate(310 150)"><circle r="20" class="stn"/><g id="pf"><rect x="-6" y="-18" width="12" height="36" class="yokeP"/><rect x="-14" y="-16" width="8" height="32" class="glassP"/></g><text y="44" class="lbl">Prism</text></g></svg>`,
    draw(p, r, t) {
      const e = ez(seg(t, .5, 3.5));
      q(r, '#pf').setAttribute('transform', `rotate(${L(-75, 0, e)})`);
      q(r, '#sl').style.opacity = t > 3.5 ? 1 : 0;
    }
  };

  /* Telescope view */
  function reticleScene(laser) {
    return {
      dur: laser ? 9 : 11,
      caps: laser ? [[0, 'Can’t see the prism?'], [2, 'Turn the laser pointer on'], [4, 'The red dot lands on the prism'], [6.5, 'Crosshair on the centre. Laser off.']]
        : [[0, 'Eyepiece: get the crosshairs sharp and black'], [3.5, 'Focus ring: get the prism sharp'], [7, 'Fine motion: crosshair on the centre']],
      svg: `<svg viewBox="0 0 400 300"><defs><filter id="bl"><feGaussianBlur id="blv" stdDeviation="6"/></filter><filter id="bl2"><feGaussianBlur id="blv2" stdDeviation="3"/></filter>
        <clipPath id="eye"><circle cx="200" cy="150" r="130"/></clipPath></defs>
        <rect width="400" height="300" class="dark"/>
        <g clip-path="url(#eye)"><rect width="400" height="300" class="${laser ? 'night' : 'sky'}"/>
          <g id="pz" filter="url(#bl)"><g transform="scale(1.6)">${prismSVG.replace('<g class="pr">', '<g class="pr" transform="translate(0 50)">')}</g></g>
          <circle id="dot" r="7" class="laser"/>
          <g filter="url(#bl2)" id="xh"><line x1="70" y1="150" x2="330" y2="150" class="xh"/><line x1="200" y1="20" x2="200" y2="280" class="xh"/><line x1="185" y1="130" x2="215" y2="130" class="xh"/><line x1="185" y1="170" x2="215" y2="170" class="xh"/></g>
        </g><circle cx="200" cy="150" r="130" class="eyer"/></svg>`,
      draw(p, r, t) {
        let b1, b2, px, py;
        if (!laser) {
          b2 = L(4, 0, ez(seg(t, .5, 3))); b1 = L(7, 0, ez(seg(t, 3.5, 6.5)));
          const m = ez(seg(t, 7, 10)); px = L(70, 0, m); py = L(-45, 0, m);
        } else {
          b2 = 0; b1 = t < 4 ? 8 : L(8, 0, ez(seg(t, 4, 6))); const m = ez(seg(t, 6.5, 8.5)); px = L(60, 0, m); py = L(40, 0, m);
        }
        q(r, '#blv').setAttribute('stdDeviation', b1); q(r, '#blv2').setAttribute('stdDeviation', b2);
        q(r, '#pz').setAttribute('transform', `translate(${200 + px} ${185 + py})`);
        q(r, '#pz').style.opacity = laser ? (t < 2 ? .15 : t < 4 ? .35 : 1) : 1;
        const d = q(r, '#dot'); d.style.opacity = laser && t > 2 && t < 7.5 ? 1 : 0;
        d.setAttribute('cx', laser ? 200 + px * (t < 4 ? 1.8 - seg(t, 2, 4) * .8 : 1) : 0);
        d.setAttribute('cy', laser ? 150 + py * (t < 4 ? 1.8 - seg(t, 2, 4) * .8 : 1) - 0 : 0);
      }
    };
  }
  S.reticle = reticleScene(false);
  S.reticleLaser = reticleScene(true);

  /* Plan view leapfrog between station tribrachs */
  S.leapfrog = {
    dur: 13, caps: [[0, 'Instrument on 0001, prism on 0002'], [1.5, 'Shoot 0002 (code STN)'], [4, 'Swap: instrument to 0002, prism back to 0001'], [8.5, 'Tripods and tribrachs never move'], [9.5, 'Backsight from 0002 to 0001']],
    svg: `<svg viewBox="0 0 400 300">
      <g class="grid">${Array.from({ length: 9 }, (_, i) => `<line x1="${i * 50}" y1="0" x2="${i * 50}" y2="300"/>`).join('')}${Array.from({ length: 7 }, (_, i) => `<line x1="0" y1="${i * 50}" x2="400" y2="${i * 50}"/>`).join('')}</g>
      <line id="shot" x1="100" y1="200" x2="300" y2="110" class="shot"/>
      <line id="bsl" x1="300" y1="110" x2="100" y2="200" class="bsl"/>
      ${[[100, 200, '0001'], [300, 110, '0002']].map(([x, y, n]) => `<g transform="translate(${x} ${y})"><path d="M0 -26 L23 13 L-23 13Z" class="tripodp"/><circle r="9" class="tribp"/><text y="36" class="lbl">${n}</text></g>`).join('')}
      <g id="TS"><rect x="-13" y="-10" width="26" height="20" rx="4" class="tsplan"/><circle r="4" class="lensp"/></g>
      <g id="PR"><circle r="11" class="prp"/><circle r="5" class="prg"/></g>
      <text id="hd" x="200" y="40" class="lbl big"></text></svg>`,
    draw(p, r, t) {
      const A = [100, 200], B = [300, 110];
      const m = ez(seg(t, 4, 8));
      const arc = (a, b, k, bend) => { const x = L(a[0], b[0], k), y = L(a[1], b[1], k) - Math.sin(k * Math.PI) * bend; return [x, y]; };
      const ts = arc(A, B, m, 60), pr = arc(B, A, m, -60);
      q(r, '#TS').setAttribute('transform', `translate(${ts[0]} ${ts[1]})`);
      q(r, '#PR').setAttribute('transform', `translate(${pr[0]} ${pr[1]})`);
      q(r, '#shot').style.opacity = t > 1.5 && t < 4 ? 1 : 0;
      q(r, '#bsl').style.opacity = t > 9.5 ? 1 : 0;
      q(r, '#hd').textContent = t < 4 ? 'Setup 1' : t < 8.5 ? 'Moving…' : 'Setup 2';
    }
  };

  S.unlock = {
    dur: 8, caps: [[0, 'Hold the carry handle'], [1.5, 'Turn the locking lever to unlock'], [3.5, 'Lift straight up'], [6, 'Tribrach stays on the tripod']],
    svg: `<svg viewBox="0 0 400 300">${ground}<line x1="170" y1="226" x2="140" y2="270" class="leg"/><line x1="230" y1="226" x2="260" y2="270" class="leg"/>
      <rect x="160" y="200" width="80" height="16" rx="3" class="tb"/><rect x="150" y="216" width="100" height="10" class="tb2"/>
      <g id="lever" transform="translate(240 208)"><rect x="0" y="-3" width="26" height="6" rx="3" class="lever"/></g>
      <g id="ts">${tsSVG.replace('<rect x="-38" y="-14" width="76" height="14" rx="3" class="tb"/>', '')}</g>
      <g id="hand"><path d="M-14 0 q14 -14 28 0" class="handp"/></g><text id="st" x="200" y="250" class="lbl">tribrach stays</text></svg>`,
    draw(p, r, t) {
      const l = ez(seg(t, 1.5, 3.2));
      q(r, '#lever').setAttribute('transform', `translate(240 208) rotate(${L(0, 70, l)})`);
      q(r, '#lever').classList.toggle('hi', t > 1.5 && t < 3.5);
      const u = ez(seg(t, 3.5, 5.8)); const y = L(200, 120, u);
      q(r, '#ts').setAttribute('transform', `translate(200 ${y})`);
      q(r, '#hand').setAttribute('transform', `translate(200 ${y - 108})`);
      q(r, '#st').style.opacity = t > 6 ? 1 : 0;
    }
  };

  window.ANIMS = S;

  /* Runner */
  window.runScene = function (host, name, opts = {}) {
    const sc = S[name]; if (!sc) { host.textContent = 'Missing animation'; return { stop() { } }; }
    host.innerHTML = `<div class="scene">${sc.svg}<div class="scap" aria-live="polite"></div><div class="sbar"><i></i></div></div>`;
    const root = host.querySelector('svg'), cap = host.querySelector('.scap'), bar = host.querySelector('.sbar i');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let t0 = null, raf, done = false, paused = false, pt = 0, lastCap = '';
    function frame(ts) {
      if (t0 === null) t0 = ts - pt * 1000;
      let t = (ts - t0) / 1000;
      if (t >= sc.dur) {
        if (!done) { done = true; opts.onEnd && opts.onEnd(); }
        t = t % sc.dur; t0 = ts - t * 1000;
      }
      pt = t; render(t);
      raf = requestAnimationFrame(frame);
    }
    function render(t) {
      sc.draw(t / sc.dur, root, t);
      let c = ''; sc.caps.forEach(([at, tx]) => { if (t >= at) c = tx; });
      if (c !== lastCap) { cap.textContent = c; lastCap = c; }
      bar.style.width = (t / sc.dur * 100) + '%';
    }
    if (reduce && !opts.force) { render(sc.dur - .01); cap.textContent = sc.caps.map(c => c[1]).join('. Then: '); }
    else raf = requestAnimationFrame(frame);
    return {
      dur: sc.dur,
      stop() { cancelAnimationFrame(raf); },
      pause() { paused = true; cancelAnimationFrame(raf); },
      play() { if (!paused) return; paused = false; t0 = null; raf = requestAnimationFrame(frame); },
      restart() { cancelAnimationFrame(raf); pt = 0; t0 = null; done = false; paused = false; raf = requestAnimationFrame(frame); }
    };
  };
})();
