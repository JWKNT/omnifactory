# Recovering blank patterns from duplicate cards

The ME store had four identical uninstalled recipes for Pulsating Dust. Three spare copies became three blank patterns through the normal sneak-use action. The fourth copy stayed in storage. One blank went into the lava-crystal reactor. Its first processing order returned one crystal and a second returned sixteen.

In scripts/spare_pattern_blanks.py the player selects an exact tagged stack with at least two identical copies, leaves one in the terminal and clears up to four extras. The routine skips an already-carried encoded pattern because it may be on the way to an interface. The regular blank-pattern production line still handles new demand once the spare copies are gone.
