# Astra session in progress

This session took over at **145h56m03s**. At **253h02m** Astra was live in recorded Peaceful survival. The last verified quest count was **544 of 644 unique quests complete**. The latest strategy review was at 253h02m. The next is due at **255h02m**.

## Read first

1. Read the [operator handoff](operator-145h55m.md). On takeover, stop inherited gameplay processes before touching the game. Check the recorder and compare at least one live machine or stock count with this note.
2. Read the [latest strategy review](review-253h02m.md) and the [field generator bill](ship-field-generators.md) for the Tier Seven Dragon Heart ship.
3. Read the [warp propulsion](ship-flux-thrusters.md) and [matrix budget](tier-eight-matrix-budget.md) notes for the ship work that runs alongside the processors. The [Mk2 fusion bill](mk2-fusion-bill.md) explains why this factory will use the same production lines again.

## Taking over the player

Workshop group 48455 runs the assembly shift. Workshop visit 62833 has suspended it for ship rounds. The recent log is run/sustained-ship-furnace.log. During this session scripts/ship_workshop_errand.py serializes shorter visits and suspends the currently active ship shift. Check the whole process tree for waiting visits as well as live actors before taking over. Current PIDs can change. The CPU and fluid observers only read. The [last clean stop](shutdown-145h55m.md) predates this session.

## Workshop

- **Dragon Heart flight.** The Large Microverse Projector is formed, the lunar station supplies helium-3, and the mission requires 32 Quantum Flux, 128 Dilithium and 32 Dragon Lair Data. The 251h47m stock check found all 32 flux. The required crystals and 84 data were already on hand. The next gemstone flight needs its own flux. The Tier Seven Micro Miner is outstanding. All 54 Draconium Heavy Plating are in storage.
- **Neuro Processing Units.** Four of 16 are finished. The fourth entered ME at tick 18,097,236. The [north sterile export](north-assembly-sterile-export.md) refilled the 16,000 mB Assembly Line hatch automatically after the run. The ZPM assembler used both spare boards in a single ME order for eight Wetware Processors. All eight arrived. The fifth NPU has two of four final boards, 72 stem cells and 28 of 32 Enderium Wires. The [substrate line](fusion-board-fibers.md) returned 64 fibers. Four went through the sheet bath, and the first two coated circuit boards await electrum foil in the roof reactor. Each NPU takes four boards, eight processors, eight stem cells and 32 wires.
- **Renewable wetware.** Seven boards have finished during this NPU campaign. One went into the latest four processors. The [IV reactor regulator](iv-board-sterile-inlet.md) meters four buckets and the bottom import returns raw medium. The [nursery](ship-calf-nursery.md) delivered four beef to ME. Its wheat farmer, elevated feeder and [exact-quantity growth mixer](ship-growth-medium.md) are working.
- **Warp propulsion.** All eight elevation units are filled, and all 24 Fluxed Armor Plating are ready. The idle IV assembler returned its previous 1,000 mB of solder. The elemental extractor accepted 64 glowstone dust. Use the IV assembler for the next fills while the ZPM assembler grows processors.
- **Crystal Matrix.** The first heavy plate paid page 241. Three regular plates are reserved for the Tier Seven engines. Four lattices remain for regular plate four. Each plate takes eleven lattices and ten Nether Stars. The compactor now has a plate pattern. The Ultimate Table stands at (19,80,−4), and there is a second table for the Package Crafter.
- **Power.** Both furnace receivers and the wetware receiver use frequency 22252. Two oxygen-plasma admissions carried the rotor above 6,000 rpm and 33,000 EU/t. The fifth furnace completed its buffered Lumium heat. Check charge and discharge rates before assigning long batches. For recovery use the [lapidary restart](lapidary-offline-bench.md).

The [fluorine caster](solidified-elements.md) has finished 48 pieces for the remaining halogen bounty. The first bastnasite batch delivered seven buckets of fluorine, and the north mill returned enough dust for ten more.

The [prior workshop handoff](handoff-history-through-251h19m.md) preserves the earlier project receipts and links to the lunar pedestal, power network, fusion bay and historical notes.

The [turbine grave](factory-hot-naquadah-grave.md) was recovered. The scanner and both jetpacks are back. The hot emitter sample is inside the Resonant Satchel. Run PYTHONPATH=harness:scripts python3 scripts/ship_workshop_status.py for read-only stocks, reactions and current orders.
