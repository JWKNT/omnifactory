# Single-player workshop rounds

Run PYTHONPATH=harness:scripts python3 -u scripts/mk3_round.py 4000 for about 200 seconds plus the last task. Pass at most 8,000 ticks. This holds run/ship-workshop-boundary-owner and the same lock as mk2_operate. Do not start it while anything is playing. The schedule ends on its own. Inspect stdout, pending ME jobs and live stocks between rounds. If interrupted, check owner, player, carried cargo and open screen.

It watches the breeder and gives the west metal run first call on the player. It processes the wire, binding, stored fuel and washer queues in between. Repetition is bounded and each supply has its own tests. The third run yielded 4,320 mB total. The fourth started at about 23,852,900 with residual heat, finished at 5,760 and had 253 million EU stored. Fifth reached the first products around 23,860,000. The old ten-ingot charges took much longer because they waited for full electrical storage.

The first automatic TBU and the six following all returned. One separation request captured five just as number six came back. The remaining one also separated, so the uranium count rose by all 112. Another three LEN and four LEU were processed, bringing total tiny Am to 1,808. More TBU pending. See the [port note](mk3-breeder-interface.md).
