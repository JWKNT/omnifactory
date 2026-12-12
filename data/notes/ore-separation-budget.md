# What a faster ore centrifuge would buy

A 56-dust Scheelite order occupied the Turbo Centrifuge at (10,84,1). Iron and Lapis jobs had their impure dust inside the crafting CPUs and no active operation while Scheelite ran. The same separator subsequently processed Rutile. The three relevant JEI recipes all require two item output slots. Each impure pile gives a full dust and three tiny piles, respectively Bismuth, Pyrite and Rutile. The by-products belong on the return route.

scripts/ore_separation_cost.py reads the live recipes and uses this installation's AbstractRecipeLogic.calculateOverclock. For the 24 EU/t Scheelite recipe the duration divides by 2.8 each step and power quadruples while the previous duration is at least three ticks. Rounding up once at the end predicts the observed 115 ticks at HV. The table assumes an uninterrupted 56-dust run. It excludes time in the mill, transport and power interruptions.

| Tier | EU/t | Seconds | Cable or wire |
| --- | ---: | ---: | --- |
| LV | 24 | 2520 | Tin |
| MV | 96 | 901.6 | Copper |
| HV | 384 | 322 | Gold |
| EV | 1536 | 114.8 | Aluminium |
| IV | 6144 | 42 | Platinum |
| LuV | 24576 | 16.8 | Niobium-Titanium |
| ZPM | 98304 | 5.6 | Naquadah |
| UV | 98304 | 5.6 | Fourfold Naquadah Alloy wire |

All eight centrifuges have a single bench recipe and no direct quest reward. Each uses a hull, two motors, two cables or wires and four circuits at its grade. EV can take four of the 31 Quantumprocessors already in storage. HV could take four of six Nanoprocessors. IV has no loose qualifying circuit. LuV could use half the eight Wetware Processors. No ZPM-grade circuit was loose and only one Wetware Supercomputer remained at UV. Prefer the batch of eight Quantumprocessors from the ZPM ASoC route for EV. The other extreme-grade assemblies each make one per operation. scripts/circuit_choices.py now reads the live network and carried items because the old survey did not include this batch.

A second HV machine would save about 161 seconds if a half-batch went to each. A dedicated EV machine would save 207 seconds and leave the HV interface free for everything else. However the downstream 56 Scheelite need eight 1,120-tick electrolyzer cycles, 448 seconds, before any furnace work. The first seven dust can enter that line well before the HV batch ends. Use the spare centrifuge capacity elsewhere in the workshop for short orders if the queue repeats. Compare Tungstate first, since its 896-tick recipe also gives lithium. Revisit an EV separation branch when a second reduction line can consume the extra dust or competing materials repeatedly miss a delivery.
