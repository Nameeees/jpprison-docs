---
description: Socket shards and runes into your pickaxe for passive boosts, then climb a ten-set boost armor chain that levels up as you mine.
icon: gem
---

# Shards, runes & armors

Shards and runes are insertable boosts socketed into the pickaxe, and boost armors are a ten-set progression chain worn as real armor pieces. Both systems add passive multipliers on top of enchants and prestige.

<div class="glance" markdown>
- **Config files** — `shards.yml`, `runes.yml`, `armors.yml`
- **Menus** — opened from the pickaxe menu (Shards, Runes) and with `/armor`
- **Give commands** — `/shard`, `/rune` (`/jpprison` forms still work)
- **Permissions** — `jpprison.user`; giving needs `jpprison.admin`
- **Feature flags** — `features.shards`, `features.runes`, `features.armors`
</div>

## What players get

- **Nine shard sockets and nine rune sockets.** Both grids unlock progressively as the pickaxe levels up, from level 0 to level 80.
- **Thirteen boost types.** XP, sell value, per-economy rewards, combo, enchant chance, enchant multipliers, upgrade cost, drops, key chance and four potion effects.
- **Safe experimenting.** Inserting and upgrading never destroys anything: right-click or shift-click extracts a shard or rune back as items.
- **A real armor progression.** Ten sets unlock in order, each starting exactly where the previous one peaked, so upgrades never lose power.
- **Wearable rewards.** An equipped set puts the four physical armor pieces on the player, named and locked in place.
- **Levels from mining.** Armor gains XP per block mined, and every level adds a little more to its bonuses.

## How it works

Shards and runes are not right-click items. They are inserted by clicking a socket in their menu. A normal click consumes as many matching units as fit before the socket's `max-level` and adds one level per unit; a different shard or rune is refused. Right-click or shift-click on a filled socket extracts it back as items, and a slot locked by pickaxe level refuses insertion but still allows extraction, so nothing can ever be trapped behind a prestige.

Every socket starts empty. The menus define nine slots in a 3x3 grid with `unlock-levels:` mapping each slot to a required pickaxe level — `0`, `10`, `20`, `30`, `40`, `50`, `60`, `70` and `80` in the bundled layout. The item's encoded `{id}` lore line is its identity, so renaming a shard or rune never orphans items that were already given out.

Boost armors work as an unlock chain in file order. The first set is always available; each next set unlocks the moment the previous one reaches its maximum level, and unlocking auto-equips it. Exactly one set is equipped at a time and only its boosts apply. Each set's level-1 values start where the previous set's maximum ended, so combining sets is never a downgrade — the new set simply adds new bonus lines on top. Mining blocks with a set equipped grants it `xp-per-block` armor XP; that XP is flag-independent, like pet XP.

Equipping a set also places the four real armor pieces. They are locked in the player's slots — clicks, drags, drops, dispensers and death cannot remove them — and only the `/armor` menu can equip or unequip a set. Equipping refuses to run if foreign gear already occupies a slot, so no existing item is ever replaced or deleted.

## Configure it

<div class="split" markdown>
<div class="split__text" markdown>
### Shards and runes
Each entry declares a `max-level` and an `effects:` map. A key is either a boost type or `type.target`, and the value is the boost per level. Values accept `5` (+5%), `0.05` as a ratio, or a list such as `[5, 4, 3]` for per-level amounts.
</div>
<div class="split__code" markdown>
```yaml title="shards.yml"
shards:
  power-shard:
    name: "Power"
    icon: GOLD_NUGGET
    max-level: 10
    effects:
      rewards: 5
  lucky-shard:
    name: "Lucky"
    icon: ARROW
    max-level: 10
    effects:
      chance.lucky: 4
  savings-shard:
    name: "Savvy"
    icon: ANVIL
    max-level: 10
    effects:
      cost: 3
```
</div>
</div>

