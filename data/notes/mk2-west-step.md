# A false step over the west furnace return

Several walks between the chemical deck and the southern machines hung at x 0.5, z 10.89. The cable occupies the block but its collision surface is narrower. The player kept trying to climb north, alternating between y80 and y81. A trip to the canola reactor took 2,190 ticks. Even drawing one bucket from the fiber bath and feeding the caster took 1,013 ticks.

I checked the visible surfaces from the south. The two conduits at (0,80,10) and (0,81,10) are on the west annealing return. They need to stay. At 22,449,017 I attached one cobblestone to the south of (0,82,9) to close the space above the second conduit. The player can still stand on the floor at z11 and 12. I verified the new cap and the lower connection with scripts/mk2_west_step.py. Check future walks through that aisle. If it needs to come off, remove only the cobblestone at (0,82,10).

For the crop reactor, scripts/workshop_walk.py now uses the direct flight to the top of the cable at (6,83,-7). The old landing helper would visit the distillery aisle on every flight, including successive deliveries to the same block.

The first direct trip revealed another delay. The jetpack was trying to land at exactly y83 and stopping only when the flight timer ran out. I measured the actual collision surface at y83.625 under both roof approaches. Set the landing search to y84. The second trip, including the old glycerol flight and the corrected acid flight, took 1,657 ticks. Compare a fresh trip before crediting the change.

At 22,971,208 the electric furnace held 28 copper ingots. The fallback tried to descend at (2,80,4) but conduit connectors occupy heights 83 and 84. The trip took 789 ticks before the last walk worked. I verified 34 copper ingots in storage and an empty output. In scripts/workshop_walk.py use the clear column over (3,80,3) and walk to (2,80,4) if the first walk fails. Test the new fallback on the next pickup.
