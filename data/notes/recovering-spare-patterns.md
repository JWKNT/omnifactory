# Recovering blank patterns without dismantling recipes

At 268h35m the factory had no blank patterns and held 30 loose encoded patterns in ME. Fourteen matched patterns already installed across its 83 full-block interfaces. The previous check looked only at the molecular shelves and one machine rack, so it missed copies from processing machines.

The workshop now compares the complete NBT of each stored pattern with each installed pattern on the same ME grid. `scripts/spare_pattern_blanks.py` takes a matching loose copy from the terminal and clears it with sneak-use. It leaves the installed original in its interface. Four blanks reached storage in the first batch. The generator's alternate circuit recipe and the five-component Conflux recipe both need a blank. Once the spare copies run out, five polyethylene sheets, three Fine Silver Wires and one Nanoprocessor pay for eight new blanks.
