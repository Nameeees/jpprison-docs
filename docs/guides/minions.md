---
description: The minion crew — real miniature mobs that walk your mine and break blocks for you, each fed with time items and improved with its own upgrade modules.
icon: users
---

# Minions

Minions are real miniature mobs — a baby zombie, a baby pigman and a baby villager — that walk the mine and break blocks for their owner. Instead of one clone, a player runs a small crew of up to three.

<div class="glance" markdown>
- **Config folders** — `minions.yml`, `minions/`, `minion-upgrades/`
- **Command** — `/minion` (aliases `/minions`, `/crew`)
- **Permission** — `jpprison.user`; giving time needs `jpprison.admin`
- **Feature flag** — `features.minions`
- **Time command** — `/jpprison minion give <player> <minion> <time> [count]`
</div>

## What players get

- **Actual mini mobs.** Baby mob entities with a hand item and a name tag, not armor stands, so the crew looks alive while it works.
- **Three working at once.** The default cap is three deployed minions per player, each with its own purse and its own upgrades.
- **Different personalities.** The zombie is balanced, the pigman mines fast with a short range, and the villager is slow but scans wide and pays more.
- **Feedable time items.** Admins hand out clock items that are right-clicked to feed one specific mob, or consumed straight from the inventory with the submenu button.
- **Paid like mining.** Economy rewards, autosell value, pickaxe XP and block progress all flow to the owner.
- **Parking keeps the value.** Recalling a minion keeps its remaining time, and `PARK ALL` recalls the whole crew at once.

## How it works

Every minion has its own storage of seconds, filled only through time items. An admin runs `/jpprison minion give <player> <minion> <time> [count]`; the player right-clicks the clock item in hand (with no menu open) to feed that mob, or uses the `FEED` button in the mob's submenu to eat matching items from the inventory. Feeding past the cap is clamped and reported, never lost.

Opening `/minion` shows one head per type with its stored time and status. Left-clicking toggles deploy or park; right-clicking opens that mob's submenu with the deploy toggle, the feed button and the upgrades button. Deployment requires stored time, a free slot under `max-active-per-player` and an allowed `jpprison-enchants` flag at the deployment spot.

Deployed minions use the same walking engine as the autominer clone: they scan a traveling pocket, plan a real footpath around rock, walk to a block that has a proven standing spot and mine it on their own rhythm. Time is charged per broken block — walking between blocks is free — and parking, quitting or running dry keeps whatever is left.

Payouts are the mining payout without the pickaxe events: `autosell.yml` economy rewards with every owner multiplier, pickaxe XP, the block counter, pet and armor XP, and the block itself either sold (autosell on) or dropped to the inventory (autosell off). There are no enchant procs, no loot chests and no momentum extension. Each mob's upgrade levels apply live, even while it is out mining.

## Configure it

<div class="split" markdown>
<div class="split__text" markdown>
### Crew settings
The global file sets the shared rhythm, range, reward multiplier, cap and protection list. A mob file can override `speed-ticks`, `radius` and `reward-multiplier` for that type.
</div>
<div class="split__code" markdown>
```yaml title="minions.yml"
enabled: true
require-flag: true
radius: 4
speed-ticks: 24
walk-speed: 2.5
mine-range: 3.0
reward-multiplier: 1.0
max-stored-seconds: 43200
max-active-per-player: 3
give-pickaxe-xp: true
count-blocks: true
hand-material: "WOOD_PICKAXE"
```
</div>
</div>

| Bundled mob | Personality | Stats |
| --- | --- | --- |
| Zombie | Balanced grinder | 24 ticks per block, range 4, x1.0 rewards |
| Pigman | Fast digger, short range | 16 ticks per block, range 3, x0.9 rewards |
| Villager | Slow haggler, wide range | 32 ticks per block, range 5, x1.25 rewards |

Each mob type is a file under `minions/` with `id`, `name`, `entity`, `baby`, the menu `icon` and optional stat overrides. Adding a mob is a new file plus `/jpprison reload`. Only mobs with a real miniature form load — baby ageables, size-1 slimes and silverfish.

The per-mob upgrade menu ships eight modules. Levels are bought separately on each mob with `tokens` (or any configured economy) and persist across restarts.

| Module | Effect |
| --- | --- |
| Overclock | Mines faster: less time per block. |
| Sniffer | Smells breakable blocks further away. |
| Packs | Hauls more economies out of every block. |
| Broker | Sells every block for a better price. |
| Mentor | Learns more pickaxe XP per block. |
| Battery | Holds more stored mining time. |
| Recycler | Chance per block to burn no time at all. |
| Jackpot | Chance per block to pay double rewards. |

## Commands & permissions

| Command | Permission | What it does |
| --- | --- | --- |
| `/minion` (`/minions`, `/crew`) | `jpprison.user` | Opens the crew menu with deploy, park, park-all and submenus. |
| `/jpprison minion give <player> <minion> <time> [count]` | `jpprison.admin` | Gives time items for that mob. |
| `/jpprison minion check` | `jpprison.admin` | Reports the hook, the flag, how many are out and each mob's time. |

The give syntax, time formats and limits are listed in [Item deliveries](../reference/commands/items.md).

## Good to know

!!! warning "Hostile mobs cannot work in peaceful worlds"
    A baby zombie or pigman is a monster entity; on a peaceful world the server removes it, so deployment is refused with a clear message. The villager works everywhere.

!!! info "Time items are protected"
    A minion time item is recognized by its material and display name. Its click is canceled as soon as it is recognized, so the clock can never be placed as a block, and feeding never needs the menu.

!!! tip "Park before a reset"
    Parking a mob keeps its time and stops its task. Quitting the server parks the whole crew automatically, and the remaining time is saved.

!!! note "No procs, no chests"
    Minions pay rewards and XP but never trigger enchant procs or spawn loot chests, so they cannot replace an active miner.

## Related

<div class="cards" markdown>
- [**Autominer**](autominer.md)

    The single-clone version of the same mining engine.

- [**Autosell**](autosell.md)

    The per-block prices every minion-mined block pays out.

- [**Pickaxe & enchants**](pickaxe.md)

    The multipliers and XP curve shared by the whole crew.
</div>
