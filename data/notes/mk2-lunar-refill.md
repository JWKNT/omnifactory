# Refueling the lunar station

At 22,383,459 I found an empty helium-3 hatch, no ME helium-3, a full carbon hatch and 20,172 mB oxygen plasma between the turbine and storage. The iridium line requires 24,000 mB. Leave that reserve in force. The factory transceiver has 500,000 RF and its receiving drum is empty. The [original link](lunar-transceiver-pair.md) delivered the gas directly into ME after installation. The [rover comparison](ship-furnace-power.md) still favors the lunar station over centrifuging. We have 13 of the 16 original helium rovers in storage.

Take eight rovers through the pedestal in the pressure suit. Use scripts/mk2_progress.py lunar. Check both the gas outlet and converter, read the bus, insert the rovers if empty and bring the player home by cake. Each operation gives 58,000 mB after 12,000 ticks with a 10 percent chance of consuming one rover. Check for delivery while other work continues. Keep the five factory spares and schedule future service with an hour of gas left.

At 22,389,726 the lunar converter held 10,004,096 EU. Bus empty, outlet empty and transceiver at 499,990 RF. After loading all eight I read an active 125 EU/t cycle at 20 of 12,000 ticks. First delivery due at 22,401,819. The cake returned me to the factory at full health and the Hardened Jetpack went back on.

At 22,401,817 I measured all 58,000 mB of helium-3 inside the factory drum. At 22,401,886 the inlet had 750 mB, ME had another 1,000, and the Mk1 was back at 80 million heat. I saw plasma stock increase from 16,284 mB to 17,284 mB at 22,402,112. The two original transceivers still work. Inspect run/mk2-lunar.log for the departure and return readings. The automatic import and the ring's two export buses need no bucket service.
