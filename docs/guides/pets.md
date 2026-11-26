---
description: Floating-head pets that follow you, boost sell value, XP, momentum and economy rewards, level up while you mine, and unlock through items or lucky blocks.
icon: paw
---

# Pets

Pets are floating heads that follow the player everywhere and boost what mining pays. There are thirteen themed companions, each with its own look, movement style and boost set that grows as the pet levels up.

<div class="glance" markdown>
- **Config file** — `pets.yml`
- **Command** — `/pets` (aliases `/pet`, `/pet-pets`)
- **Permissions** — `jpprison.user`, plus per-pet `jpprison.pet.<id>`
- **Feature flag** — `features.pets`
- **Admin give** — `/pets give <player> <pet>`
</div>

## What players get

- **Thirteen companions.** Boomber, Rotty, Bonez, Voidwalker, Ember, Webby, Specter, Hexa, Grumble, Venom, Oinker, Purrito and Boing, each with its own head, trail and movement style.
- **Real boosts.** Sell value, pickaxe XP, momentum and per-economy block rewards are multiplied whenever the pet is out.
- **Levels from mining.** A spawned pet earns XP per block mined; every level raises its configured boosts.
- **Two unlock paths.** An admin-given head item unlocks a pet forever, and a pet lucky block rolls a random unowned companion.
- **A customization menu.** The pet submenu toggles equip, opens mini armor, and turns follow/idle animations and particle trails on or off per pet.
- **A companion that cannot be lost.** Pet stands are untouchable and respawn after mine resets or entity purges.

## How it works

An admin runs `/pets give <player> <pet>`, which hands over the pet's unlock item — the real textured head. Right-clicking it in hand (with no menu open) consumes it and unlocks the pet permanently for that player, bypassing the pet's permission gate. If the pet is already unlocked, the click simply reopens the picker without consuming the item.

`/pets` opens the picker, one head per pet. Clicking a pet opens its submenu: the equip/unequip button, the customization button for mini armor, and toggles for the follow/idle animation and the particle trail. Those choices persist per player and pet. Only one pet follows a player at a time, and the head glides to the right shoulder — or performs the pet's configured animation, from orbiting and weaving to lurking behind or leading ahead.

While a pet is spawned, mining blocks grants it `xp-per-block` XP (default 1) in the same flag-gated path as pickaxe XP. Levels start at 1 (the base level) and follow the curve `(level-1)^exponent * xp-per-level`; leveling plays a sound and a title. Boosts scale with the level: `boost-per-level` (default 0.05) increases the part above 1, so a x1.2 XP pet at level 10 is stronger than the same pet at level 1. Boost types are `sell`, `xp`, `momentum` and `rewards` — the last one can target any economy from `economies/`.

Pet levels are saved, and the live stand is protected: pets respawn if a mine reset kills the stand, orphan stands are swept on startup and chunk load, and damage, burning, rotation and helmet swaps are blocked. The pet armor menu has its own permission (`jpprison.pet.armor`) so you can gate the cosmetic customization separately.

## Configure it

<div class="split" markdown>
<div class="split__text" markdown>
### Pet entries
Each entry under `pets:` is one companion. The head renders offline-safe from a base64 payload or an `http(s)` texture URL; `owner` is only a fallback name below 1.20.2.
</div>
<div class="split__code" markdown>
```yaml title="pets.yml"
pets:
  boomber:
    name: "&a&l✦ Boomber"
    slot: 10
    owner: "MHF_Creeper"
    follow-speed: 4.0
    follow-range: 0.65
    hover: 1.6
    follow-animation: helix
    particle: lava
    boosts:
      sell: 1.1
      rewards:
        tokens: 1.3
```
</div>
</div>

| Pet key | What it does |
| --- | --- |
| `boosts.sell` | Multiplier on autosell value while the pet is out. |
| `boosts.xp` | Multiplier on pickaxe XP from mining. |
| `boosts.momentum` | Multiplier on the momentum combo. |
| `boosts.rewards.<economy>` | Multiplier on that economy's block rewards. |
| `follow-animation` / `idle-animation` | Movement presets: `shoulder`, `orbit`, `bob`, `helix`, `weave`, `hop`, `shadow`, `guard` / `none`, `sway`, `bob`, `spin`, `nod`, `tilt`, `dance`, `look`, `jump`. |
| `particle` | Trail preset (`flame`, `magic`, `lava`, `note`, `crit` and more). |
| `permission` | Optional node required to equip; unlock items bypass it. |

The `leveling:` section at the bottom of the file sets the global curve and can be overridden per pet:

| Leveling key | What it does |
| --- | --- |
| `xp-per-level` / `xp-curve-exponent` | The XP curve for each level. |
| `xp-per-block` | Pet XP earned per block mined with the pet out. |
| `boost-per-level` | How much the pet's boosts grow per level above 1. |
| `max-level` | Level cap; `0` = unlimited. |

## Commands & permissions

| Command | Permission | What it does |
| --- | --- | --- |
| `/pets` (`/pet`, `/pet-pets`) | `jpprison.user` | Opens the pet picker; clicking a pet opens its submenu. |
| `/pets give <player> <pet>` | `jpprison.admin` | Gives the unlock item for that pet. |
| `/pets luckyblock give <player> [count]` | `jpprison.admin` | Gives pet lucky blocks that roll an unowned pet. |
| `/pets luckyblock check` | `jpprison.admin` | Diagnoses the lucky block in hand and the remaining pool. |

Equipping a pet also requires its `jpprison.pet.<id>` node when the pet defines one; unlocking through the item or the lucky block grants access without the node. The starter pet `boomber` ships permission-free. The give forms live in [Item deliveries](../reference/commands/items.md) and the nodes in [Permissions](../reference/permissions.md).

## Good to know

!!! tip "The picker explains itself"
    Every pet lore line is a live template: level, XP progress, active boost percentages and, for locked pets, the requirement — all rendered from the player's real data.

!!! note "Companions are safe from grief"
    Pet stands ignore damage, fire, rotation and helmet swaps, and a stand killed by a mine reset respawns at its owner. No player interaction can steal or break a pet.

!!! info "Pet lucky blocks never waste a roll"
    The pool only contains pets the player has not unlocked yet, weighted by `luckyblock-weight`. With every pet owned the item is not consumed.

!!! warning "One pet at a time"
    Equipping a new pet replaces the current one. The unequipped pet keeps its level and settings, so switching back costs nothing.

## Related

<div class="cards" markdown>
- [**Pickaxe & enchants**](pickaxe.md)

    The mining system pet multipliers plug into.

- [**Prestige, momentum & boosts**](power.md)

    How pet boosts stack with combo, prestige and timed boosts.

- [**Shards, runes & armors**](gear.md)

    The other passive multipliers that stack on top of a pet.
</div>
