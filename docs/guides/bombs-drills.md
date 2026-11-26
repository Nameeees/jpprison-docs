---
description: Throwable TNT skulls and placeable hopper drills — how blasts and shafts carve the mine, pay rewards and respect your WorldGuard regions.
icon: bomb
---

# Bombs & drills

Bombs are throwable TNT skulls that carve a paying crater wherever they land. Drills are placeable hoppers that bore a vertical shaft on their own while the player keeps mining somewhere else.

<div class="glance" markdown>
- **Config files** — `bombs.yml` and `drills.yml`
- **Give commands** — `/jpprison bomb give`, `/jpprison drill give`
- **Permission** — `jpprison.admin` (giving)
- **Feature flags** — `features.bombs`, `features.drills`
- **Gate** — the `jpprison-enchants` flag, per broken block
</div>

## What players get

- **Throwable craters.** A bomb is held and right-clicked; the skull flies toward where the player aims and detonates on arrival.
- **A bomb for every job.** The bundled set has a balanced TNT bomb, a heavy nuke and a fast mini, each with its own blast size, range and reward multiplier.
- **Hands-off shafts.** Right-clicking a drill on the top face of a block plants the hopper and bores straight down, one layer at a time.
- **Paid like mining.** Every block a blast or shaft breaks pays its `autosell.yml` economy rewards, and the block value is sold or dropped according to the player's autosell toggle.
- **Protected blocks stay safe.** Bedrock, barriers, chests, spawners and any other material on the `protect` list are never broken.
- **No waste.** A bomb that breaks nothing is refunded, and breaking a running drill stops it with the blocks it already mined paid out.

## How it works

Bombs are thrown with a right-click. The aim point is raycast up to the bomb's `max-distance` (and dropped to the ground when the player aims at the sky), then the skull flies guided to that point and detonates on arrival, on an early wall impact or on a safety timeout. The blast is a sphere whose radius comes from the bomb file, and each broken block is gated individually.

Drills are placed with a right-click on the top face of a block. The hopper is consumed and planted, then bores a vertical shaft one square layer per `speed-ticks`, riding the hole down as it digs. The shaft floor is the flag region's lowest Y; without a region the drill digs its `max-depth`. Two shafts may not overlap, and breaking the hopper stops the drill early with a partial payout and no refund. Up to `max-active-per-player` drills can run per player at once.

Both tools check the flag block by block: only blocks where `jpprison-enchants` is allowed are broken, and deny sub-regions stay intact. A bomb that breaks nothing fizzles and is returned to the thrower. Without WorldGuard installed the flag check is skipped, and `require-flag: false` allows both tools anywhere except deny regions.

Payments are calculated before each block is cleared. Economy rewards are rolled per block, the block itself is sold when autosell is on or handed to the inventory when it is off, and the tool's `reward-multiplier` scales both the economy rewards and the sell payout (physical drops are never scaled). Blasts and shafts do not grant pickaxe XP, do not trigger enchant procs and do not count toward `blocks_mined`, so they cannot be used to farm leveling progress.

## Configure it

<div class="split" markdown>
<div class="split__text" markdown>
### Bombs
Each entry under `bombs:` is one throwable type, keyed by id. Item names must be unique because identity on 1.8 is material plus display name.
</div>
<div class="split__code" markdown>
```yaml title="bombs.yml"
enabled: true
require-flag: true
protect:
  - BEDROCK
  - BARRIER
  - CHEST
bombs:
  tnt:
    material: PLAYER_HEAD
    name: "&c&lTNT Bomb"
    radius: 3
    reward-multiplier: 1.0
    throw-speed: 1.6
    fuse-ticks: 100
    max-distance: 64.0
    enabled: true
```
</div>
</div>

| Bomb key | What it does |
| --- | --- |
| `radius` | Blast sphere radius in blocks (1-8). |
| `reward-multiplier` | Scales economy rewards and the autosell payout (0-100). |
| `throw-speed` | Guided flight speed in blocks per tick. |
| `fuse-ticks` | Safety margin added on top of the expected flight time. |
| `max-distance` | Maximum aim distance in blocks (8-128). |

<div class="split" markdown>
<div class="split__text" markdown>
### Drills
Each entry under `drills:` is one placeable type. The top-level keys control the shared limits, the protection list and the flag requirement.
</div>
<div class="split__code" markdown>
```yaml title="drills.yml"
enabled: true
require-flag: true
max-active-per-player: 3
protect:
  - BEDROCK
  - CHEST
drills:
  drill:
    material: HOPPER
    name: "&6&lDrill"
    radius: 1
    reward-multiplier: 1.0
    speed-ticks: 5
    max-depth: 64
    enabled: true
```
</div>
</div>

| Key | What it does |
| --- | --- |
| `radius` | Shaft half-size (0-3; 1 = a 3x3 layer). |
| `reward-multiplier` | Scales economy rewards and the autosell payout (0-100). |
| `speed-ticks` | Ticks spent per dug layer. |
| `max-depth` | Fallback depth in blocks when no flag region supplies a floor. |
| `max-active-per-player` | Live drills per player (1-32). |

## Commands & permissions

| Command | Permission | What it does |
| --- | --- | --- |
| `/jpprison bomb give <player> [bomb] [count]` | `jpprison.admin` | Gives throwable bombs; the default bomb is used when omitted. |
| `/jpprison bomb check` | `jpprison.admin` | Reports the gate at your feet: WorldGuard hook, flag value and verdict. |
| `/jpprison drill give <player> [drill] [count]` | `jpprison.admin` | Gives placeable drills; the default drill is used when omitted. |

Using a bomb or drill needs no separate node: owning the item is the permission, and the flag decides where it works. The give forms and their arguments are documented in [Item deliveries](../reference/commands/items.md).

## Good to know

!!! warning "One bad block does not spoil the blast"
    Bombs and drills check the flag per block, so a blast that clips a deny region breaks only the allowed blocks and leaves the rest untouched.

!!! tip "A bomb that breaks nothing pays the item back"
    When a throw finds no breakable block, the bomb is refunded to the thrower and the chat message explains why.

!!! note "Drills are live state"
    Running drills are runtime-only: `/jpprison reload` or a server stop ends them with their mined payout, and the per-player cap only counts drills running right now.

!!! info "Tools are not pickaxes"
    Blasts and shafts pay block rewards and block value, but grant no pickaxe XP, trigger no enchant procs and add nothing to the mined-block counter.

## Related

<div class="cards" markdown>
- [**Autosell**](autosell.md)

    The per-block prices and economy rewards every blast and shaft pays out.

- [**Pickaxe & enchants**](pickaxe.md)

    The mining systems these tools deliberately stay separate from.

- [**Regions, zones & protection**](worldguard.md)

    The flag that decides which blocks a tool may break.
</div>
