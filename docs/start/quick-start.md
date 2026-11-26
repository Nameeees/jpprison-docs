---
description: Flag your mine, price your blocks and give yourself a test kit — the ten-minute path from a fresh JPPrison install to a paying prison loop.
icon: zap
---

# Quick start

This page takes a fresh install to a working prison loop: a region that pays, a block price table and a test kit to mine with. It assumes JPPrison is installed and that you are op on the server.

<div class="glance" markdown>
- **Prerequisite** — JPPrison installed ([Installation](installation.md))
- **Region flag** — `jpprison-enchants`
- **Payout table** — `autosell.yml`
- **Apply changes** — `/jpprison reload`
</div>

<div class="steps">
<div class="step"><h3>Flag your mine</h3><p>Allow the <code>jpprison-enchants</code> flag in your mine region.</p></div>
<div class="step"><h3>Price your blocks</h3><p>Set the money, XP and currency rewards of each block in <code>autosell.yml</code>.</p></div>
<div class="step"><h3>Tune the core settings</h3><p>Pickaxe curve, autosell toggle, prestige and feature flags in <code>config.yml</code>.</p></div>
<div class="step"><h3>Mine with a test kit</h3><p>Give yourself orbs, shards, bombs and time, then check your balance.</p></div>
</div>

## Flag your mine

Mining rewards are gated by the custom `jpprison-enchants` WorldGuard flag. Create your mine region as usual, then allow the flag in it:

```text
/rg flag <region> jpprison-enchants allow
```

| Flag state | What happens inside the region |
|---|---|
| `allow` | Economy rewards, pickaxe XP, pet and armor XP, block counters and autosell all work. |
| `deny` | No rewards and no autosell; blocks still break normally. |
| Undefined, or outside any region | No economy rewards and no autosell: blocks drop into the inventory instead. The break itself works. |
| No WorldGuard installed | There are no regions to enforce, so everything works everywhere. |

The same gate covers bombs, drills, the autominer, minions and loot chests, so every destructive tool respects your mines.

!!! tip "Per-mine rules"
    Need a mine where some enchants never fire, autosell is off, or payouts are multiplied? That is what `zones.yml` is for; see [Regions, zones & protection](../guides/worldguard.md).

## Price your blocks

`autosell.yml` is the payout table of the whole server. Every system pays what you configure here: normal mining, enchant sweeps, bombs, drills, the clone miner and minions.

<div class="split" markdown>
<div class="split__text" markdown>
### One table for every payout

Each block can set the `sell` value in the autosell currency, the pickaxe `xp` it grants and one `rewards` entry per economy. `chance` is optional and defaults to 100.
</div>
<div class="split__code" markdown>
```yaml title="autosell.yml"
prices:
  STONE:
    sell: 1.0
    xp: 1
    rewards:
      tokens:
        chance: 100.0
        min: 50
        max: 150
      gems:
        chance: 8.0
        min: 10
        max: 30
  DIAMOND_ORE:
    sell: 75.0
    xp: 25
    rewards:
      tokens:
        min: 100
        max: 300
      gems:
        min: 15
        max: 40

defaults:
  xp: 1
  price: 0.5
```
</div>
</div>

Blocks you do not list use `defaults.xp` and `defaults.price`. Ores that drop items instead of blocks (coal, diamond, emerald, redstone, lapis, quartz, glowstone and the 1.17+ raw ores) automatically price their drop items too, so they sell out of the box.

## Tune the core settings

The fastest way to configure your server is in-game:

- Run `/jpprison setup` to pick a ready-made preset (`Minimal / Starter`, `Classic Prison`, `OP Prison`, or `High-Performance 80+ Players`), switch between English and Spanish (`en`/`es`), and set your server's global color theme.
- Run `/jpprison panel` to edit modules, chat messages, enchants (including a 1-click global cost/chance scaler), `autosell.yml` blocks (with **+ Add Block From Hand**), pickaxe/prestige settings, and WorldGuard mine zones without touching YAML.

If you prefer editing `config.yml` directly, these are the keys worth reviewing before launch:

```yaml title="config.yml"
language: en          # en | es
theme:
  primary: "&d"       # re-themes the entire plugin (supports & and &#RRGGBB)

mining:
  messages:
    block-rewards: true
    chanty: true

pickaxe:
  xp-per-level: 100     # XP for level 1; total for level n is n^exponent * this
  xp-curve-exponent: 2.0
  max-level: 0          # 0 = infinite levels

autosell:
  default-toggle: false # whether /autosell starts ON for new players
  payout-currency: money

economy:
  vault-currency: money # economy exposed to Vault shop plugins ('none' disables)
```

The full map is in [Configuration](configuration.md), and [Pickaxe & enchants](../guides/pickaxe.md) covers the upgrade menu and the enchant files.

## Give yourself a test kit

Use these from the console or as an op. Time formats accept `30s`, `10m`, `2:30m`, `2h` and `1d`.

```bash
/orb <player> 1000
/shard <player> power-shard 3
/rune <player> power-rune 3
/jpprison bomb give <player> nuke 5
/jpprison drill give <player> excavator 1
/jpprison autominer give <player> 10m
/jpprison minion give <player> zombie 10m 2
/jpprison crate give <player> legendary 1
```

## Check the loop

Mine a block inside the flagged region. The block's `rewards` pay into their economies, the pickaxe gains XP, and the chat shows what was earned. Then:

- `/prison balance` lists every balance, an estimated hourly income and your cheapest enchant upgrades.
- `/autosell` toggles instant selling. With it off, blocks drop into your inventory while rewards still pay.
- `/stats` opens your profile card with levels, balances and leaderboard positions.
- `/guide` (admin) opens the in-game reference hub for every system.

If nothing pays, check the flag state first: rewards only happen inside an `allow` region. Outside one, blocks drop by design.

## Related

<div class="cards" markdown>
- [**Installation**](installation.md)

    Requirements and every file the first start generates.

- [**Configuration**](configuration.md)

    The config map, the 28 feature flags and what a reload applies.

- [**All systems**](../guides/index.md)

    Every system in one card grid, with the guide for each.
</div>
