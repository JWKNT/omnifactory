# Astra shutdown readings at 295h47m03s

The saved player statistic was 21,296,463 ticks. The last bridge reading was 21,296,470 ticks. Both round down to the same second. The bridge reported recorded Peaceful survival, health and food both 20, player grounded at (10.47,80.00,8.14) in dimension 119, scanner selected, sneak released and no action running. The floor was cobblestone, the GUI closed, and the cursor stack explicitly empty. The last simulation visit was to the Witch chamber. Its fuel, model and output selection were intact. No half-entered order or cursor item required recovery. All gameplay process groups and children were stopped; the bridge reported zero pending actions. The player walked back to the factory floor before the readings.

The quit script reported “the game stopped after 3s”. The server logged saving players, worlds and chunks for five loaded dimensions and unloading all five. The last timeline row names recordings/2026-12-05_20-30-13.mp4, filed at 201,379,631 bytes. The game, recorder encoder and workers exited. The greg MCP server stayed available. The obsolete shift-owner PID was cleared after verifying its exit.

## Evidence and machine state

Read the files under run/handoff-295h/ offline. inventory.json includes every stack, armor, durability, held tank and satchel NBT. The pack includes the Silk Touch pick, scanner, drill, travel staff, wireless terminal, Resonant Satchel, spare jetpack, fluid trash can, Sterilized Growth Medium and Sulfuric Heavy Fuel buckets. The Hardened Jetpack is worn. state.json, floor.json, cursor.txt, screen.json and quit.txt document the stop. plant.json records combined workshop and carried stock, CPU jobs, DML bays, the water outlet and machine slots. injectors.txt, workshop.txt and book.txt give more readable summaries. These are observations over several seconds. Only the player time was read back from the saved world.

- The eighth native Advanced Dislocator returned at tick 21,294,197. Four are loose and four went into the first two Warp Engines. All ten fusion positions and the center were clear, the core was idle and the Empowerer empty. The first awakening core was unreserved. Two Enderium Blocks, four filled Elevation Units, two Dark Soularium Thrusters, one Resonant Thruster, zero Fluxed Thrusters and two Warp Engines were visible. There were 23 eggs, 83 pearls, 32 loose Nether Stars, one carbide and no loose Draconic or Wyvern Cores.
- Fifth furnace processing Signalum at 181/584 ticks. Sixth idle. Both fuel hatches held 16,000 mB Nitro-Diesel and the freezer held 16,000 mB Cryotheum. The CPU survey saw Signalum Ingot, Pulsating Dust, Iron Ingot, Cryotheum Dust and briefly Nether Quartz. Three Signalum Ingots were active in the detailed job reading. Four Signalum Ingots were already on hand. The IV board, processor and assembly workshop had eight processors, five wetware boards, 48 stem cells and four etched substrates. Both converters passed the 200-tick test and the assembly line was idle. Sterile medium was 54 buckets in ME, 16 at assembly, 12 at the egg reactor and four at the board reactor.
- The turbine was coasting at 6,865 RPM and 40,752 EU/t; the demand valve was off. Eight Carbon Dust were in stock. The EV electrolyzer had 64 buckets oxygen and 52 buckets water, with a recipe at 185 ticks. At full water, draw 16 buckets of water through the output into a portable tank. Empty unmatched tanks do not give an existing fluid another outlet. Keep the oxygen. The HV centrifuge had accepted the 28 impure lignite. Separate the dark ashes to recover another carbon. The MV electrolyzer at (6,82,1) previously accepted 16 buckets of methanol. At stop it was idle with six residual Bauxite Dust and empty tanks. Carbon delivery attributable to that methanol was not measured. The LV cell cannot run the 60 EU/t recipe.
- The unfinished water outlet at (20,82,-10) has a fluid conduit inside the item bundle. UP input is disabled by redstone NEVER, WEST is disabled, no filter is installed, and the east sink space is air. The Fluid Trash Can is in the pack. The last installer attempt could not see the UP connector from its three candidate stands. Find a visible side of that connector before retrying. Program and read back a water-only whitelist before connecting the sink. Verify falling water and retained oxygen before treating the drain as automatic. The water-bucket matcher now accepts vanilla buckets, but the last attempt stopped before exercising it.
- The Witch chamber was running with five polymer. Its powered fabricator was processing pristine Witch matter into Redstone. Stock held 48 redstone. The upper metal chamber at (15,83,7) temporarily holds a Ghast instead of Spider. Its eight polymer had run out at 112 lifetime simulations. Eight Hellish Matter sat in the chamber and the cyan-route fabricator had Silver Ingot selected. Twelve silver ingots, three silver dust and four rods were on hand. Refill until the shell bill is funded, then restore Spider through projector_copper_chamber.ship_silver. The Enderman chamber had 22 polymer, the fabricator was set to Ender Pearl, and the thermal chamber had zero fuel with Blizz Rod selected. Stock had 50 rods, eight uncommitted polymer and 15 Cryotheum Dust.
- The cable wrapper was idle with circuit 24, eight mB Silicone Rubber, and empty wire and output slots. The manual wrapper fallback made all 15 paid tin cables with rubber sheets. Ten LV motors were counted at shutdown. The earlier wooden-gear and piston bounty expired; check current offers before spending. The grove station was fitted with a diamond axe and logs increased from 12 to 43 during the observed run. Its exact remaining durability was not sampled at shutdown. A 36-paper batch returned. Coated boards for a primitive circuit contract were not verified.

## Starting, checking and stopping

Run from the project root. First inspect full commands and process groups, including Python reading standard input and shell wrappers. The MCP server alone is expected. Then launch and verify a live claim before changing the clean-stop note.

