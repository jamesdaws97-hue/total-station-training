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
        tip: 'A level head now means less winding of footscrews later. If a footscrew runs out of thread, your tripod head was too far off level.',
        media: [{ type: 'anim', scene: 'tripodSpread', label: 'Animation' }]
      },
      {
        id: 'legs-tread', title: 'Push the feet in and check clamps',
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
          'Press the green power key on the keypad. The Sokkia screen shows “Starting…”.',
          'Once it has started, it opens the tilt screen so you can level.',
          'Check the instrument label (e.g. SA-TS-01) matches the one you’ve been booked out.'
        ],
        media: [{ type: 'flow', flow: 'power-on', label: 'Screen' }]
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
          'Undo one red clamp knob at a time and lengthen or shorten that leg to walk the bubble toward the centre.',
          'Get it inside the circle, or close to it. The footscrews do the rest.'
        ],
        tip: 'The bubble always runs to the high side. If it sits toward a leg, that side is high, so shorten that leg a little (or lengthen the opposite one).',
        media: [{ type: 'anim', scene: 'legLevel', label: 'Animation' }]
      },
      {
        id: 'level-two', keys: 'footscrew thumbs bubble', title: 'Footscrews 1 and 2: equal and opposite',
        do: [
          'Stand at the front footscrew (screw 3). Turn the instrument so the screen faces you and sits parallel to screws 1 and 2, the two at the back.',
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
          'Turn only footscrew 3, the front one in front of you, to move the bubble toward or away from you.',
          'Stop when the bubble is in the centre.'
        ],
        media: [{ type: 'anim', scene: 'levelThree', label: 'Animation' }]
      },
      {
        id: 'level-tilt', keys: 'electronic bubble footscrew', title: 'Fine level on the tilt screen',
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
        id: 'level-check', title: 'Check it and open MAGNET Field',
        do: [
          'Turn the instrument round 90° and 180°. X and Y should stay within 15″.',
          'If they drift, level again with the same steps.',
          'When it’s level, tap BACK. MAGNET Field loads and opens the home screen.'
        ],
        media: [{ type: 'flow', flow: 'level-check', label: 'Screen' }]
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
          'Home screen: tap Job, then New Job.',
          'Tap the Name box, tap Clear, and type the job number and name (e.g. 95248 SAMPLE). Tap ✓.',
          'Tap the green ✓ at the top to create the job.',
          'When Import Status says “Import successfully finished”, tap Close. The job name shows at the top of the home screen.'
        ],
        media: [{ type: 'flow', flow: 'job-new', label: 'Screen' }]
      },
      {
        id: 'job-station', title: 'Set the station point',
        do: [
          'Home screen: tap Setup, then Backsight.',
          'Tap the Occupation Point box, type the station number (e.g. 0001) and tap ✓.',
          'Under Backsight Point, tap the Point button so it changes to Azimuth (0°00′00″). Tap Next.',
          '“Occupation point not found” means it’s a new point. Tap Next to add it.',
          'In Add Point, set Code to STN and enter North, East and Elev. The example uses assumed values: 1000, 2000 and 500.',
          'Tap the green ✓ to save the point.'
        ],
        media: [{ type: 'flow', flow: 'job-station', label: 'Screen' }]
      },
      {
        id: 'job-backsight', keys: 'azimuth', title: 'Set the first backsight',
        do: [
          'On Backsight: Normal, check Occ is 0001 and Azimuth is 0°00′00″.',
          'Sight your backsight direction and tap Set.',
          'Check the summary (occupation point, azimuth, HA) and tap ✓. You’re back on the home screen.'
        ],
        tip: 'Starting on an assumed grid with a 0° azimuth is fine for a simple job. Every later setup uses a real backsight to a point you measured.',
        media: [{ type: 'flow', flow: 'job-backsight', label: 'Screen' }]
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
          'Home screen: tap Survey, then Topo.',
          'The Sideshot - Direct screen opens with Point, Code and target height (Ht).'
        ],
        media: [{ type: 'flow', flow: 'shoot-topo', label: 'Screen' }]
      },
      {
        id: 'shoot-measure', title: 'Name, code and measure a point',
        do: [
          'Tap the Point box to change the point number if you need to. It counts up by itself after each shot.',
          'Tap the Code box and type the code (e.g. W for wall, STN for a station). Tap ✓.',
          'Check the target height matches the prism you’re shooting, sight the prism and press ENT to measure.'
        ],
        media: [{ type: 'flow', flow: 'shoot-measure', label: 'Screen' }]
      },
      {
        id: 'shoot-next', title: 'Shoot your next station',
        do: [
          'Before you move, shoot the prism sitting where your next setup will go.',
          'Tap Point and type the next station number (e.g. 0002). Tap Code and type STN.',
          'Sight the centre of the prism carefully and press ENT. This point becomes your next occupation point.'
        ],
        warn: 'Don’t touch the prism tripod after you’ve shot it. The instrument goes into that same tribrach.',
        media: [{ type: 'flow', flow: 'shoot-next', label: 'Screen' }, { type: 'anim', scene: 'leapfrog', label: 'Animation' }]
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
          'In Topo tap ▶, then Tilt. Touch up the footscrews until X and Y are both within 15″, then tap BACK.',
          'Check the micro level on the prism tribrach and touch it up.',
          'Turn the prism to face the instrument.'
        ],
        tip: 'You can open the tilt screen from Topo: tap ▶ (menu), then Tilt.',
        media: [{ type: 'flow', flow: 'move-relevel', label: 'Screen' }, { type: 'anim', scene: 'prismLevel', label: 'Prism level' }]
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
          'In Topo tap ▶, then Setup, then Backsight.',
          'Tap the Occupation Point box, Clear it, type the station you’re on now (0002) and tap ✓.',
          'If the button under Backsight Point says Azimuth, tap it so it says Point.',
          'Tap the Backsight Point box, type where you came from (0001) and tap ✓.',
          'Check HI and Ht, then tap Next.'
        ],
        tip: 'The example screens use 0.000 for HI and target height. Use the heights your job needs, and ask your PM if you’re not sure.',
        media: [{ type: 'flow', flow: 'site-backsight', label: 'Screen' }]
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
          'Sight the prism on 0001 and tap Check. MAGNET compares what it measured with the stored point.',
          'Read the HD Error (horizontal) and VD Error (vertical).',
          'If they’re within your job tolerance, tap ✕ to close the results, then tap Set. If not, don’t Set. Work through the list below.'
        ],
        warn: 'Big errors usually mean: wrong point number, wrong HI or target height, a tripod bumped during the move, or not level. Fix it and Check again. The numbers on the example screen are not a pass mark. Ask your PM for the tolerance on your job.',
        media: [{ type: 'flow', flow: 'site-check', label: 'Screen' }]
      },
      {
        id: 'site-carry', title: 'Carry on surveying',
        do: [
          'After Set, you’re back in Sideshot - Direct on the new station.',
          'Keep shooting: check the point number, code and target height each time, then press ENT.',
          'To move again, go back to “Shoot your next station”.'
        ],
        media: [{ type: 'flow', flow: 'site-carry', label: 'Screen' }]
      }
    ]
  }
];
