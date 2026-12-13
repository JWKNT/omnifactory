# A takeoff spot by the Inscriber

I saw the pathfinder repeatedly try to jump under a cable while coming south from the freezer. The two catches are (22,80,-10) and (22,81,-8). The factory home helped once. It still had more than two minutes of cooldown at the next collision. On the second trip I paused the delivery while it held the workshop lock, stopped the walking action, released jump and forward, walked to (23,80,-12) and used the jetpack to (16,80,-4). The walk out took ten ticks. The resumed delivery loaded both Pulsating Iron Ingots in the extractor. By 22,465,857 the autoclave was empty and all four Energetic Thrusters were in storage.

scripts/workshop_walk.py now takes the air route for westbound station visits from that corner. scripts/mk2_progress.py and scripts/nano_wafer_interface.py also avoid the crossing. The takeoff test in scripts/lunar_tritium_centrifuge.py now allows the full player width plus a small margin. Stop any stuck action before retrying. If a jump continues after a cancelled walk, release the movement keys before attempting to land. Keep the recorder on and the lock held.

The new EV mill occupies the old landing site (19,83,-14) above the projector. The actual top is y85. For the additive reactor I found a clear shaft to cobblestone at (19,80,-17) and changed scripts/mk2_additive.py to approach from there.
