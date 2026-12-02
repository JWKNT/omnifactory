# Automatic plates from the Thermal Compactor

The Thermal Compactor at (11,82,6) makes an Enderpearl Plate from one pearl for each Elite Component. The turbine needs three Blue Steel Plates. The compactor turns three ingots into those plates. Hand hammering takes six ingots. The HV extruder can also use three ingots, but would need a plate die and a change from its current work.

An Emerald Plate left in the output held up the next pearl. Both existing Fluix cable segments immediately east of the compactor and east of its empty top are online. The compactor exposes a single output slot on the east and a single input slot on top. Put an ME Import Bus on the west face of the lower cable at (12,82,6), then a downward-facing processing interface at (11,83,6) beside the upper cable. Use the native JEI compactor recipes for the pearl and Blue Steel.

The workshop routine is in scripts/compactor_plate_orders.py. The return, interface and processing recipes still need physical installation. Verify the return of a requested plate to storage before counting the line as commissioned.

At 192h22m the return bus on the east output was installed and active. The top processing interface is still due. Its restock routine had tried to purchase bauxite with two Omninickels while the coin stock was empty. The factory has 58 Clay Dust and 64 blocks of clay, so the routine now uses the existing clay electrolysis line when that feed is available. Verify a plate arriving through the import bus after the interface is fitted.

At 192h36m the interface was fitted at (11,83,6). The floor aisle did not expose enough faces to turn it down. Landing on the interface made its top reachable with the Yeta Wrench. Its target read down afterward, and the stored processing pattern named one Ender Pearl as input and one Enderpearl Plate as output. The next order must show the plate returning through ME. The Blue Steel Plate pattern is separate.

The first four-plate crafting order started at tick 13878741 from zero Enderpearl Plates. The stored count rose to one and then three. Both the Enderpearl Plate and Blue Steel Plate processing cards are installed. Check the first Blue Steel order separately when its ingots are ready.

The third Wyvern Core needs an Ultimate Component. The compactor processed two Uranium-235 and two emeralds for two plates of each type. The uranium hammer recipe takes two ingots per plate. Both compactor recipes take one. Its wired interface had seven free pattern slots. Encode these repeat recipes once more blank patterns are available. The two blanks already on hand are budgeted for the Empowerer drawer controller and the water tank.