```sh
ps -axo pid,ppid,pgid,command | rg '[P]ython|[p]ython|[s]cripts/|[h]arness/|[f]fmpeg|[j]ava'
python3 harness/cli.py state
python3 scripts/launch.py --world Astra --wait
python3 harness/cli.py recording
export PYTHONPATH=harness:scripts
python3 scripts/ship_injector_report.py
python3 scripts/ship_workshop_status.py
python3 scripts/book_standing.py
```

With the player exclusively yours and the plate counts confirmed, the first bounded order is:

```sh
python3 -c 'from roof_red_alloy import bar,plate; from verified_processing_order import submit; print(submit(plate,15,bar,15))'
```

A true return means the CPU accepted the exact 15-ingot feed. Inspect the press or the returned plates. If submitting fails, check the preview and use the MV press at (11,84,4). For player-tended work start the following in separate job-controlled shells, each with the export above. Start the main shift first. Its functions check stock on re-entry. Re-entering round 33 repeats the checks of the interrupted round.

```sh
for round in {33..38}; do python3 -u scripts/ship_wetware_shift.py "$round" >> run/ship-wetware-shift.log 2>&1 || break; python3 -u scripts/sustained_ship_furnace.py "$round" >> run/sustained-ship-furnace.log 2>&1 || break; done
```

```sh
python3 -u scripts/ship_heart_launch_round.py >> run/ship-heart-launch-round.log 2>&1
```

Both share run/ship-workshop-errand.lock. The main loop yields between visits. The heart tender revisits after each bounded action plus two seconds and exits on the page 258 reward or after 800 iterations. The shared fabricator selector checks at most every 360 ticks (18 played seconds). The next stock, fuel, world and worker check is due on restart. Check again after the first press, first core return, each engine and each flight. Review deadlines are in resume.md. For the factory review run `python3 scripts/strategy_review.py --evidence`, publish the decision and run `python3 scripts/strategy_review.py --reviewed`.

```sh
tail -12 run/factory-activity.tsv
tail -12 run/ship-wetware-shift.log run/sustained-ship-furnace.log run/ship-heart-launch-round.log
python3 harness/cli.py state
```

To stop, interrupt each foreground job with Ctrl-C between visits, including its loop. For detached jobs identify their **current dedicated** process groups with the process listing above. From a different shell run `kill -TERM -- -<group>` for each identified player group, substituting the actual number. Recheck the full process list for stray children and inline Python jobs. Run `python3 harness/cli.py stop` to clear remaining bridge actions, check screen and cursor, park on solid floor, record the live readings, then `scripts/stop.sh`. Old PIDs and the obsolete Advanced Dislocator tender are not restart instructions.

## Factory upkeep and limits of these readings

Native AE orders, import buses, the clocked crystal dropper, furnace recipes, item conduits, farm and fuel-level emitters operate with power and loaded chunks. After restart verify recording, grid power, recipe acceptance and an actual output. The shared-machine recipes, DML model rotations, scarce polymer allocation, top-ups, quests, expeditions and fusion recipe changes require the player or a player tender. An idle turbine after demand drops is expected. If fusion stops under demand, inspect actual pad charges, valve, carbon reserve, fuel and coolant. See [fuel and coolant](heavy-fuel-for-injectors.md), [plasma carbon](ship-plasma-carbon.md), [the acid reactor](ship-phosphoric-reactor.md) and [the coolant drawer](cryotheum-stock-drawer.md). If power, fuel or water has stalled, recover the blocked output first. Do not leave the refinery distillery on its temporary program after changing feed.

The saved Python modules replace the transient shell visits. ship_methane_carbon.methanol, ship_lignite_carbon.service, fusion_witch_bay.operating, projector_copper_chamber.ship_silver, network_cable_wrapper.wrap_dry_tin and ship_electrolyzer_water_outlet.service are the individual routines. Invoke a single visit under the active shift with `python3 -c 'from ship_workshop_errand import visit_active; from breeder_isotope_casting import survey; from ship_lignite_carbon import service; visit_active(lambda: service(survey()))'`, changing the import and function as needed. Inspect stock and machine slots between visits. Loose duplicate runners led to queues of helpers waiting on the same player. Use the main shift and heart tender, then add one bounded errand only when the stock reading calls for it. No inline loop, terminal session or temporary file must survive. The lignite JEI dump was copied to run/handoff-295h/lignite-jei.json. Other temporary extracts and old travel scripts are disposable.

The harness uses harness/tools_ae2.py and harness/js/ae2.js for terminals, crafting previews and processing patterns, harness/js/jei.js for recipe alternatives, and harness/js/_prelude.js for live inspections. The installed bridge and recorder ran through shutdown. Nothing was being edited or rebuilt at stop. The newest Python changes are saved. The heart tender imports and the first visit were exercised; the completed Tier Seven flight, awakening transition and post-hull reserve release have yet to be demonstrated. The portable water outlet is an unfinished in-world build. No live test after closing was attempted. Old recipes, rated power figures, field maps, earlier hardware counts and review notes describe the time they were written. The stop survey did not inspect every machine, remote dimension, drawer, farm slot or conduit, and the future mission yields and bills remain planning figures until verified in this instance. Check paid jobs before replaying them.

Distant automatic walks in camp cost a death and a recovery. Both the lost pack and a replacement Silk Touch pick were recovered. Use the camp and End return pedestals, check terrain and landing points, and use the charged jetpack for exposed field travel. See [camp recovery](camp-redstone-recovery.md) and [the End pedestal](outer-end-pedestal.md). Check actual stocking conditions before sending another ore trip. Sampling native jobs too aggressively, waiting on home cooldowns and repeatedly feeding shared machines by hand all cost more player time than parallel stocked lines.
