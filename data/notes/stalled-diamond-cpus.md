# Five crafting CPUs blocked by Diamond Dust

At 223h31m the crafting monitor showed all nine CPUs busy. Only four had named orders. Five CPUs each had a final quantity of −3, no stored ingredients, no active machine output, and one pending Diamond Dust. They occupied the one-block CPUs at (9,85,1), (9,83,0), (9,82,9), (10,84,10) and (9,83,-3). The original cause has not been established.

The crafting terminal’s status tab can select each CPU from the left-hand table. After checking the selected CPU against those four conditions, Cancel cleared each of the five jobs. Six CPUs were free afterward because the live Pulsating Dust job also finished. The existing orders for Uranium-238, Lumium Ingots, and an HV Machine Hull continued. Within a minute two freed CPUs accepted Stainless Steel Plates and Tungstencarbide Ingots.

During material rounds, scripts/stalled_diamond_cpus.py checks at five-minute intervals for this exact condition. It uses the status screen, scrolls the table by clicking its scrollbar, verifies the selected CPU again, and releases only the matching job. Both the pending item and the count matter when deciding whether to cancel.
