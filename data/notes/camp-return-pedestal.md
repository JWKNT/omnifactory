# Camp to factory by pedestal

The spare ninth basic Dislocator is mounted at (-174,64,205), beside the overworld camp spawn. Its destination is the factory landing at (3,80,3) in dimension 119. Stand one block south of the pedestal and use it with the scanner in hand. The first crossing reached the factory at tick 21,207,472. Eight unbound basics remain reserved for the engines.

The pedestal used one ordinary stone block, two slabs, one pressure plate and one blaze powder. A trip back from a distant overworld vein can use /spawn, then the pedestal during a factory-home cooldown. The crossing is commissioned. The full underground-to-spawn return still needs a field test. scripts/travel.py handles this route and scripts/camp_return_pedestal.py records a successful crossing.

The first trip from the lapis stair exposed a second timer. The factory home had 4m15s left and /spawn had 26s left. The earlier travel routine retried /spawn with eight seconds left and missed the crossing. It now reads the spawn timer, waits for that shorter cooldown when it saves time, verifies arrival near the pedestal, and crosses. This underground retry awaits another field trip.

The next redstone survey reached the east library wall at (−137,147,276), where the player could see oak planks under a stone slab. The high approach could not reach the grass landing. The return via spawn and the pedestal succeeded at tick 21,224,167. For the next ore trip, follow the existing sapphire bridge to (−173,24,239) and tunnel toward the surveyed ore faces. The miner now brings a spare ordinary pick for when the drill runs low.
