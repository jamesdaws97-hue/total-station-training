/* Animated equipment scenes (inline SVG, driven by requestAnimationFrame).
   Each scene: { dur (s), caps:[[t,text]], svg, refs(root)->obj, draw(p, r, t) } */
(function () {
  const C = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => C((t - a) / (b - a));
  const ez = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
  const L = (a, b, p) => a + (b - a) * p;
  const q = (r, s) => r.querySelector(s);
  const ground = `<line class="gnd" x1="20" y1="270" x2="380" y2="270"/><g class="hatch">${Array.from({ length: 18 }, (_, i) => `<line x1="${30 + i * 20}" y1="272" x2="${22 + i * 20}" y2="282"/>`).join('')}</g>`;

  /* Tripod side view, Leica style: yellow twin upper legs, red head and clamp knobs, metal shoes with step spur. */
  function tripodSVG(extra = '') {
    return `<svg viewBox="0 0 400 300">${ground}<g id="tp"><g id="legs"></g><g id="headg"><rect id="head" class="head" width="74" height="10" rx="2"/><rect id="headtop" class="headtop" width="56" height="5" rx="1"/></g></g>${extra}</svg>`;
  }
  function legSVG(x0, y0, x1, y1, ext, hiClamp, back) {
    // upper section from head to clamp (fraction u of full length), lower slides out
    const u = 0.52 + 0.08 * (1 - ext);
    const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy), nx = -dy / len, ny = dx / len;
    const cx = x0 + dx * u, cy = y0 + dy * u;
    const off = 4.2;
    const tw = (o) => `<line x1="${x0 + nx * o}" y1="${y0 + ny * o}" x2="${cx + nx * o}" y2="${cy + ny * o}" class="lg-up"/>`;
    const sx = x1 - dx * 0.08, sy = y1 - dy * 0.08;
    const ang = Math.atan2(dy, dx) * 180 / Math.PI;
    return `<g class="${back ? 'lg-back' : ''}">${tw(off)}${tw(-off)}
      <line x1="${x0 + dx * (u - .12)}" y1="${y0 + dy * (u - .12)}" x2="${sx}" y2="${sy}" class="lg-low"/>
      <g transform="translate(${cx} ${cy}) rotate(${ang})"><rect x="-7" y="-8" width="14" height="16" rx="2" class="lg-clamp"/><circle cx="0" cy="${-13 * Math.sign(nx || 1)}" r="5.5" class="lg-knob${hiClamp ? ' hi' : ''}"/></g>
      <g transform="translate(${sx} ${sy}) rotate(${ang - 90})"><path d="M-4 0 h8 l-1 14 l-3 6 l-3 -6 z" class="lg-shoe"/><path d="M4 4 h9 v3 h-9z" class="lg-shoe"/></g></g>`;
  }
  function placeTripod(r, hy, spread, ext, clampHi) {
    const hx = 200, top = hy + 10, footY = 270;
    let h = '';
    [['C', .3, 1], ['L', -1, 0], ['R', 1, 0]].forEach(([k, sgn, back]) => {
      h += legSVG(hx + sgn * 24, top, hx + sgn * spread, footY, ext, clampHi, back);
    });
    q(r, '#legs').innerHTML = h;
    q(r, '#head').setAttribute('x', hx - 37); q(r, '#head').setAttribute('y', hy);
    q(r, '#headtop').setAttribute('x', hx - 28); q(r, '#headtop').setAttribute('y', hy - 4);
  }

  const S = {};

  S.tripodExtend = {
    dur: 9, caps: [[0, 'Undo the red clamp knob on each leg'], [2.5, 'Slide the lower legs out until the head is about chin height'], [6.5, 'Tighten each red clamp knob']],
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
      q(r, '#headg').setAttribute('transform', `rotate(${L(8, 0, sh)} 200 128)`);
      q(r, '#tilt').style.opacity = t > 3.5 && t < 6 ? 1 : 0;
      q(r, '#lvl').style.opacity = t >= 6 ? 1 : 0;
    }
  };

  S.tripodTread = {
    dur: 7, caps: [[0, 'Stand on the step of each metal shoe to push it in'], [4.5, 'Check all three red clamp knobs are tight']],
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
    const P = { 1: [125, 80], 2: [275, 80], 3: [200, 218] };
    const V = [200, 128];
    const sc = k => `<g class="fs" id="f${k}" transform="translate(${P[k][0]} ${P[k][1]})"><circle r="22" class="fsb"/><g class="knurl" id="k${k}">${Array.from({ length: 12 }, (_, i) => `<line x1="0" y1="-22" x2="0" y2="-15" transform="rotate(${i * 30})"/>`).join('')}</g><text y="6">${k}</text></g>`;
    const thumb = (k, x, y) => `<g id="th${k}" class="thumbg" transform="translate(${x} ${y})"><ellipse rx="11" ry="14" class="thumb"/><path id="ta${k}" class="arr big" d=""/></g>`;
    // top-view tripod legs (Leica yellow with red clamp), drawn from the head outwards
    const legTop = (x2, y2, id) => { const dx = x2 - 200, dy = y2 - 140, l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l, nx = -uy, ny = ux;
      const p = t => [200 + dx * t, 140 + dy * t];
      const [ax, ay] = p(.28), [cx, cy] = p(.62), [fx, fy] = p(1);
      return `<g id="${id}"><line x1="${ax + nx * 4}" y1="${ay + ny * 4}" x2="${cx + nx * 4}" y2="${cy + ny * 4}" class="lg-up"/><line x1="${ax - nx * 4}" y1="${ay - ny * 4}" x2="${cx - nx * 4}" y2="${cy - ny * 4}" class="lg-up"/>
        <line class="lg-low lgl" x1="${cx}" y1="${cy}" x2="${fx}" y2="${fy}"/><rect class="lg-clamp" x="${cx - 7}" y="${cy - 7}" width="14" height="14" rx="2" transform="rotate(${Math.atan2(dy, dx) * 57.3} ${cx} ${cy})"/><circle class="lg-shoe lgf" cx="${fx}" cy="${fy}" r="7"/></g>`; };
    const legs = mode === 'legs' ? legTop(200, 2, 'legT') + legTop(26, 292, 'legL') + legTop(374, 292, 'legR') : '';
    const you = mode !== 'legs' ? `<g class="you"><path d="M180 276 h14 v9 h-14z M206 276 h14 v9 h-14z" class="boot"/><text x="200" y="298" class="lbl sm">You, standing at screw 3</text></g>` : '';
    const prismTop = theme === 'prism' ? `<g transform="translate(340 40)"><rect x="-26" y="-9" width="52" height="18" rx="3" class="yoke"/><rect x="-14" y="-7" width="28" height="14" rx="2" class="glassP"/><text y="30" class="lbl sm">prism tribrach</text></g>` : '';
    const svg = `<svg viewBox="0 0 400 300" class="lv ${theme}">${legs}
        <path d="M${P[1]} L${P[2]} L${P[3]}Z" class="tri"/>${prismTop}
        ${sc(1)}${sc(2)}${sc(3)}
        <g transform="translate(${V[0]} ${V[1]})"><circle r="32" class="vial"/><circle r="10" class="ring"/><circle id="bub" r="8.5" class="bub"/><path id="bubArr" class="arr" d=""/></g>
        ${mode !== 'legs' ? thumb(1, 125, 114) + thumb(2, 275, 114) + thumb(3, 200, 252) : ''}${you}
        <text id="lt" x="78" y="128" class="lbl sm">left thumb</text></svg>`;
    const harrow = (r, k, on, dir) => { const a = q(r, '#ta' + k); if (!a) return; a.setAttribute('d', on ? (dir > 0 ? 'M-16 0 h32 m-7 -6 l7 6 l-7 6' : 'M16 0 h-32 m7 -6 l-7 6 l7 6') : ''); };
    const dur = mode === 'two' ? 12 : mode === 'both' || mode === 'live' ? 12 : 8;
    return {
      dur, caps, svg,
      draw(p, r, t) {
        let bx = 0, by = 0; const rot = { 1: 0, 2: 0, 3: 0 }; const on = { 1: 0, 2: 0, 3: 0 }; const dir = { 1: 1, 2: -1, 3: 1 };
        if (mode === 'two') {
          const e1 = ez(seg(t, 1, 4)), e2 = ez(seg(t, 5.5, 8)), e3 = ez(seg(t, 9, 11.2));
          bx = -20 + 20 * e1 - 16 * e2 + 16 * e3;
          const inA = t > 1 && t < 4, outB = t > 5.5 && t < 8, inC = t > 9 && t < 11.2;
          on[1] = on[2] = inA || outB || inC;
          const d = outB ? -1 : 1; dir[1] = d; dir[2] = -d;
          rot[1] = -(e1 - e2 + e3) * 300; rot[2] = -rot[1];
        } else if (mode === 'three') {
          const e = ez(seg(t, 1, 5)); by = L(-18, 0, e);
          on[3] = t > 1 && t < 5; dir[3] = 1; rot[3] = -e * 300;
        } else if (mode === 'both' || mode === 'live') {
          const e1 = ez(seg(t, 1, 4.5)), e2 = ez(seg(t, 5.5, 9.5));
          bx = L(-22, 0, e1); by = L(-18, 0, e2);
          on[1] = on[2] = t > 1 && t < 4.5; on[3] = t > 5.5 && t < 9.5;
          rot[1] = -e1 * 300; rot[2] = e1 * 300; rot[3] = -e2 * 300;
        } else if (mode === 'legs') {
          const e = ez(seg(t, 1.5, 6)); by = L(-22, 0, e);
          const g = q(r, '#legT'); const sh = L(0, 26, e);
          g.querySelector('.lgl').setAttribute('y1', 140 - 138 * .62); g.querySelector('.lgl').setAttribute('y2', 2 + sh); g.querySelector('.lgf').setAttribute('cy', 2 + sh);
          g.querySelector('.lg-clamp').classList.toggle('hi', t > 1.5 && t < 6);
        }
        q(r, '#bub').setAttribute('transform', `translate(${bx} ${by})`);
        q(r, '#bub').classList.toggle('ok', Math.abs(bx) < 1.5 && Math.abs(by) < 1.5);
        [1, 2, 3].forEach(k => {
          q(r, '#k' + k).setAttribute('transform', `rotate(${rot[k]})`);
          harrow(r, k, on[k], dir[k]);
          q(r, '#f' + k).classList.toggle('act', !!on[k]);
          const th = q(r, '#th' + k); if (th) th.style.opacity = (k === 3 ? (mode !== 'two') : (mode !== 'three')) ? 1 : 0;
        });
        q(r, '#lt').style.opacity = mode === 'legs' ? 0 : (on[1] ? 1 : 0);
        const ba = q(r, '#bubArr');
        if (on[1] && mode !== 'three') ba.setAttribute('d', dir[1] > 0 ? 'M-14 -20 h28 m-6 -5 l6 5 l-6 5' : 'M14 -20 h-28 m6 -5 l-6 5 l6 5');
        else ba.setAttribute('d', '');
        if (mode === 'live') {
          const host = r.closest('.live'); if (host) {
            const fmt = v => { const sec = Math.round(Math.abs(v)); if (sec > 270) return '****'; const m = Math.floor(sec / 60), s2 = sec % 60; return (v < 0 && sec ? '-' : '') + m + '′' + String(s2).padStart(2, '0') + '″'; };
            const xv = bx * 15 + (t > 4.5 ? 8 : 0), yv = by * 15 + (t > 9.5 ? 2 : 0);
            const tx = host.querySelector('.tx'), ty = host.querySelector('.ty'), b2 = host.querySelector('.tilt-ring .bub'), hb = host.querySelector('.tilt-h i'), vb = host.querySelector('.tilt-bar i');
            if (tx) { tx.textContent = fmt(xv); ty.textContent = fmt(yv); tx.parentElement.classList.toggle('good', Math.abs(xv) <= 15); ty.parentElement.classList.toggle('good', Math.abs(yv) <= 15); tx.parentElement.classList.toggle('bad', fmt(xv) !== '****' && Math.abs(xv) > 15); ty.parentElement.classList.toggle('bad', fmt(yv) !== '****' && Math.abs(yv) > 15);
              const cl = v => Math.max(-30, Math.min(30, v / 10)); b2.style.transform = `translate(${cl(xv)}px, ${cl(-yv)}px)`; hb.style.transform = `translateX(${cl(xv)}px)`; vb.style.transform = `translateY(${cl(-yv)}px)`; }
          }
        }
      }
    };
  }
  S.levelTwo = makeLevel('two', 'ts', [[0, 'Stand at screw 3. Screws 1 and 2 are the two at the back.'], [1, 'Thumbs in together: left thumb goes right, bubble goes right'], [4.5, 'Bubble centred left to right'], [5.5, 'Thumbs out together: bubble goes left, with your left thumb'], [9, 'Thumbs in again to bring it back. Bubble follows your left thumb.']]);
  S.levelThree = makeLevel('three', 'ts', [[0, 'Leave 1 and 2 alone'], [1, 'Turn only footscrew 3, the front one in front of you'], [5, 'Bubble centred front to back']]);
  S.levelLive = makeLevel('live', 'ts', [[0, 'Tilt screen shows **** until it’s close'], [1, 'Screws 1 and 2, thumbs in together: X comes down'], [5.5, 'Screw 3 on its own: Y comes down'], [9.5, 'X and Y both within 15″. Level.']]);
  S.prismLevel = makeLevel('both', 'prism', [[0, 'Prism tribrach micro level, same method'], [1, 'Footscrews 1 and 2: thumbs in or out together'], [5.5, 'Then footscrew 3 on its own'], [9, 'Bubble in the ring. Done.']]);
  S.legLevel = makeLevel('legs', 'ts', [[0, 'Bubble sits toward the top leg, so that side is high'], [1.5, 'Undo its red clamp and shorten that leg a little'], [6, 'Bubble near the centre. Footscrews do the rest.']]);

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


  /* Prism carrier tube bubble: level along 1-2, turn 90 degrees, level with screw 3, turn back and check */
  S.prismCheck = {
    dur: 13, caps: [[0, 'Turn the prism so its tube bubble is parallel to screws 1 and 2'], [1, 'Screws 1 and 2, thumbs in or out together, to centre it'], [4.2, 'Now turn the prism 90° so the bubble points at screw 3'], [6, 'Turn screw 3 on its own to centre it'], [9, 'Turn it back 90° and check. Still centred? It’s level.'], [11.5, 'If it moved, repeat until it stays centred both ways']],
    svg: `<svg viewBox="0 0 400 300" class="lv prism"><path d="M125 80 L275 80 L200 218Z" class="tri"/>
      ${[[1, 125, 80], [2, 275, 80], [3, 200, 218]].map(([k, x, y]) => `<g class="fs" id="f${k}" transform="translate(${x} ${y})"><circle r="22" class="fsb"/><text y="6">${k}</text></g>`).join('')}
      <g id="car" transform="translate(200 128)"><rect x="-70" y="-26" width="140" height="52" rx="10" class="carrier"/><rect x="-55" y="-10" width="110" height="20" rx="10" class="tube"/><line x1="-12" y1="-10" x2="-12" y2="10" class="tubemk"/><line x1="12" y1="-10" x2="12" y2="10" class="tubemk"/><ellipse id="tb" rx="11" ry="7" class="bub"/><text y="44" class="lbl sm" id="carlbl">tube bubble</text></g>
      <g class="you"><path d="M180 276 h14 v9 h-14z M206 276 h14 v9 h-14z" class="boot"/><text x="200" y="298" class="lbl sm">You, standing at screw 3</text></g></svg>`,
    draw(p, r, t) {
      const rot = 90 * (ez(seg(t, 4.2, 5.6)) - ez(seg(t, 9, 10.4)));
      const e1 = ez(seg(t, 1, 3.8)), e2 = ez(seg(t, 6, 8.6));
      let pos;
      if (t < 4.2) pos = -30 + 30 * e1;
      else if (t < 5.6) pos = -24 * seg(t, 4.2, 5.6);
      else if (t < 9) pos = -24 + 24 * e2;
      else pos = 0;
      q(r, '#car').setAttribute('transform', `translate(200 128) rotate(${rot})`);
      q(r, '#tb').setAttribute('cx', pos);
      q(r, '#tb').classList.toggle('ok', Math.abs(pos) < 2 && (t < 4.2 || t > 8.6));
      q(r, '#f1').classList.toggle('act', t > 1 && t < 3.8); q(r, '#f2').classList.toggle('act', t > 1 && t < 3.8); q(r, '#f3').classList.toggle('act', t > 6 && t < 8.6);
    }
  };

  /* Instrument turned 90 degrees: X and Y should stay within 15 seconds */
  S.rotate90 = {
    dur: 10, caps: [[0, 'Level: X and Y both within 15″'], [1.5, 'Turn the instrument 90°'], [4, 'Check X and Y again: still within 15″'], [6, 'Turn it another 90° (180° total) and check once more'], [8.5, 'If either goes over 15″, level again']],
    svg: `<svg viewBox="0 0 400 300" class="lv"><path d="M125 80 L275 80 L200 218Z" class="tri"/>
      ${[[1, 125, 80], [2, 275, 80], [3, 200, 218]].map(([k, x, y]) => `<g class="fs" transform="translate(${x} ${y})"><circle r="22" class="fsb"/><text y="6">${k}</text></g>`).join('')}
      <g id="ins" transform="translate(200 128)"><rect x="-38" y="-30" width="76" height="60" rx="10" class="insbody"/><rect x="-14" y="-62" width="28" height="44" rx="6" class="insscope"/><rect x="-30" y="30" width="60" height="14" rx="3" class="disp"/></g>
      <g transform="translate(320 150)"><rect x="-58" y="-34" width="116" height="68" rx="8" class="readout"/><text x="-44" y="-8" class="ro">X</text><text id="rx" x="40" y="-8" class="ro rv">0′08″</text><text x="-44" y="22" class="ro">Y</text><text id="ry" x="40" y="22" class="ro rv">0′02″</text></g>
      <path id="rotarr" d="" class="arr big"/></svg>`,
    draw(p, r, t) {
      const rot = 90 * ez(seg(t, 1.5, 3.5)) + 90 * ez(seg(t, 6, 8));
      q(r, '#ins').setAttribute('transform', `translate(200 128) rotate(${rot})`);
      const vals = t < 1.5 ? ['0′08″', '0′02″'] : t < 4 ? ['…', '…'] : t < 6 ? ['-0′05″', '0′09″'] : t < 8 ? ['…', '…'] : ['0′11″', '-0′06″'];
      q(r, '#rx').textContent = vals[0]; q(r, '#ry').textContent = vals[1];
      const turning = (t > 1.5 && t < 3.5) || (t > 6 && t < 8);
      q(r, '#rotarr').setAttribute('d', turning ? 'M200 52 A76 76 0 0 1 276 128 m-8 -10 l8 10 l8 -10' : '');
    }
  };

  window.ANIMS = S;

  /* Runner */
  window.runScene = function (host, name, opts = {}) {
    const sc = S[name]; if (!sc) { host.textContent = 'Missing animation'; return { stop() { } }; }
    host.innerHTML = `<div class="scene"><div class="svgbox">${sc.svg}<div class="endcard" hidden><p>End of this animation</p><div><button class="ec-replay">↺ Replay</button>${opts.isLast || opts.noNext ? '' : '<button class="ec-next">Next step ›</button>'}</div></div></div><div class="scap" aria-live="polite"></div><div class="sctl"><button class="fpp"></button><div class="sbar"><i></i></div></div></div>`;
    const root = host.querySelector('svg'), cap = host.querySelector('.scap'), bar = host.querySelector('.sbar i'), endc = host.querySelector('.endcard'), pp = host.querySelector('.fpp');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let t0 = null, raf, paused = false, pt = 0, lastCap = '', ended = false;
    const setPP = () => { pp.innerHTML = paused || ended ? '<svg viewBox="0 0 20 20"><path d="M5 3l12 7-12 7z"/></svg><span>Play</span>' : '<svg viewBox="0 0 20 20"><rect x="4" y="3" width="4" height="14"/><rect x="12" y="3" width="4" height="14"/></svg><span>Pause</span>'; pp.classList.toggle('paused', paused || ended); };
    function frame(ts) {
      if (t0 === null) t0 = ts - pt * 1000;
      let t = (ts - t0) / 1000;
      if (t >= sc.dur) {
        render(sc.dur - 0.001); pt = 0;
        if (opts.loop) { t0 = ts; raf = requestAnimationFrame(frame); return; }
        if (opts.autoAdvance && opts.autoAdvance()) { opts.onEnd && opts.onEnd(); return; }
        ended = true; endc.hidden = false; setPP(); return;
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
    function start() { cancelAnimationFrame(raf); ended = false; paused = false; endc.hidden = true; t0 = null; setPP(); raf = requestAnimationFrame(frame); }
    endc.querySelector('.ec-replay').onclick = () => { pt = 0; start(); };
    const nb = endc.querySelector('.ec-next'); if (nb) nb.onclick = () => opts.onNext && opts.onNext();
    pp.onclick = () => {
      if (ended) { pt = 0; start(); return; }
      if (paused) start(); else { paused = true; cancelAnimationFrame(raf); setPP(); opts.onPause && opts.onPause(); }
    };
    setPP();
    if (reduce && !opts.force) { render(sc.dur - .01); cap.textContent = sc.caps.map(c => c[1]).join('. Then: '); paused = true; setPP(); }
    else raf = requestAnimationFrame(frame);
    return {
      dur: sc.dur,
      stop() { cancelAnimationFrame(raf); },
      pause() { paused = true; cancelAnimationFrame(raf); setPP(); },
      play() { if (!paused && !ended) return; if (ended) pt = 0; start(); },
      restart() { pt = 0; start(); }
    };
  };
})();
