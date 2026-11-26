---
description: How the jpprison-enchants WorldGuard flag gates mining rewards, and how zones tune or protect each region.
icon: shield
---

# Regions, zones & protection

JPPrison pays players for mining only inside the region you flag as a mine. That flag gates rewards, progression and destructive tools; zones tune, disable or multiply what each region pays.

<div class="glance" markdown>
- **Integration** — WorldGuard 6.x and 7.x+ (optional, no hard dependency)
- **Flag** — `jpprison-enchants`, registered automatically on startup
- **Config file** — `zones.yml` (per-region rules); `require-flag` switches in the module files
- **Commands** — `/rg flag <region> jpprison-enchants allow`
- **Related guide** — [Autosell](autosell.md)
</div>

## What players get

- **A real mine** — blocks pay only where you flag them; anywhere else mining behaves like vanilla.
- **Protection respected** — the pipeline runs after every protection plugin, so a cancelled break is never mined, sold or paid.
- **Safe sub-regions** — a DENY area inside the mine never pays and never lets a bomb, drill, clone or minion break it.
- **Per-region tuning** — a VIP mine can pay double or ban the laggiest enchants.

## How it works

### The flag gate

On startup, JPPrison registers a custom WorldGuard flag named `jpprison-enchants`. You enable the mine with one command: `/rg flag <region> jpprison-enchants allow`. The flag has three states:

| State | Mining rewards and XP | Destructive tools |
|---|---|---|
| `allow` | Paid, counted and boosted normally. | Break and pay inside the region. |
| `deny` | Never paid, never counted. | Refuse, fizzle or skip the blocked blocks. |
| Undefined (no flag) | Not paid: the block breaks and drops, nothing else. | Refuse where `require-flag` is on. |

Mining outside the flag region still breaks blocks, but grants no economy rewards, no autosell payout, no pickaxe, pet or armor XP and no `blocks_mined` progress. An enabled autosell is ignored there and the block drops into the inventory.

The gate is fail-open without WorldGuard: if the plugin is not installed there are no regions to check, so everything pays. A DENY region always blocks, even when a module has `require-flag: false`.

### Protection

The block-break handler runs at `MONITOR` with `ignoreCancelled`, after WorldGuard and any other protection plugin. A cancelled break touches nothing: no block removal, no drops, no rewards, no procs. Destructive tools read the block location, not the player, so standing outside a protected region cannot mine inside it.

### Progression gating

Inside an ALLOW region a normal break pays economy rewards, pickaxe XP, pet and armor XP and the mined-block counter; enchant sweeps, the clone and minions count too. Outside, or on DENY, progression is skipped but the block still breaks and drops. The pickaxe menu also hides every enchant except efficiency while the player stands in a DENY region.

### Zones

`zones.yml` binds WorldGuard region ids to rules. A zone can:

- **Disable enchants** — `disabled-enchants`: those ids never trigger there, with no break-type rolls, procs or multiplier contribution.
- **Disable features** — `disabled-features`: mining enforces `autosell` (drops instead of selling) and `enchants` (no procs, no sweeps); other modules keep their global switch.
- **Multiply payouts** — `reward-multiplier`, `sell-multiplier` and `xp-multiplier` scale rewards, autosell and XP (`2.0` doubles, `1.0` is neutral, `0` pays nothing).

A missing `regions:` list defaults to the zone key itself, and `"*"` matches everywhere even without WorldGuard. Overlapping zones stack by product, clamped to x1000. Multipliers pay on top of the `autosell.yml` audit and after `boosts.global-cap`, like timed boosts.

## Configure it

The flag command is the whole setup:

```bash
/rg flag <region> jpprison-enchants allow
```

!!! tip "Keep DENY sub-regions inside an ALLOW mine"
    A small `deny` area is the easy way to protect a spawn platform, a shop or a build inside the mine. Bombs, drills, the clone and minions all check each block, so they skip it automatically.

Zones are configured per region:

```yaml title="zones.yml"
settings:
  enabled: true

zones:
  mina-vip:
    regions: [mina-vip]
    disabled-enchants: [nuke, meteor, apocalypse]
    disabled-features: []
    reward-multiplier: 2.0
    sell-multiplier: 2.0
    xp-multiplier: 1.5
  mina-prestigio:
    regions: [mina-prestigio]
    disabled-enchants: [explosive, jackhammer, layer, nuke, thunder]
    disabled-features: [autosell]
    reward-multiplier: 3.0
    xp-multiplier: 2.0
```

Everything is fail-open: an unknown enchant id or feature id never breaks startup, it simply never matches. Rules apply on `/jpprison reload`.

### Module flag switches

Bombs, drills, autominer, minions, loot chests and LuckyBlocks each carry a `require-flag` key. On (the default) they only work where the flag is ALLOW; off, they work anywhere except DENY regions.

## Commands & permissions

| Command | Permission | What it does |
|---|---|---|
| `/rg flag <region> jpprison-enchants allow` | WorldGuard's flag permission | Enables mining rewards there; `deny` blocks them and the destructive tools. |
| `/jpprison bomb check`, `/jpprison autominer check`, `/jpprison minion check` | `jpprison.admin` | In-game diagnostics: hook state, flag value and whether the action would happen. |

## Good to know

!!! note "WorldGuard is optional"
    Without WorldGuard, flag checks are skipped and mining pays everywhere. Zones with an explicit region never match, but a `"*"` zone still applies, so per-zone rules work on a server with no region plugin.

!!! warning "The flag must be defined at the block"
    A player standing in an ALLOW region but mining a block just outside it does not get paid. This protects neighboring protected areas and makes the gate predictable at region borders.

!!! tip "Use the diagnostics first"
    If a mine pays nothing, run `/jpprison bomb check` standing in it. It prints the hook state, the flag value and the verdict with the exact reason, which is faster than guessing between flag, zone and feature settings.

## Related

<div class="cards" markdown>
- [**Autosell**](autosell.md)

    What the mine pays per block and why autosell only sells inside the flag.

- [**WorldGuard & zones**](../developer/worldguard.md)

    The API for reading the flag and zone rules from other plugins.

- [**Core concepts**](../start/concepts.md)

    The mental model behind the flag gate, feature flags and data files.
</div>