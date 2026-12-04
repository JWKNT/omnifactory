# A second inlet for the epoxy reactor

The refinery already has an automatic epoxy outlet to the fiber bath and a direct nitrogen-dioxide feed from below. The remaining two reagents, naphtha and epichlorohydrin, have been travelling from ME in player containers. At 261h12m the workshop had 48 buckets of naphtha and eight of epichlorohydrin. One naphtha delivery ran the reactor until its epichlorohydrin fell to 48 mB, below one 144 mB charge.

The north face of the resin reactor at (11,81,−13) is occupied by one Pressurized Fluid Conduit. This pipe extracts air from the tank above and has its resin-facing connection turned off. The earlier review priced a Phantom Liquiface and moving the oil furnace. Both can stay in place if the air reaches the existing elbow by the top of the tank. An assembler makes eight pressurized pipes from just six Conduit Binder and three glass. The bench makes four for the same materials.

Run the new pipe from (11,83,−14) west to x8, down to y81, east one to x9 and down again to the existing elbow's level. Leave the old air pipe in place while fitting this branch. The acceptance check is a shared conduit network with the active centrifuge inlet, followed by a fresh air delivery while the old extraction is switched off. Keep the collector, tank, centrifuge and oil furnace where they are.

The freed face can take a single ME Fluid Export Bus. One Capacity Card gives it both reagent filters. The Fluid Level Emitter should withhold exports near the common 16-bucket naphtha reserve. Prove flow of both fluids and measure the reserve after shutoff before crediting automatic resin. The existing portable delivery can keep the processor and board orders working during installation. The new branch is tended by scripts/ship_resin_air_bypass.py.
