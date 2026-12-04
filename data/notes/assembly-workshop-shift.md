# Changing the Assembly Line workshop shift

The PID in `run/iv-campaign.pgid` owns the recorded player. The separate `cpu_watch.py --workshop` process observes ME crafting CPUs and sends no player input. At takeover, identify the active player process and its children before taking control.

During a running session, when the broad `quantum_array_workshop.py` is playing, `PYTHONPATH=harness:scripts python3 -u scripts/tower_shift.py --assembly` asks it to yield after the current job. The focused worker waits for it to exit before touching the game. The focused shift covers furnace and freezer output, ports, shell, deck, machine parts, circuits and fuel. After its passes it resumes the broad workshop in the same process.

For a running focused worker with the refresh logic, `touch run/refresh-assembly-shift` loads updated Python modules after its current job. It retains the same PID and recorder. `touch run/finish-tower-shift` returns a focused worker to the broad workshop at the same boundary. Check the process command and the marker before and after the change. The checks are separate from a new session takeover, which follows the original stop and verification instructions.

The ship shifts now share a player lock with shorter workshop visits. A newly started shift holds the lock through the whole operation, including child processes and portable tank transfers. It yields between visits when the player is on the ground in the workshop with the screen closed. This keeps a second visit from borrowing a tank between filling and emptying it. The older shift already running at 253h40m still uses suspension. Wait for the next shift boundary for the cooperative handoff. This change was tested with two separate processes sharing a temporary lock.

At 254h31m the old round yielded at a grounded, screen-closed boundary. The next wetware round started with the cooperative lock. The previous tower remains suspended while the workshop wrapper runs. Read the PID in run/ship-workshop-boundary-owner and inspect its process tree before assuming ownership. A new-session takeover still stops inherited gameplay first.
