# A second Molecular Assembler for the south aisle

At 225h44m all four pattern interfaces around the first Molecular Assembler had zero free pattern slots and zero expansion slots. All six neighboring blocks were occupied. The existing south interface at (11,82,10) faces open space above the aisle. Put a second Molecular Assembler at (11,82,11), then an interface at (11,82,12). This adds another crafting machine and preserves the floor route. The shelf is counted only after the interface joins ME.

The immediate missing recipe is Electrum Dust from one Silver Dust and one Gold Dust, yielding two. A native preview for the third Quantum Compressor was missing just two Electrum Dust. At the survey there were 356 Gold Ingots and 24 Silver Dust. Mill the gold and mix a few lots at the terminal while the new shelf is being built. Another 25 compressors are due. The first assembler’s drawers already supply both intermediate components and the compressor recipe.

The second Molecular Assembler needs an Ender IO Crafter, two Quartz Glass, four Aluminium Plates and both interface cores. The factory has the two Infinity Bimetal Gears and two Resonating Redstone Crystals needed by the Crafter. Its chassis, conduits and compressed table are being supplied separately. Provisioning lives in scripts/workshop_molecular_extension.py.

At 233h04m the fifth interface held the encoded Basic Component recipe but reported no power. Its only neighbor was the Molecular Assembler to the north. Wrenching the interface to face that machine had disconnected the only side carrying the ME network. I restored all six faces. The interface then reported active on the workshop grid and Basic Component appeared as craftable. The extension routine now checks grid membership even after construction.

By 261h28m a seventh interface at (10,82,11) had joined the grid on the west face of the southern Molecular Assembler. It opened nine crafting-pattern slots. The first six interfaces were full. The gold workshop can now register the six-ingot Hellish Matter recipe without displacing a ship component.