| Effect key | What it boosts |
| --- | --- |
| `xp` | Pickaxe XP earned by mining. |
| `sell` | Autosell value of mined blocks. |
| `rewards[.<economy>]` | Block rewards of that economy (no target = all economies). |
| `combo` | Momentum combo multiplier. |
| `chance[.<enchant>]` | Activation chance of that enchant (no target = all enchants). |
| `multiplier[.<enchant>]` | Reward multiplier of that multiplier enchant. |
| `cost[.<enchant>]` | Enchant upgrade cost (total discount capped at 50%). |
| `drops` | Physical block drop amounts. |
| `key` | Chance to trigger the key-all drops flow. |
| `haste` | Haste levels while holding the pickaxe (cap 5). |
| `run` | Speed levels while holding the pickaxe (cap 3). |
| `jump` | Jump Boost levels while holding the pickaxe (cap 3). |
| `vision` | Night Vision while holding the pickaxe (cap 1). |

The same map and the same types work in `runes.yml`. The bundled shards cover rewards, XP, sell value, combo, Lucky chance, haste/speed, drops, key chance and upgrade cost; the bundled runes cover global and targeted enchant chance, Fortune's multiplier, XP, sell, combo and two cost discounts.

`armors.yml` defines the chain in file order with `name`, `icon`, optional `set` (the material prefix of the worn pieces), `max-level`, `xp-per-level`, `xp-per-block`, `growth-per-level` and the same 13-type `effects:` map.

| Set | Max level | Boosts |
| --- | --- | --- |
| Cloth Wraps | 5 | Pickaxe XP |
| Crimson Hide | 3 | Pickaxe XP |
| Amber Hide | 3 | Pickaxe XP |
| Moss Hide | 4 | Pickaxe XP |
| Azure Hide | 4 | Pickaxe XP |
| Violet Hide | 4 | Pickaxe XP |
| Chain Vest | 5 | XP, tokens, sell value |
| Iron Plate | 10 | XP, tokens, sell value |
| Gilded Plate | 10 | Adds gems |
| Diamond Plate | 15 | Adds combo |

## Commands & permissions

| Command | Permission | What it does |
| --- | --- | --- |
| `/armor` (`/armors`) | `jpprison.user` | Opens the armor menu to equip, unequip and inspect sets. |
| `/shard <player> <shard> [count]` | `jpprison.admin` | Gives shard items (`/jpprison shard give` still works). |
| `/rune <player> <rune> [count]` | `jpprison.admin` | Gives rune items (`/jpprison rune give` still works). |
| `/jpprison armor reset <player> [armor]` | `jpprison.admin` | Resets armor data and re-equips the highest unlocked set. |

Item give syntax is documented in [Item deliveries](../reference/commands/items.md); armor reset is under [Admin commands](../reference/commands/admin.md).

## Good to know

!!! tip "Locked slots still give items back"
    A socket locked by pickaxe level refuses new insertions, but extraction keeps working, so resetting or prestiging the pickaxe can never strand a shard or rune inside a locked slot.

!!! warning "Worn armor cannot be removed by hand"
    Clicks, drags, drops, dispensers and death are blocked for equipped pieces; removing a set only happens from the `/armor` menu, which also refuses to overwrite foreign gear.

!!! note "Effects apply where the payout happens"
    A shard or rune effect is applied at the payout site itself, so XP, rewards, sell value, momentum and chance boosts stack with pets, enchants and timed boosts under `boosts.global-cap`.

!!! info "Independent switches"
    `features.shards`, `features.runes` and `features.armors` disable their own menus and boosts without touching the other two, and stored levels are kept.

## Related

<div class="cards" markdown>
- [**Pickaxe & enchants**](pickaxe.md)

    The menu these sockets open from and the enchants they amplify.

- [**Prestige, momentum & boosts**](power.md)

    How these passives stack with prestige, combo and timed multipliers.

- [**Economies**](economies.md)

    The per-economy rewards that `rewards.<id>` effects target.
</div>
