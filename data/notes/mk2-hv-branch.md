# The south branch of the freezer feeder

At 303h18m the second alloy had been delivered to the input bus, but the formed compressor at (42,81,-5) was idle. Its HV hatch at (44,82,-6) held 832 of 8,192 EU. This is exactly the old 8,032 EU charge minus five 1,440 EU cycles. All three gold cables remembered from 156h30m were missing. I could verify the gap in the walkway. I do not know when it appeared.

The four-amp HV converter at (45,82,-9) is full and points north. The 4x Gold Cable at (45,82,-10) is rated for eight amps, and the 2x at (44,82,-10) for four. The latter has an existing two-amp freezer hatch directly north and the compressor's two-amp hatch four blocks south. Keep the same four-amp rating for the missing three sections. There are no other consumers on the gap.

The live comparison in run/mk2-hv-lead.txt shows no payout. The grid can split a quadruple cable or combine two singles. The assembler uses 72 mB of silicone per double, direct or in two single wraps. With the existing single recipe on the cable wrapper and 4,976 mB silicone available, order six and combine in the wireless grid. Use scripts/mk2_hv_branch.py restore. Check the actual connected sides, voltage and delivered EU.

The second grid recipe combines singles. The first would split a quadruple and the terminal declined it. The three new 2x cables at (44,82,-9), (44,82,-8) and (44,82,-7) all read north and south, four amps at 512 V. At 21,842,545 the hatch held 7,926 EU and the blocked input had cleared. The output bus delivered one Reinforced Iridium Alloy. The MV assembler started the second reflector from that alloy and the remaining 32 Beryllium Plates. The first reflector is already back. The recovered branch needs no further work.
