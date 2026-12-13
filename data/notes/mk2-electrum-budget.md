# Electrum for the eight emitters

At 23,013,776 there were 75 silver blocks, 199 gold blocks and all 64 Nether Silver Ore. I checked the foil, plate and silver routes and rewards in run/mk2-319-silver.txt and the electrum variants in run/mk2-319-smd.txt. Use the same gold and silver ingot pattern and the cluster mill. A pair makes eight foil. The eight LuV emitters need 192 pairs. The remaining eight NPUs need up to 48 multilayer boards or 96 pairs from scratch. Add 16 pairs for the crystal circuits and 14 for seven more ZPM batches. Round up to 352 pairs to allow replacements. Check stock between orders.

The 68-block trigger on foilmetal only let the workshop draw eight more blocks. Lower the trigger to 36 for silver, leaving 32 blocks untouched after the final draw. This frees up to 360 silver ingots while leaving enough for Sterling Silver and the remaining shells. The 64 nether ores remain as a reserve. Centrifuge the impure silver after both milling stages when drawing on that reserve. Direct smelting yields only 64 bars. Double milling gives 128 and a chance at lead. Ghast matter gives twelve ingots each but none is in storage. Keep galena for indium.

Use a target of 128 foil during the eight crystal lots. Top up the gold and silver before rolling, especially when there are fewer than 36 ingots loose. Later increase to 256 for the first emitter so the board line has foil too. Limit to sixteen pairs per order. The cheaper substrate orders can still run independently.

## Drop the slow duplicate

At 23,059,500 I found two Electrum Plates queued in the LV cluster mill, a third running at 303 ticks, and the HV machine idle at 15,972 of 16,384 EU. Both had the plate pattern at priority zero. The [HV trial](hv-electrum-foil.md) took 39 ticks for the same four foil. The old parallel setup splits the batch and leaves the CPU waiting on LV at the end. Save the LV Electrum Foil card in ME after the current order, keeping the other recipes intact. The HV mill still has its north automatic output and 512 V, with the input pattern on (17,81,-9). Time an order and check that we get the full amount. The old shelf is at (6,81,0).

I confirmed the duplicate stored at 23,061,125. The first trial spent exactly seven silver and seven gold at 23,063,029. I saw 39 ticks per plate, 384 EU/t and no power shortage. At 23,063,695 ME had all 248 foil, up 56 in 666 ticks including alloy and press. The LV mill stayed free. Use scripts/mk2_fast_foil.py only for this change.
