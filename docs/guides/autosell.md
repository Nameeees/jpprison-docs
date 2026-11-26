---
description: How JPPrison sells mined blocks the instant they break — per-block prices, pickaxe XP and extra economy rewards, plus the toggle and sell commands.
icon: coins
---

# Autosell

Autosell turns every mined block into money the moment it breaks, so players never carry cobblestone to a shop. Each block can pay its own price, its own pickaxe XP and extra rewards in any economy you run.

<div class="glance" markdown>
- **Config file** — `autosell.yml`
- **Command** — `/autosell` (alias `/as`)
- **Permission** — `jpprison.user`
- **Feature flag** — `features.autosell`
- **Payout currency** — `autosell.payout-currency` in `config.yml`
</div>

## What players get

- **Instant payouts.** A block mined inside the mine is sold on the spot and never reaches the inventory, so mining sessions stay clean.
- **Prices that fit your mine.** Common stone can pay a little while diamond ore pays a lot; every value is yours to tune.
- **More than money.** A block can also pay tokens, gems or any economy you created, each with its own chance and amount range.
- **Pickaxe XP on top.** Every sold block still grants pickaxe XP, so autosell doubles as the leveling pace of the server.
- **Manual selling.** `/sell` sells the item in hand and `/sellall` empties the whole inventory for players who prefer to stockpile.
- **A visible toggle.** `/autosell` switches the behavior on or off, and scoreboards can display the current state with `%jpprison_autosell%`.

## How it works

When a player breaks a block inside the `jpprison-enchants` WorldGuard flag, JPPrison looks it up in `autosell.yml` and reads three things: the `sell` value, the `xp` and every `rewards` entry that wins its chance roll. XP and economy rewards are paid on every mined block; the sell value is paid only when autosell is on. With autosell off, the block drops as vanilla would.

Outside the flag — or inside a region that denies it — autosell is ignored even when the toggle is on. The block drops normally and no payment is made, which keeps hub worlds and protected areas untouched.

Payouts run through the same multiplier chain as any mining income: pickaxe enchant multipliers, prestige, shards, runes, pets and timed boosts, all capped by `boosts.global-cap`. The two manual commands are deliberate exceptions — they have no pickaxe context, so `/sell` and `/sellall` stay unboosted.

Ores whose vanilla drop is an item rather than the block (coal, diamond, emerald, redstone, lapis, quartz, glowstone and the 1.17+ raw ores) inherit the block price automatically, so their drops sell too without a second entry. If you price the item explicitly, that price wins.

## Configure it

<div class="split" markdown>
<div class="split__text" markdown>
### Prices and defaults
The short form `BLOCK: price` sets only the sell value. The extended form adds XP and economy rewards, each reward with an optional chance and a `min`/`max` range. Anything not listed falls back to `defaults`.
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

defaults:
  price: 0.5
  xp: 1
```
</div>
</div>

| Key | What it does |
| --- | --- |
| `sell` | Amount paid for the block, in the payout currency. |
| `xp` | Pickaxe XP granted for the block. |
| `rewards.<economy>` | Extra payout of that economy, with `chance` (default 100), `min` and `max`. |
| `defaults.price` / `defaults.xp` | Fallback values for every block without its own entry. |

Two keys in `config.yml` decide where the money goes and how players start:

```yaml title="config.yml"
autosell:
  default-toggle: false   # state for new players
  payout-currency: money  # money = Vault money, or any economy id
```

## Commands & permissions

| Command | Permission | What it does |
| --- | --- | --- |
| `/autosell` (`/as`) | `jpprison.user` | Toggles automatic selling for you. |
| `/sell` | `jpprison.user` | Sells the item you are holding. |
| `/sellall` (`/sa`) | `jpprison.user` | Sells your whole inventory. |

The full syntax, aliases and error messages are listed in [Player commands](../reference/commands/player.md).

## Good to know

!!! warning "The flag comes first"
    Autosell only pays inside a region where `jpprison-enchants` is allowed. Outside it, or on deny, the toggle is ignored and blocks drop into the inventory.

!!! tip "Edit, then reload"
    Prices are read from disk on `/jpprison reload`; there is no restart and no recompile. Existing balances are never touched by a price change.

!!! note "One switch disables the whole module"
    Setting `features.autosell: false` stops the toggle and both sell commands at once, but keeps every configured price for when you turn it back on.

## Related

<div class="cards" markdown>
- [**Economies**](economies.md)

    Tokens, gems and any currency you invent — the accounts autosell rewards land in.

- [**Pickaxe & enchants**](pickaxe.md)

    The upgrade menu whose multipliers scale every autosell payout.

- [**Regions, zones & protection**](worldguard.md)

    Set the flag that enables mining income and per-region sell rules.
</div>
