# Replenishing the stem cells

The 12 processors and four finished boards gave the shared converter time for another egg. At 22,130,690 I saw 151 eggs before the charge and about 158 million EU at the converter facing north. The run takes 6,000 ticks and 150 million EU. By 22,140,855 ME held 64 Draconic Stem Cells, 39 buckets of Sterilized Growth Medium and seven advanced chips. The assembler still had fourteen buckets of Sterilized Growth Medium. Keep north until the next processor order calls for east.

Use scripts/mk2_wetware.py replenish_cells with completed processors and fewer than eight cells. The old approach through (22,84,-23) hit a conduit. I added a direct flight to the wrench stands in scripts/first_wetware_assembly.py. Verify this on the next change of direction.

The direct flight worked at 22,164,059. The converter faced east and the processor order started. At the following check the assembler held 13,000 mB of Sterilized Growth Medium, the converter still had over 153 million EU and the workshop had twelve Wetware Processors again. I checked the fluid identity and corrected the earlier label. The next board consumed eight cells, leaving 56.

At 310h41m the automatic board job had already sent the egg with only two buckets in the reactor. The refill brought another sixteen buckets and the recipe took ten immediately. The old power step saw only eight remaining and returned before switching. I added an explicit check for a staged egg or a stem-cell cycle before any fluid transfer. With both shared machines idle and at least 150 million EU in the buffer, replenish_cells pointed the converter north and the job moved off tick one. Check progress as well as the warning flag, which stayed lit through tick 1,672 while the buffer was full.
