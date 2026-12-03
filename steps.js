/* Training content. Each step: id, keys (extra search words), title, do[], tip, warn, media[].
   media types: anim (equipment animation), flow (instrument screen walkthrough), live (footscrews driving the tilt screen). */
window.CODES = [
  { code: 'STN', name: 'Station (your setup points 0001, 0002…)', note: 'Use with EDM set to Prism (-30)' },
  { code: 'W', name: 'Wall' },
  { code: 'WC', name: 'Wall corner' },
  { code: 'G', name: 'Glass' },
  { code: 'FR', name: 'Frame' },
  { code: 'A', name: 'Awning' }
];
window.CODES_NOTE = 'Check with your PM for any codes not on this list.';

window.SECTIONS = [
  {
    id: 'legs', title: 'Set up the tripod legs',
    summary: 'A stable, roughly level tripod head before the instrument goes on.',
    steps: [
      {
        id: 'legs-open', keys: 'tripod height clamp knob leica', title: 'Open the tripod and set the height',
        do: [
          'Stand the tripod up with the legs still together and take the cover off the tripod head.',
          'Undo the red clamp knob on each leg and slide the lower leg out until the head is about chin height.',
          'Tighten each red clamp knob once the leg is at length.'
        ],
        tip: 'Chin height means you can look through the eyepiece without bending over, and the legs end up spread at a stable angle.',
        media: [{ type: 'anim', scene: 'tripodExtend', label: 'Animation' }]
      },
      {
        id: 'legs-spread', keys: 'tripod spread', title: 'Spread the legs and level the head by eye',
        do: [
          'Spread the legs evenly, about a metre apart at the feet.',
          'Adjust leg lengths until the tripod head looks level by eye.'
        ],
        tip: 'A level head now means less winding of footscrews later. If a footscrew runs out of thread, the tripod head was too far off level.',
        media: [{ type: 'anim', scene: 'tripodSpread', label: 'Animation' }]
      },
      {
        id: 'legs-tread', keys: 'shoe spike feet', title: 'Push the feet in and check the clamps',
        do: [
          'Stand on the step of each metal shoe to push the spike firmly into the ground.',
          'On hard floors, make sure the feet can’t slide outward.',
          'Check all three red clamp knobs are tight before going any further.'
        ],
        warn: 'Never leave the tripod with a loose clamp. A collapsing leg will drop the instrument.',
        media: [{ type: 'anim', scene: 'tripodTread', label: 'Animation' }]
      }
    ]
  },
  {
    id: 'mount', title: 'Mount and power on',
    summary: 'Sit the instrument on the tripod, secure it and turn it on.',
    steps: [
      {
        id: 'mount-on', keys: 'fixing screw safety', title: 'Mount the total station',
        do: [
          'Lift the instrument out of the case by the carry handle.',
          'Sit it centrally on the tripod head and keep one hand on the handle.',
          'Wind the centre fixing screw up into the tribrach until it’s snug.',
          'Only let go of the handle once the fixing screw is done up.'
        ],
        warn: 'Keep a hand on the handle until the fixing screw is done up.',
        media: [{ type: 'anim', scene: 'mount', label: 'Animation' }]
      },
      {
        id: 'power-on', keys: 'power on start', title: 'Turn it on',
        do: [
          'Press the green power key on the keypad. It starts up on the Tilt screen.',
          'Once it has started, it opens the tilt screen so you can level.',
          'Check the instrument label (e.g. SA-TS-01) matches the one you’ve been booked out.'
        ],
        media: [{ type: 'flow', flow: 'power-on', label: 'Screen' }]
      }
    ]
  },
  {
    id: 'level', title: 'Level the total station',
    summary: 'Rough level with the legs, then fine level with the footscrews to within 15″.',
    steps: [
      {
        id: 'level-legs', keys: 'circular bubble rough', title: 'Rough level with the legs',
        do: [
          'Look at the circular bubble on the tribrach.',
          'Undo one red clamp knob at a time and lengthen or shorten that leg to walk the bubble toward the centre.',
          'Get it inside the circle, or close to it. The footscrews do the rest.'
        ],
        tip: 'The bubble always runs to the high side. If it sits toward a leg, that side is high, so shorten that leg a little (or lengthen the opposite one).',
        media: [{ type: 'anim', scene: 'legLevel', label: 'Animation' }]
      },
      {
        id: 'level-two', keys: 'footscrew thumbs bubble left thumb', title: 'Footscrews 1 and 2: equal and opposite',
        do: [
          'Stand at the front footscrew (screw 3). Turn the instrument so the screen faces you and sits parallel to screws 1 and 2, the two at the back.',
          'Turn screws 1 and 2 at the same time, by the same amount, in opposite directions. Thumbs both go in or both go out.',
          'Keep going until the bubble is centred left to right.'
        ],
        tip: 'The bubble follows your left thumb.',
        media: [{ type: 'anim', scene: 'levelTwo', label: 'Animation' }]
      },
      {
        id: 'level-three', keys: 'footscrew front', title: 'Footscrew 3 on its own',
        do: [
          'Leave screws 1 and 2 alone.',
          'Turn only footscrew 3, the front one in front of you, to move the bubble toward or away from you.',
          'Stop when the bubble is in the centre.'
        ],
        media: [{ type: 'anim', scene: 'levelThree', label: 'Animation' }]
      },
      {
        id: 'level-tilt', keys: 'electronic tilt 15 seconds x y', title: 'Fine level on the tilt screen',
        do: [
          'Watch the electronic tilt screen. X and Y show “****” while it’s still out of range.',
          'Screws 1 and 2, thumbs in or out together: this moves X.',
          'Screw 3 on its own: this moves Y.',
          'Small turns now. Keep going until both X and Y are within 15 seconds (0′15″ or less, plus or minus).'
        ],
        tip: 'The reading goes from **** to a few minutes (e.g. 4′01″), then down to seconds. 0′24″ is not good enough; 0′08″ is. Slow down as the numbers get small.',
        warn: 'Don’t start until both X and Y are within 15″. More than that and your angles will be out.',
        media: [{ type: 'live', label: 'Footscrews and screen' }, { type: 'anim', scene: 'levelTwo', label: 'Footscrews only' }]
      },
      {
        id: 'level-check', keys: '90 degrees rotate prg magnet field open', title: 'Turn it 90° to check, then open MAGNET Field',
        do: [
          'Turn the instrument round 90°, then 180°. X and Y should stay within 15″ each time.',
          'If either goes over 15″, level again with the same steps.',
          'When it’s level, press PRG on the keypad while you’re still on the Tilt screen.',
          'It says “Executing program mode…”, then MAGNET Field loads and opens the home screen.'
        ],
        media: [{ type: 'flow', flow: 'level-check', label: 'Screen' }, { type: 'anim', scene: 'rotate90', label: 'Turn 90° check' }]
      }
    ]
  },
  {
    id: 'prism', title: 'Set up the prism',
    summary: 'Same tripod and levelling routine, then check the prism’s own bubble both ways.',
    steps: [
      {
        id: 'prism-tripod', keys: 'prism tripod', title: 'Set the prism tripod',
        do: [
          'Set up the prism tripod exactly like the instrument: chin height, legs spread, head level by eye.',
          'Stand on each shoe to push it in and check the red clamp knobs.',
          'Mount the tribrach and do up the centre fixing screw.'
        ],
        media: [{ type: 'anim', scene: 'tripodSpread', label: 'Animation' }]
      },
      {
        id: 'prism-seat', keys: 'lock lever tribrach', title: 'Seat the prism and lock it',
        do: [
          'Line up the prism carrier’s three lugs with the holes in the tribrach and drop it in.',
          'Turn the tribrach locking lever round to lock.',
          'Gently lift the prism. It shouldn’t come out.'
        ],
        media: [{ type: 'anim', scene: 'prismSeat', label: 'Animation' }]
      },
      {
        id: 'prism-level', keys: 'micro level circular bubble footscrew prism', title: 'Level with the micro level',
        do: [
          'Look at the micro level (the small circular bubble) on the prism tribrach.',
          'Stand at screw 3. Screws 1 and 2, thumbs in or out together, to centre it side to side.',
          'Then screw 3 on its own to centre it front to back.'
        ],
        tip: 'Same rule as the instrument: the bubble follows your left thumb.',
        media: [{ type: 'anim', scene: 'prismLevel', label: 'Animation' }]
      },
      {
        id: 'prism-check', keys: 'horizontal tube bubble 90 degrees prism check', title: 'Check the prism bubble, turn 90° and check again',
        do: [
          'Turn the prism so its horizontal (tube) bubble lines up with screws 1 and 2. Centre it with screws 1 and 2, thumbs in or out together.',
          'Turn the prism 90° so the bubble points at screw 3. Centre it with screw 3 only.',
          'Turn it back 90°. If the bubble has moved, repeat until it stays centred both ways.'
        ],
        tip: 'Checking both ways is what tells you it’s really level. One direction on its own can look fine and still be out.',
        media: [{ type: 'anim', scene: 'prismCheck', label: 'Animation' }]
      },
      {
        id: 'prism-aim', keys: 'sight prism face', title: 'Point the prism at the instrument',
        do: [
          'Turn the prism to face the total station.',
          'Look along the sight on top of the prism and line it up on the instrument’s telescope.',
          'Tilt the prism so its face is square to the instrument, then nip up the knob.'
        ],
        media: [{ type: 'anim', scene: 'prismAim', label: 'Animation' }]
      }
    ]
  },
  {
    id: 'job', title: 'Start the job in MAGNET Field',
    summary: 'Laser on, create the job, set your station and point roughly north.',
    steps: [
      {
        id: 'laser-on', keys: 'laser pointer light key red dot', title: 'Turn the laser pointer on',
        do: [
          'On the MAGNET Field home screen, press and hold the light key ☼ on the keypad (between ★ and the green power key).',
          'The laser pointer comes on. You’ll see a red dot where the telescope points.',
          'Press and hold the light key again to turn it off.'
        ],
        tip: 'The red dot makes it much easier to find the prism, especially indoors or in poor light.',
        warn: 'The laser is Class 3R (see the yellow label). Never point it at anyone’s eyes.',
        media: [{ type: 'flow', flow: 'laser-on', label: 'Screen' }]
      },
      {
        id: 'job-new', keys: 'new job name', title: 'Create a new job',
        do: [
          'Home screen: tap Job, then New Job.',
          'The last job name is highlighted. Type the job number on the keypad (e.g. 12345). It replaces the old name.',
          'Tap the Name box, type a space and the job name (e.g. SAMPLE), then tap the green ✓ on the keyboard.',
          'Tap the green ✓ at the top to create the job.',
          'When Import Status says “Import successfully finished”, tap Close. The job name shows at the top of the home screen.'
        ],
        media: [{ type: 'flow', flow: 'job-new', label: 'Screen' }]
      },
      {
        id: 'job-station', keys: 'setup backsight occupation add point coordinates stn', title: 'Set the station point',
        do: [
          'Home screen: tap Setup, then Backsight.',
          'Tap the Point box under Occupation Point, type the station number (0001) and tap the green ✓.',
          'Under Backsight Point, tap the Point button so it changes to Azimuth (0°00′00″). Tap Next >>.',
          '“Occupation point not found” means it’s a new point. Tap Close and Add Point opens.',
          'In Add Point, tap Code, type STN and tap ✓. Tap North, East and Elev in turn. The number is highlighted, so just type over it (1000, 2000 and 500) and tap ✓ each time.',
          'Tap the green ✓ at the top to save the point.'
        ],
        media: [{ type: 'flow', flow: 'job-station', label: 'Screen' }]
      },
      {
        id: 'job-backsight', keys: 'north azimuth set meas dist untick', title: 'Point roughly north and Set',
        do: [
          'On Backsight: Normal, check Occ is 0001 and Azimuth is 0°00′00″.',
          'Turn the instrument so the telescope points roughly north. A phone compass is fine.',
          'Untick Meas Dist. There’s no prism to measure to on this first setup.',
          'Still pointing north? Tap Set.',
          'A summary shows while it saves, then it goes back to the home screen by itself.'
        ],
        tip: 'Azimuth 0°00′00″ means north. Pointing roughly north now keeps your survey the right way up on the plan.',
        media: [{ type: 'flow', flow: 'job-backsight', label: 'Screen' }]
      }
    ]
  },
  {
    id: 'shoot', title: 'Sight and measure',
    summary: 'Shoot the next station prism first, then the walls reflectorless.',
    steps: [
      {
        id: 'shoot-focus', keys: 'parallax focus eyepiece crosshair safety sun', title: 'Focus the crosshairs, then the prism',
        do: [
          'Point the telescope at a bright, plain background (a wall or light sky) and turn the eyepiece ring until the crosshairs are sharp and black.',
          'Use the sight on top of the telescope, or the laser dot, to point roughly at the prism.',
          'Turn the focusing ring until the prism is sharp.',
          'Use the fine motion knobs to put the crosshair on the centre of the prism.'
        ],
        tip: 'Move your eye slightly. If the crosshair seems to slide across the prism, refocus. That’s parallax.',
        warn: 'Never point the telescope at the sun.',
        media: [{ type: 'anim', scene: 'reticle', label: 'Animation' }]
      },
      {
        id: 'shoot-prism', keys: 'topo prism -30 stn next station 0002', title: 'Shoot the prism for your next station',
        do: [
          'Home screen: tap Survey, then Topo.',
          'Tap the Point box and type the next station number: 0002 (then 0003, 0004 and so on at each setup). Tap the green ✓.',
          'Tap the Code box, type STN and tap the green ✓.',
          'Tap EDM at the top and check Prism has the tick. The prism icon next to the height box shows -30.',
          'Sight the centre of the prism carefully and press ENT to measure.'
        ],
        warn: 'From now on don’t touch that prism tripod. The instrument goes into that same tribrach when you move.',
        media: [{ type: 'flow', flow: 'shoot-prism', label: 'Screen' }, { type: 'anim', scene: 'leapfrog', label: 'Where it fits' }]
      },
      {
        id: 'shoot-detail', keys: 'reflectorless walls glass doors frame awning 1000 codes detail', title: 'Change to reflectorless and shoot the walls',
        do: [
          'Tap EDM at the top and pick Non-Prism. You’re shooting the building now, not a prism.',
          'Tap Point and start the detail at 1000 for station 0001 (2000 at 0002, 3000 at 0003, and so on).',
          'Tap Code and type the code for what you’re shooting: W for wall, G for glass and so on. Open the code list if you’re not sure.',
          'Aim at the spot and press ENT. The point number counts up by itself.',
          'Work your way round: walls, wall corners, glass, frames, doors, awnings. Change the code every time the thing you’re shooting changes.'
        ],
        tip: 'Starting each station at 1000, 2000, 3000 means you can tell straight away which setup a point came from.',
        media: [{ type: 'flow', flow: 'shoot-detail', label: 'Screen' }]
      }
    ]
  },
  {
    id: 'move', title: 'Move to the next setup',
    summary: 'Swap instrument and prism between tribrachs so neither point moves.',
    steps: [
      {
        id: 'move-unlock', keys: 'tribrach lever lift unlock', title: 'Unlock and lift the instrument',
        do: [
          'Leave it on in Topo. The tilt screen pops up when you lift it. That’s normal.',
          'Hold the carry handle, then turn the tribrach locking lever to unlock.',
          'Lift the instrument straight up. Leave the tribrach on the tripod.'
        ],
        warn: 'Always hold the handle before you unlock the lever.',
        media: [{ type: 'anim', scene: 'unlock', label: 'Animation' }]
      },
      {
        id: 'move-swap', keys: 'leapfrog swap tribrach forced centring move', title: 'Swap the prism and instrument',
        do: [
          'The tripods and tribrachs stay exactly where they are. Only the instrument and prism swap.',
          'Carry the instrument by the handle to the prism tripod (your new station, 0002).',
          'Unlock and lift the prism out of that tribrach.',
          'Drop the instrument into the tribrach and lock the lever. Keep hold of the handle until it’s locked, then give it a gentle lift to check.',
          'Take the prism back and lock it into the tribrach you just left (0001). That’s your backsight now.'
        ],
        tip: 'Because the tribrachs don’t move, the point you shot is exactly where the instrument now sits.',
        media: [{ type: 'anim', scene: 'leapfrog', label: 'Animation' }]
      },
      {
        id: 'move-relevel', keys: 'tilt relevel 15 seconds 90', title: 'Re-check level at both ends',
        do: [
          'In Sideshot, press ★ on the keypad. Remote Control Tilt opens. Touch up the footscrews until X and Y are both within 15″.',
          'Turn the instrument 90° and check again, then tap the back arrow at the top right.',
          'At the prism, check the micro level and the tube bubble both ways (90° check), and turn the prism to face the instrument.'
        ],
        media: [{ type: 'flow', flow: 'move-relevel', label: 'Screen' }, { type: 'anim', scene: 'prismCheck', label: 'Prism bubble check' }]
      }
    ]
  },
  {
    id: 'site', title: 'New setup and site checks',
    summary: 'Backsight to where you came from and check dEast, dNorth and dElev are within 5 mm.',
    steps: [
      {
        id: 'site-backsight', keys: 'setup backsight occupation 0002 0001 hi', title: 'Set up on the new station',
        do: [
          'In Sideshot tap the red ▶, then Setup, then Backsight.',
          'Tap the Point box under Occupation Point. Tap ⌫ to delete the last digit and type 2 so it reads 0002 (the station you’re on now). Tap the green ✓.',
          'If the button under Backsight Point says Azimuth, tap it so it says Point.',
          'Tap the Point box under Backsight Point, type where you came from (0001) and tap the green ✓.',
          'Check HI, the target height and the prism icon (-30), then tap Next >>.'
        ],
        tip: 'The example screens use 0.000 for HI and target height. Use the heights your job needs, and ask your PM if you’re not sure.',
        media: [{ type: 'flow', flow: 'site-backsight', label: 'Screen' }]
      },
      {
        id: 'site-sight', keys: 'laser find prism backsight', title: 'Sight the backsight prism',
        do: [
          'Turn to the prism at 0001 and focus on it.',
          'Use the laser pointer if you’re struggling to find it. The red dot shows on the prism.',
          'Put the crosshair on the centre of the prism.'
        ],
        tip: 'Hold the light key ☼ to turn the laser on (see step “Turn the laser pointer on”).',
        warn: 'Never point the laser at anyone’s eyes.',
        media: [{ type: 'anim', scene: 'reticleLaser', label: 'Animation' }]
      },
      {
        id: 'site-check', keys: 'tolerance error check dnorth deast delev 5mm', title: 'Measure, check the errors, then Set',
        do: [
          'Tick Meas Dist so it measures to the backsight, not just the angle.',
          'Sight the centre of the prism on 0001 and tap Set.',
          'The results list opens. Tap ▼ on the scroll bar to get down to dNorth, dEast and dElev.',
          'Each must be 0.005 m (5 mm) or less, plus or minus. All within 5 mm: tap ✕ to close and carry on.',
          'Any over 5 mm: stop and call your PM. Don’t carry on shooting.'
        ],
        warn: 'Over 5 mm on dNorth, dEast or dElev: stop and call your PM before you do anything else.',
        media: [{ type: 'flow', flow: 'site-check', label: 'Screen' }]
      },
      {
        id: 'site-carry', keys: 'next station 0003 2000 reflectorless carry on', title: 'Shoot the next prism, then the walls',
        do: [
          'Same pattern as the first station. Shoot the prism for the next station first: Point 0003, Code STN, EDM set to Prism (-30), press ENT.',
          'Then tap EDM, pick Non-Prism, and start the detail at 2000 (3000 at 0003, and so on).',
          'Shoot walls, corners, glass, frames, doors and awnings with the right codes.',
          'To move again, go back to “Unlock and lift the instrument”.'
        ],
        media: [{ type: 'flow', flow: 'site-carry', label: 'Screen' }]
      }
    ]
  }
];
