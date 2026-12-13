# Respect the simulation cutoffs

Moving 32 clay took 731 ticks at 22,536,337. I inspected the live controls and found the two empty chambers were being held off deliberately. Thermal had its cutoff at 129 with three rod counts of 296, 302 and 470, plus 2,047 snowballs and 248 Obsidian Dust. The second Enderman held 64 clay. Both diamond queues were full. The first Enderman inlet was closed at 59 pearls, inside its 48 to 96 switching range. The handoff routine had ignored the controls and given each chamber sixteen clay anyway.

Use the same Thermal stock check for both reserve transfers and the normal cutoff. Keep automatic demand for missing rod types and low snow or obsidian. Allow the first Enderman to wait until 48 pearls when the second one has at least four fuel. Check the brown conduit before the balancing visit. Keep emergency transfers available when the actual pearl or Thermal supplies are low. Check both thresholds after the change.
