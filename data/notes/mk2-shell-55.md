# Keep sixteen more LuV casings in production

I counted 32 Fusion Machine Casings, seven loose LuV Machine Casings, three Lumium Plates and no blend or bars at 317h21m. The [full bill](mk2-fusion-bill.md) still needs 48 shells on page 749 and eight more for the first injectors. I checked run/mk2-317-shell.txt and run/mk2-317-hotsteel.txt. There are no direct rewards. The assembler takes eight Lumium Plates per case, then six Tungstensteel Plates per shell. Keep using both assembler cards. The tool grids take the same materials plus wear.

Move the target from 39 to 55 and keep the rolling limit of sixteen loose cases. From the current 39 including loose casings, budget 128 blend, 32 buckets of mana, 96 more Tungstensteel Plates and 48 tungsten plus 48 steel beyond the seven existing blanks. Leave twelve steel for small crafts. The new blend will take 128 Tin Alloy Dust, 64 Sterling Silver Dust, 64 Luminessence and 32 Energized Clathrate. The grid and mixer have the same cost. The grid already has an atomic order that reserves the light against the star stocker. Four Sterling Silver Dust are left. Twelve more lots take 48 Silver Dust and twelve Copper Dust. The chemical reactor gives four light for one Energetic Blend, one aluminium and two buckets of phosphoric acid. Clathrate takes quartz and 288 mB glowstone per unit.

The two active blast furnaces can share the blend order, but the sixth is also making the Enderium for fields. Keep the [sixth furnace limits](mk2-sixth-lumium.md). Reserve four buckets of mana per NPU wire lot and check the furnace hatches rather than trusting total blend in ME. Follow up the next tungsten and silver shipments before this set of casings runs out.

## Release casings four at a time

At 22,966,193 the fourth and sixth furnaces were idle with sixteen buckets of mana each. The turbine estimate was 286 heats and the sixth bank held 65,262,144 EU. I saw 39 shells, eight blend, three plates, thirty clathrate, 38 Luminessence and sixty each of tin alloy and sterling. The old heat check would wait for all 125 outstanding blend before firing the furnaces. It would also hold all the ingots until sixteen cases were funded. This prevents the tungstensteel orders from seeing their first case.

Keep the sixteen-case stock ceiling for precursor orders. In scripts/awakening_lumium.py let heat pay for the next four cases at a time, using the existing limit of twelve per heat with priority for alloy and wire. With three plates and eight blend, six clathrate lots of four give enough for the first 29 ingots plus three more. Make only the plates needed for the current four cases. Check the outputs of both furnaces and the reserve before further shell orders.

At 22,999,656 I verified four LuV Machine Casings, the first lot from the rolling order. I had counted 32 plates before assembly. There were 16 tungsten and 36 steel left after the tungsten cable order. Keep shells and carbide running. The 39 finished shells still need sixteen more.

At 23,075,523 I saw **47 shells**. The four from this run used 32 plates from the rolling Lumium orders and two heats of twelve Tungstensteel Ingots each. That leaves eight shells to this checkpoint. The [sulfur run](mk2-blaze-sulfur.md) has restarted mana supply. Still check both hatches before loading.
