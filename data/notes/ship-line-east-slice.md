# Twelfth Assembly Line item input

The two LuV Field Generators need twelve distinct item inputs. At 259h17m the workshop had all parts for the thirteenth slice and a second LV Output Bus. One native four-output Crystal Circuit order used the Nano CPU from the glowstone-fed wafer. Seven matching Elite circuits, one tungstensteel frame and one IV motor then made three Assembler Machine Casings. The spare output bus cost a chest and an LV hull.

The new slice is at x32. Its upper solid steel casing was placed at (32,85,−19), while the line still used its original output at (31,82,−19). Fit the upper seven blocks first. The new cable takes a three-block detour through x33. Verify all original item buses are empty and the line is idle before moving the east import bus or changing the old outlet. Fit the new outlet and its importer before swapping the old outlet for the twelfth ULV Input Bus. The commissioning test is a formed controller and an active importer at the new outlet.

Run scripts/ship_workshop_status.py for the matched-block count. The construction tender is scripts/ship_line_extension.py. The completion receipt is run/ship-line-extension-formed. Both 32,768-EU/t supply converters were ready before assembly began.

At 259h31m all seven upper blocks matched the thirteenth slice. All three cable blocks of the x33 detour were present. The original LV output was still installed and the three bottom positions on the new slice remained to be commissioned.

The controller formed with thirteen slices at 259h43m. All twelve ULV Input Buses from x20 to x31 face down. The new LV Output Bus at (32,82,−19) also faces down and the west-facing item importer at (33,82,−19) is active. The output lookup now points to x32. The original eleven input relays remain linked. Two spare Energy Laser Relays are in stock. Pass one through the Atomic Reconstructor twice to obtain the twelfth Item Laser Relay. Link it below bus x31 and check that the Item Interface exposes twelve slots. The LuV Field Generator recipe uses twelve physical stacks, including four full stacks of Fine Osmium Wire.

The expanded terminal at (14,82,−5) displayed the complete twelve-stack generator recipe. The four stacks of 64 Fine Osmium Wire remained separate. Its displayed Master and Elite alternatives were Nanoprocessor Mainframe and Microprocessor Mainframe. The dispatch helper in scripts/ship_extended_pattern.py selects the actual funded circuit variants, verifies the stack counts in the open grid, and checks the crafting preview before placing a real order. A generator or emitter delivery through this route remains to be proved. One Energy Laser Relay has already been reconstructed into the spare Item Laser Relay.

The reconstructed relay is mounted below x31 and linked to x30. The west Item Interface now reports twelve slots. The extended terminal transfer passed with all twelve input stacks. The first generator still needs its osmium wire.

At 261h14m the fine wire for both generators was in workshop storage. The first LuV emitter still needs its own Assembly Line delivery. Its HSS-G frame batch is ready.
