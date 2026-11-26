---
description: The autominer clone — a visible miner wearing your skin that walks the mine, breaks blocks and pays every reward as if you mined them yourself.
icon: bot
---

# Autominer

The autominer is a clone of the player that walks the mine and mines for them, paying every reward as if they swung the pickaxe themselves. Admins hand out mining time; the clone spends it block by block.

<div class="glance" markdown>
- **Config folder** — `autominer.yml` + `autominer-upgrades/`
- **Command** — `/autominer` (aliases `/autominers`, `/miner`)
- **Permission** — `jpprison.user`; giving time needs `jpprison.admin`
- **Feature flag** — `features.autominer`
- **Time command** — `/jpprison autominer give <player> <time>`
</div>

## What players get

- **A visible clone.** An armor stand wearing the owner's skin, a pickaxe and the name tag, spawned right next to them.
- **Real movement.** The clone walks a real footpath around rock instead of clipping through walls, clearing a pocket around itself as it advances.
- **Mining income without mining.** Every broken block pays the full mining payout: economy rewards, autosell value and pickaxe XP.
- **Stored time, not wasted time.** Stopping the clone keeps the remaining time; it only burns while the clone is actually breaking blocks.
- **One menu to run it.** `/autominer` has the start/stop button, the live status card and the upgrades button.
- **Permanent upgrades.** Ten modules raise speed, range, rewards, XP and storage, bought once and kept forever.

## How it works

An admin grants mining time with `/jpprison autominer give`, which accepts `30s`, `10m`, `2:30m`, `2h`, `1d` or a plain number read as minutes. The player then opens `/autominer` and presses the toggle; activation only works inside the `jpprison-enchants` flag, the same mining region used by enchants, bombs and drills.

Once active, the clone spawns at the player's feet and starts scanning the pocket around its current position. It walks to the nearest breakable block that has a proven standing spot, mines it, and moves on. Rock is walked around through real corridors, boxed-in blocks are skipped and the clone never sync-loads unloaded chunks. Walking is free: each broken block charges `speed-ticks` divided by 20 seconds of stored time, so a `speed-ticks: 20` clone spends one second per block.

Payouts mirror manual mining. Economy rewards roll from `autosell.yml` with all owner multipliers (enchants, prestige, shards, runes, pets and boosts, capped by `boosts.global-cap`), pickaxe XP is added when `give-pickaxe-xp` is on, and the block counter rises when `count-blocks` is on. The block itself is sold when autosell is on or handed to the inventory when it is off. There are no enchant procs, no loot chests and no momentum extension: the clone is a miner, not a second proc engine.

Stopping the clone, running out of time, quitting or `/jpprison reload` ends the session with all earned rewards kept and the remaining time stored. A player can own one clone at a time, and stored time is clamped by `max-stored-seconds` (the Battery module raises that cap).

## Configure it

<div class="split" markdown>
<div class="split__text" markdown>
### Clone settings
The main file controls the clone's body, speed and payments. The module files under `autominer-upgrades/` define what can be bought in the upgrades menu.
</div>
<div class="split__code" markdown>
```yaml title="autominer.yml"
enabled: true
require-flag: true
radius: 5
speed-ticks: 20
blocks-per-cycle: 1
walk-speed: 3.0
reward-multiplier: 1.0
give-pickaxe-xp: true
count-blocks: true
max-stored-seconds: 86400
protect:
  - BEDROCK
  - CHEST
```
</div>
</div>

| Key | What it does |
| --- | --- |
| `radius` | Pocket scanned around the walking clone (1-8). |
| `speed-ticks` | Ticks between mined blocks and the time cost of each block. |
| `blocks-per-cycle` | Blocks broken per mining hit (1-4). |
| `reward-multiplier` | Scales economy rewards and the autosell payout (0-100). |
| `give-pickaxe-xp` / `count-blocks` | Whether clone blocks grant XP and count toward `blocks_mined`. |
| `max-stored-seconds` | Stored-time cap per player (86400 = 24 hours, 0 = uncapped). |

The upgrade catalog ships as one file per module. Each level costs `cost-per-level` multiplied by the next level number, charged in the module's `cost-economy`, and all ten effects apply live, even mid-run.

| Module | Effect |
| --- | --- |
| Overclock | Mines faster: less time per block. |
| Long-Arm | Mines blocks from further away. |
| Multitool | Breaks extra blocks per mining hit. |
| Scanner | Spots breakable blocks further away. |
| Broker | Sells every block for a better price. |
| Mentor | Learns more pickaxe XP per block. |
| Refinery | Squeezes more economies out of every block. |
| Battery | Holds more stored mining time. |
| Recycler | Chance per block to burn no time at all. |
| Jackpot | Chance per block to pay double rewards. |

## Commands & permissions

| Command | Permission | What it does |
| --- | --- | --- |
| `/autominer` (`/autominers`, `/miner`) | `jpprison.user` | Opens the clone menu with start/stop, status and upgrades. |
| `/jpprison autominer give <player> <time>` | `jpprison.admin` | Grants mining time (`30s`, `10m`, `2:30m`, `2h`, `1d`). |
| `/jpprison autominer check` | `jpprison.admin` | Reports hook, flag, stored time and running state at your feet. |

The give syntax, time formats and limits are listed in [Item deliveries](../reference/commands/items.md).

## Good to know

!!! info "The menu reads live state"
    The toggle, the stored time and the blocks mined update as the clone works, and the upgrades button stays available while the clone is running.

!!! warning "Activation is region-gated"
    The clone only starts inside an allowed `jpprison-enchants` region, and each broken block must also be inside one. A deny region always blocks it.

!!! tip "The remaining time is safe"
    Deactivating, running dry, quitting or reloading keeps the leftover time in the database. Re-activating starts from that balance.

!!! note "Progress is still progress"
    Clone blocks grant pickaxe XP, pet and armor XP and milestone progress when the matching switches are on, but they never fire enchant procs.

## Related

<div class="cards" markdown>
- [**Minions**](minions.md)

    The crew version: up to three mini-mobs mining for the same owner.

- [**Autosell**](autosell.md)

    The block prices the clone pays out on every broken block.

- [**Pickaxe & enchants**](pickaxe.md)

    The multipliers and XP curve applied to clone income.
</div>
