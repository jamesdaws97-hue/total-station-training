/* Training content. Each step: id, title, do[] (instructions), tip, warn,
   media: [{type:'anim'|'screen', ...}]: first item shows by default. */
window.SECTIONS = [
  {
    id: 'legs', title: 'Set up the tripod legs',
    summary: 'Get a stable, roughly level tripod head before the instrument goes on.',
    steps: [
      {
        id: 'legs-open', keys: 'tripod height clamp', title: 'Open the tripod and set the height',
        do: [
          'Stand the tripod up with the legs still together and take the cover off the tripod head.',
          'Undo the leg clamps and slide each leg out until the head is about chin height.',
          'Tighten each clamp once the leg is at length.'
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
        tip: 'A level head now means less winding of footscrews later. If a footscrew runs out of thread, your tripod head was too far off level.',
        media: [{ type: 'anim', scene: 'tripodSpread', label: 'Animation' }]
      },
      {
        id: 'legs-tread', title: 'Push the feet in and check clamps',
        do: [
          'Tread each foot firmly into the ground using the step on the leg.',
          'On hard floors, make sure the feet can’t slide outward.',
          'Check all three leg clamps are tight before going any further.'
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
        id: 'mount-on', keys: 'safety fixing screw', title: 'Mount the total station',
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
        id: 'power-on', title: 'Turn it on',
        do: [
          'Press the power key. The Sokkia screen shows “Starting…”.',
          'Once it has started, it opens the tilt screen so you can level.',
          'Check the instrument label (e.g. SA-TS-01) matches the one you’ve been booked out.'
        ],
        media: [
          { type: 'screen', screens: ['boot', 'tilt-out'], label: 'Screen' }
        ]
      }
    ]
  },
  {
    id: 'level', title: 'Level the total station',
    summary: 'Rough level with the legs, then fine level with the three footscrews.',
    steps: [
      {
        id: 'level-legs', title: 'Rough level with the legs',
        do: [
          'Look at the circular bubble on the tribrach.',
          'Lengthen or shorten one leg at a time to walk the bubble toward the centre.',
          'Get it inside the circle, or close to it. The footscrews do the rest.'
        ],
        tip: 'The bubble always runs to the high side. If it sits toward a leg, that side is high, so shorten that leg a little (or lengthen the opposite one).',
        media: [{ type: 'anim', scene: 'legLevel', label: 'Animation' }]
      },
      {
        id: 'level-two', keys: 'footscrew thumbs bubble', title: 'Footscrews 1 and 2: equal and opposite',
        do: [
          'Turn the instrument so the screen is parallel to footscrews 1 and 2, and stand facing them. Screw 3 is the one furthest from you.',
          'Turn screws 1 and 2 at the same time, by the same amount, in opposite directions. Thumbs both go in or both go out.',
          'Keep going until the bubble is centred left to right.'
        ],
        tip: 'Thumbs in together or thumbs out together. The bubble follows your left thumb.',
        media: [{ type: 'anim', scene: 'levelTwo', label: 'Animation' }]
      },
      {
        id: 'level-three', keys: 'footscrew bubble', title: 'Footscrew 3 on its own',
        do: [
          'Leave screws 1 and 2 alone.',
          'Turn only footscrew 3 (the one furthest from you) to move the bubble toward or away from you.',
          'Stop when the bubble is in the centre.'
        ],
        media: [{ type: 'anim', scene: 'levelThree', label: 'Animation' }]
      },
      {
        id: 'level-tilt', keys: 'electronic bubble footscrew', title: 'Fine level on the tilt screen',
        do: [
          'Watch the electronic tilt screen. X and Y show “****” while it’s still out of range.',
          'Repeat the same moves: screws 1 and 2 equal and opposite for one axis, screw 3 for the other.',
          'Small turns now. Keep going until both X and Y read close to 0°00′00″.'
        ],
        tip: 'The reading goes from **** to a few minutes (e.g. 4′01″), then down to seconds (e.g. 0′24″ and 0′02″). Slow down as the numbers get small.',
        media: [
          { type: 'screen', screens: ['tilt-out', 'tilt-mid', 'tilt-ok'], label: 'Screen' },
          { type: 'anim', scene: 'levelTwo', label: 'Animation' }
        ]
      },
      {
        id: 'level-check', title: 'Check it and open MAGNET Field',
        do: [
          'Turn the instrument round 90° and 180°. Readings should stay close to zero.',
          'If they drift, level again with the same steps.',
          'When it’s level, close the tilt screen. MAGNET Field loads and opens the home screen.'
        ],
        media: [
          { type: 'screen', screens: ['tilt-ok', 'mfield', 'home'], label: 'Screen' }
        ]
      }
    ]
  },
  {
    id: 'prism', title: 'Set up the prism',
    summary: 'Same tripod and levelling routine, using the micro level on the prism tribrach.',
    steps: [
      {
        id: 'prism-tripod', title: 'Set the prism tripod',
        do: [
          'Set up the prism tripod exactly like the instrument: chin height, legs spread, head level by eye.',
          'Tread the feet in and check the clamps.',
          'Mount the tribrach and do up the centre fixing screw.'
        ],
        media: [{ type: 'anim', scene: 'tripodSpread', label: 'Animation' }]
      },
      {
        id: 'prism-seat', title: 'Seat the prism and lock it',
        do: [
          'Line up the prism carrier’s three lugs with the holes in the tribrach and drop it in.',
          'Turn the tribrach locking lever round to lock.',
          'Gently lift the prism. It shouldn’t come out.'
        ],
        media: [{ type: 'anim', scene: 'prismSeat', label: 'Animation' }]
      },
      {
        id: 'prism-level', keys: 'micro level bubble footscrew prism', title: 'Level with the prism micro level',
        do: [
          'Look at the micro level (the small circular bubble) on the prism tribrach.',
          'Footscrews 1 and 2 equal and opposite to centre the bubble side to side.',
          'Then footscrew 3 on its own to centre it front to back.',
          'Repeat until the bubble sits in the middle of the ring.'
        ],
        tip: 'Same rule as the instrument: thumbs in or out together on 1 and 2, and the bubble follows your left thumb.',
        media: [{ type: 'anim', scene: 'prismLevel', label: 'Animation' }]
      },
      {
        id: 'prism-aim', title: 'Point the prism at the instrument',
        do: [
          'Turn the prism to face the total station.',
          'Look along the sight on top of the prism and line it up on the instrument’s telescope.',
          'Tilt the prism so its face is square to the instrument, then nip up the knob.'
        ],
        media: [
          { type: 'anim', scene: 'prismAim', label: 'Animation' }
        ]
      }
    ]
  },
  {
    id: 'job', title: 'Start the job in MAGNET Field',
    summary: 'Create the job, set your station and backsight.',
    steps: [
      {
        id: 'job-new', title: 'Create a new job',
        do: [
          'From the home screen tap Job, then New Job.',
          'Type the job name: job number and name, e.g. 95248 SAMPLE.',
          'Tap Next through the setup pages, then finish. MAGNET creates the job and goes back to the home screen with the job name at the top.'
        ],
        media: [
          { type: 'screen', screens: ['home-job', 'job-menu', 'new-job', 'home-new'], label: 'Screen' }
        ]
      },
      {
        id: 'job-station', title: 'Set the station point',
        do: [
          'Tap Setup, then Backsight.',
          'Type the occupation point number (e.g. 0001). If it’s a new point you’ll get “Occupation point not found”. Tap to add it.',
          'In Add Point, set code STN and enter the coordinates. The example uses assumed values: North 1000.000, East 2000.000.',
          'Tick to save the point.'
        ],
        media: [
          { type: 'screen', screens: ['home-setup', 'occ-warning', 'add-point'], label: 'Screen' }
        ]
      },
      {
        id: 'job-backsight', keys: 'azimuth', title: 'Set the first backsight',
        do: [
          'On the Backsight form there’s no second point yet, so tap the Point button under Backsight Point. It changes to Azimuth.',
          'Enter 0°00′00″ and tap Next.',
          'Sight your backsight direction and tap Set.',
          'Check the summary (occupation point, backsight, azimuth) and accept it.'
        ],
        tip: 'Starting on an assumed grid with a 0° azimuth is fine for a simple job. Every later setup uses a real backsight to a point you measured.',
        media: [
          { type: 'screen', screens: ['bs-azimuth', 'bs-first', 'bs-summary'], label: 'Screen' }
        ]
      }
    ]
  },
  {
    id: 'shoot', title: 'Sight and measure',
    summary: 'Focus properly, then take shots in Topo.',
    steps: [
      {
        id: 'shoot-focus', keys: 'parallax focus eyepiece safety', title: 'Focus the crosshairs, then the prism',
        do: [
          'Point the telescope at a bright, plain background (a wall or light sky) and turn the eyepiece ring until the crosshairs are sharp and black.',
          'Use the sight on top of the telescope to point roughly at the prism.',
          'Turn the focusing ring until the prism is sharp.',
          'Use the fine motion knobs to put the crosshair on the centre of the prism.'
        ],
        tip: 'Move your eye slightly. If the crosshair seems to slide across the prism, refocus. That’s parallax.',
        warn: 'Never point the telescope at the sun.',
        media: [
          { type: 'anim', scene: 'reticle', label: 'Animation' }
        ]
      },
      {
        id: 'shoot-topo', title: 'Open Topo',
        do: [
          'From the home screen tap Survey, then Topo.',
          'The Sideshot - Direct screen opens with Point, Code and target height.'
        ],
        media: [
          { type: 'screen', screens: ['home-survey', 'survey-menu', 'sideshot'], label: 'Screen' }
        ]
      },
      {
        id: 'shoot-measure', title: 'Name, code and measure a point',
        do: [
          'Check the point number. It counts up by itself after each shot.',
          'Pick or type the code (e.g. W for wall, STN for a station).',
          'Check the target height matches the prism you’re shooting, sight the prism and press Meas.'
        ],
        media: [
          { type: 'screen', screens: ['sideshot', 'keyboard', 'sideshot-done'], label: 'Screen' }
        ]
      },
      {
        id: 'shoot-next', title: 'Shoot your next station',
        do: [
          'Before you move, shoot the prism sitting where your next setup will go.',
          'Give it the next point number (e.g. 0002) and code STN.',
          'Measure it carefully. This point becomes your next occupation point.'
        ],
        warn: 'Don’t touch the prism tripod after you’ve shot it. The instrument goes into that same tribrach.',
        media: [
          { type: 'anim', scene: 'leapfrog', label: 'Animation' }
        ]
      }
    ]
  },
  {
    id: 'move', title: 'Move to the next setup',
    summary: 'Swap instrument and prism between tribrachs so neither point moves.',
    steps: [
      {
        id: 'move-plan', keys: 'leapfrog swap tribrach forced centring', title: 'How the move works',
        do: [
          'The tripods and tribrachs stay exactly where they are.',
          'The instrument moves into the prism’s tribrach (new station 0002).',
          'The prism moves into the instrument’s old tribrach (backsight 0001).'
        ],
        tip: 'Because the tribrachs don’t move, the point you just shot is exactly where the instrument now sits.',
        media: [{ type: 'anim', scene: 'leapfrog', label: 'Animation' }]
      },
      {
        id: 'move-unlock', keys: 'tribrach lever lift', title: 'Unlock and lift the instrument',
        do: [
          'Leave it on in Topo. The tilt screen pops up when you lift it. That’s normal.',
          'Hold the carry handle, then turn the tribrach locking lever to unlock.',
          'Lift the instrument straight up. Leave the tribrach on the tripod.'
        ],
        warn: 'Always hold the handle before you unlock the lever.',
        media: [
          { type: 'anim', scene: 'unlock', label: 'Animation' }
        ]
      },
      {
        id: 'move-swap', keys: 'leapfrog tribrach', title: 'Swap the prism and instrument',
        do: [
          'Carry the instrument by the handle to the prism tripod.',
          'Unlock and lift the prism out of that tribrach.',
          'Drop the instrument into the tribrach and lock the lever. Keep hold of the handle until it’s locked, then give it a gentle lift to check.',
          'Take the prism back and lock it into the tribrach you just left.'
        ],
        media: [
          { type: 'anim', scene: 'leapfrog', label: 'Animation' }
        ]
      },
      {
        id: 'move-relevel', title: 'Re-check level at both ends',
        do: [
          'Check the tilt screen and touch up the footscrews until X and Y are close to 0.',
          'Check the micro level on the prism tribrach and touch it up.',
          'Turn the prism to face the instrument.'
        ],
        tip: 'You can open the tilt screen from Topo: tap ▶ (menu), then Tilt.',
        media: [
          { type: 'screen', screens: ['menu-tilt', 'tilt-ok'], label: 'Screen' },
          { type: 'anim', scene: 'prismLevel', label: 'Animation' }
        ]
      }
    ]
  },
  {
    id: 'site', title: 'New setup and site checks',
    summary: 'Backsight to the point you came from and check the errors before you carry on.',
    steps: [
      {
        id: 'site-backsight', keys: 'HI height instrument target', title: 'Set up on the new station',
        do: [
          'In Topo, open the menu and tap Setup, then Backsight.',
          'Occupation point: the station you just shot (0002). Check the HI.',
          'Backsight point: where you came from (0001). Check the target height.',
          'Tap Next.'
        ],
        tip: 'The example screens use 0.000 for HI and target height. Use the heights your job needs, and ask your PM if you’re not sure.',
        media: [
          { type: 'screen', screens: ['menu-backsight', 'bs-form'], label: 'Screen' }
        ]
      },
      {
        id: 'site-sight', keys: 'laser safety', title: 'Sight the backsight prism',
        do: [
          'Turn to the prism at 0001 and focus on it.',
          'Turn the laser pointer on if you’re struggling to find it. The red dot shows on the prism.',
          'Put the crosshair on the centre of the prism.'
        ],
        tip: 'The laser pointer is handy indoors or in poor light. Turn it off once you’re on the prism.',
        warn: 'The laser is Class 3R (see the yellow label). Never point it at anyone’s eyes.',
        media: [
          { type: 'anim', scene: 'reticleLaser', label: 'Animation' }
        ]
      },
      {
        id: 'site-check', keys: 'tolerance error check backsight', title: 'Measure, check the errors, then Set',
        do: [
          'Tick Meas Dist so it measures to the backsight, not just the angle.',
          'Tap Check. MAGNET compares what it measured with the stored point.',
          'Read the HD Error (horizontal) and VD Error (vertical).',
          'If they’re within your job tolerance, close the results (✕) to go back to Backsight: Normal and tap Set. If not, don’t Set. Work through the list below.'
        ],
        warn: 'Big errors usually mean: wrong point number, wrong HI or target height, a tripod bumped during the move, or not level. Fix it and Check again. The numbers on the example screen are not a pass mark. Ask your PM for the tolerance on your job.',
        media: [
          { type: 'screen', screens: ['bs-normal', 'bs-results'], label: 'Screen' }
        ]
      },
      {
        id: 'site-carry', title: 'Carry on surveying',
        do: [
          'After Set, you’re back in Sideshot - Direct on the new station.',
          'Keep shooting: check the point number, code and target height each time.',
          'To move again, go back to “Shoot your next station”.'
        ],
        media: [
          { type: 'screen', screens: ['sideshot', 'sideshot-done'], label: 'Screen' }
        ]
      }
    ]
  }
];
