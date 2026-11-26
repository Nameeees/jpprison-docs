---
description: Global pickaxe prestige, the momentum combo and timed server boosts, plus the cap that keeps them from running away.
icon: crown
---

# Prestige, momentum & boosts

Three systems stack more value out of the same mine: prestige resets the pickaxe for permanent bonuses, momentum rewards nonstop mining and timed boosts multiply XP or a currency.

<div class="glance" markdown>
- **Config files** — `config.yml` (`pickaxe.prestige`, `boosts`) and `enchants/momentum.yml`
- **Commands** — `/prison prestige`, `/xpboost`, `/<economy> boost`, `/boosts`
- **Permissions** — `jpprison.user` to prestige and read totals; boosts are `jpprison.admin`
- **Feature flags** — `features.prestige`, `features.momentum`, `features.boosts`
- **Related guide** — [Pickaxe & enchants](pickaxe.md)
</div>

## What players get

- **Permanent prestige** — reset the pickaxe at the required level for reward and XP multipliers, with optional per-tier requirements and prices.
- **A momentum combo** — mine without a long pause to build a multiplier, with milestone celebrations along the way.
- **Timed boosts** — an admin can launch a double-XP or double-tokens window for one player or everyone.
- **One readable total** — `/boosts` shows the final multipliers, cap included.

## How it works

### Global prestige

The prestige number is account-wide. To prestige, reach the required pickaxe level (level 100 by default via `pickaxe.prestige.max-level`), then confirm from the prestige button at the top of the pickaxe menu or run `/prison prestige`.

Only pickaxe XP is reset. Enchant levels, economies, pets, robots and every other system are untouched. Each prestige adds `economy-multiplier-per-level` to economy rewards and `xp-multiplier-per-level` to pickaxe XP. The XP multiplier is capped by `xp-multiplier-cap`, so with the defaults (+5% per prestige, cap x2.0) it stops growing after 20 prestiges while the reward multiplier keeps going.

Optional tiers under `pickaxe.prestige.levels.<n>` override the requirement and price for that prestige number:

- `required-level` — the pickaxe level needed for that tier, still capped by `pickaxe.max-level` so no tier can be unreachable.
- `cost` and `cost-economy` — charged atomically before the reset, in any loaded economy. A cost of `0` is free.

Missing tiers fall back to the defaults: past the last defined tier the default requirement and free price apply again.

### Momentum

Momentum is a normal enchant: own it, upgrade it with its `upgrade-economy`, and it starts paying while mining. The combo starts with the first break and stays alive while breaks keep coming within `timeout-seconds` (3 by default); a longer pause drops it back to x1.

The `levels:` list holds time thresholds (`30s`, `5m`, `10m`) with per-economy values plus optional `title`, `subtitle`, `sound` and `message`. Reaching one announces it, and the reached thresholds sum into the multiplier reported by `/boosts`, `/stats` and the pickaxe head. The enchant's own prestige adds `momentum-bonus`.

### Timed boosts

`/xpboost <player> <multiplier> <time>` multiplies pickaxe XP; `/<economy> boost <player> <multiplier> <time>` does the same for one economy. Use `global` instead of a player name to affect everyone online.

- **Multiplier** — `1.01` to `100`. Values outside the range are clamped.
- **Time** — `30s`, `2m` or `2:30m` (minutes:seconds). The duration is clamped to `pickaxe.xp-boosts.max-duration-minutes` for XP or `economy-boosts.max-duration-minutes` for economies.
- **Scope** — boosts apply to mining income only. Admin `give`/`pay` credits, shop deposits and crate commands stay raw and are never multiplied.

A robot collection counts as income, so an active economy boost multiplies the collected amount too. Players read their totals with `/boosts`; admins get the per-source breakdown with `/jpprison boost <player>`.

### Stacking and the cap

The stacked payout multiplier is built from pickaxe prestige, shards, runes, pets and momentum. `boosts.global-cap` is the ceiling for that number at every payout site: rewards, autosell and pickaxe XP; `0` means uncapped.

Timed boosts and admin grants always apply on top of the capped stack and are never capped themselves. Zone multipliers from `zones.yml` also pay after the cap, like timed boosts.

## Configure it

Prestige is plain `config.yml`:

<div class="split" markdown>
<div class="split__text" markdown>
### Prestige in config.yml
The defaults give +2% rewards and +5% XP per prestige. Add a `levels:` section only when you want priced or level-gated tiers; leave it out for a free, infinite track.
</div>
<div class="split__code" markdown>
```yaml title="config.yml"
pickaxe:
  prestige:
    enabled: true
    max-level: 100
    economy-multiplier-per-level: 0.02
    xp-multiplier-per-level: 0.05
    xp-multiplier-cap: 2.0
    announce: true
```
</div>
</div>

Momentum lives with the enchant itself:

```yaml title="enchants/momentum.yml"
id: momentum
max-level: 30
cost-per-level: 8000
upgrade-economy: gems
timeout-seconds: 3
levels:
  30s:
    money: 0.5
    title: "&b&lCOMBO"
    subtitle: "&730s of mining!"
    sound: ENTITY_PLAYER_LEVELUP
  5m:
    tokens: 0.8
  10m:
    gems: 0.3
    money: 1.0
```

With `levels:` keys being seconds and the values being fractions added to the multiplier, a `money: 0.5` milestone means +50% money on top of the base x1 while the combo is alive.

## Commands & permissions

| Command | Permission | What it does |
|---|---|---|
| `/prison prestige` | `jpprison.user` | Prestiges the held pickaxe when the requirement is met. |
| `/boosts` | `jpprison.user` | Prints the player's final multipliers. Alias: `/multipliers`. |
| `/xpboost <player or global> <multiplier> <time>` | `jpprison.admin` | Temporary pickaxe XP boost. |
| `/<economy> boost <player or global> <multiplier> <time>` | `jpprison.admin` | Temporary boost of that economy. |
| `/jpprison boost <player>` | `jpprison.admin` | Per-source breakdown of a player's multipliers. |

## Good to know

!!! note "Prestige never touches enchants"
    The reset only clears pickaxe XP. Enchant levels, per-enchant prestige, balances, pets and robots stay exactly as they were, which is what makes prestiging safe at any point.

!!! tip "Check the cap marker"
    `/boosts` marks a line with `(cap)` when `boosts.global-cap` clamped it. If every player shows the same total, the cap is the reason, not a broken boost.

!!! warning "Boost windows end on the clock"
    Timed boosts are in-memory and expire on their own; they are not saved across a restart. Durations are clamped at grant time, so an oversized time is silently shortened rather than rejected.

## Related

<div class="cards" markdown>
- [**Pickaxe & enchants**](pickaxe.md)

    Enchant levels, per-enchant prestige, shards and runes: the full payout stack.

- [**Shards, runes & armors**](gear.md)

    The insertable boosts and armor sets capped by `boosts.global-cap`.

- [**Quests, stats & earnings**](progression.md)

    Where the multipliers show up in the profile card and earnings dashboard.
</div>