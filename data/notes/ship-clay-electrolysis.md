# Separating the clay and bauxite processing cards

The EV electrolyzer at (18,82,−9) had both aluminium cards. One consumes 39 Bauxite Dust for 16 Aluminium Dust. The other consumes seven Clay Dust for two Aluminium Dust, two Silicon Dust, two Sodium Dust and one Lithium Dust. Even with 28 Clay Dust banked, the eight-aluminium order selected thirteen missing Bauxite Ore. Moving the clay card ahead of bauxite on that interface did not cure it.

The second EV electrolyzer at (20,83,−10) already had power, an output return and five free pattern slots. The clay card moved there. Its interface at (20,83,−11) now has priority three. The original EV interface still has priority two and retains the bauxite and rutile cards. A funded bauxite lot can also be ordered by requesting Rutile. The two machines can work independently.

At tick 20,791,863 the terminal accepted 56 Clay Dust for sixteen Aluminium Dust. The second cell showed the clay reaction at 1,920 EU/t for nineteen ticks, with all four products. The CPU then released the aluminium job, the output slots emptied and workshop stock reached eighteen Aluminium Dust. The existing LV cell runs the same recipe in 400 ticks. The cutter, wafer chemistry and Palis component lines can now request aluminium from pre-milled clay. The fitter is scripts/clay_pattern_order.py and the production routine is scripts/fusion_aluminium_dust.py.
