---
description: Admin give shortcuts for JPPrison items — orbs, remnants, shards, runes, bombs, drills, minions, LuckyBlocks, crates, pets and robots.
icon: package
filter: true
---

# Item deliveries

These commands hand a player a physical JPPrison item or a system grant: XP orbs, enchant remnants, shards, runes, bombs, drills, minion time items, LuckyBlocks, crates, pet unlocks and robots. Every command here needs `jpprison.admin` (default: op), and the tables mark which ones also accept an offline player.

Syntax conventions: `<arg>` is required, `[arg]` is optional, and `a|b` means choose one — the bar is not typed. Counts default to 1 unless the row says otherwise.

## Boost item shortcuts

| Command | Permission | What it does |
| --- | --- | --- |
| `/orb <player> <xp> [count]` | `jpprison.admin` | Gives XP orbs worth `xp` each. |
| `/remnant <player> <enchant> <levels> [count]` | `jpprison.admin` | Gives remnants that add `levels` of that enchant when applied. |
| `/shard <player> <shard> [count]` | `jpprison.admin` | Gives pickaxe shards. |
| `/rune <player> <rune> [count]` | `jpprison.admin` | Gives pickaxe runes. |

The short commands have plural aliases (`/orbs`, `/remnants`, `/shards`, `/runes`), and a leading `give` is accepted: `/shard give Steve power-shard 5` parses like `/shard Steve power-shard 5`. The long forms (`/jpprison orb give`, `/jpprison remnant give`, `/jpprison shard give` and `/jpprison rune give`) keep working with the same arguments.

```text
/orb Steve 1000
/shard Steve power-shard 3
/remnant give Steve fortune 5 2
/jpprison rune give Steve cheap-rune 4
```

## Consumables and unlocks

| Command | Permission | What it does |
| --- | --- | --- |
| `/jpprison bomb give <player> [bomb] [count]` | `jpprison.admin` | Gives throwable bombs; the default bomb is used when omitted. The legacy `/jpprison bomb give <player> <count>` spelling still works. |
| `/jpprison drill give <player> [drill] [count]` | `jpprison.admin` | Gives placeable drills; the default drill is used when omitted. The legacy `/jpprison drill give <player> <count>` spelling still works. |
| `/jpprison minion give <player> <minion> <time> [count]` | `jpprison.admin` | Gives minion time items. `count` is clamped to 1 through 64. |
| `/jpprison luckyblock give <player> <block> [count] [ready]` | `jpprison.admin` | Gives mining LuckyBlocks seeded by default; add `ready` as the last argument for the unlocked form. `count` is clamped to 1 through 64. |
| `/jpprison crate give <player> <crate> [count]` | `jpprison.admin` | Gives crate items opened with a right-click. |
| `/pets give <player> <pet>` | `jpprison.admin` | Gives the unlock item for that pet. It does not summon the pet. |
| `/pets luckyblock give <player> [count]` | `jpprison.admin` | Gives pet LuckyBlocks. `count` is clamped to 1 through 64. |

Aliases: `/jpprison bombs`, `/jpprison drills`, `/jpprison minions`, `/jpprison luckyblocks` and `/jpprison crates`. Every delivery here asks for an online player with the exact name.

## System grants

| Command | Permission | What it does |
| --- | --- | --- |
| `/jpprison autominer give <player> <time>` | `jpprison.admin` | Credits clone miner time, online player only. The amount is clamped by `max-stored-seconds`. |
| `/jpprison robot give <player> <robot>` | `jpprison.admin` | Grants a permanent robot. Accepts offline players who have played before; warns when the player already owns it. |
| `/jpprison robot remove <player> <robot>` | `jpprison.admin` | Removes that robot and its storage. Accepts offline players who have played before. |
| `/jpprison robot list <player>` | `jpprison.admin` | Lists the owned robots with their stored amounts. Accepts offline players who have played before. |

Aliases: `/jpprison autominers` and `/jpprison robots`. The time syntax for `autominer give` is documented in [Formats & limits](formats.md).

## How delivered items are used

| Item | Gesture | Notes |
| --- | --- | --- |
| XP orb | Click the orb onto the pickaxe, or the pickaxe onto the orb, in any inventory. | Consumes the whole stack, applies `xp` times `count` with the pickaxe prestige multiplier and refreshes the lore. Rejected when the pickaxe is at its max level. |
| Remnant | The same click with the pickaxe. | Grants levels of the remnant's enchant, capped by prestige. The enchant's pickaxe level requirement must be met first, otherwise the remnant is not consumed. |
| Shard and rune | Insert them in the shards or runes menu, opened from the pickaxe menu. | A normal click inserts or upgrades; right-click or shift-click extracts. |
| Bomb | Right-click in hand. | Thrown toward your aim point and explodes on arrival, on a wall or by timeout. It only breaks inside the `jpprison-enchants` flag and is refunded when it breaks nothing. |
| Drill | Right-click the top face of a block. | Plants the hopper and bores a vertical shaft that pays per block. Breaking the hopper stops it with a partial payout and no refund. |
| Minion time item | Right-click in hand. | Feeds that specific minion. The FEED button in the minion submenu consumes matching items directly from the inventory. |
| Mining LuckyBlock | Right-click an unlocked one. | Sealed blocks drop while mining and gain progress as you break blocks with them in the inventory; opening one runs its configured rewards. |
| Crate | Right-click in hand with no menu open. | Consumes 1 and starts the opening show in front of you. With no free ground ahead the item is not consumed. |
| Pet unlock item | Right-click in hand with no menu open. | Consumes 1 and unlocks the pet forever. An already-unlocked pet reopens the picker without consuming the item. |
| Pet LuckyBlock | Right-click in hand with no menu open. | Plays a short show and unlocks a random unowned pet. An empty pool or a running show spends nothing. |
| Robot | Open `/robots` and collect. | Accrues online and offline up to its cap and levels up as you collect. |

### Protected interactions

- The pickaxe is indestructible, never drops on death, and leaving the inventory asks for two quick Q presses unless the player has `jpprison.pickaxe.noconfirm`.
- Worn armor pieces cannot be taken off outside the `/armor` menu.
- Autominer clones, minions, pets and bomb entities cannot be damaged, rotated or robbed.

## Bundled ids

New entries are added as files under the matching folder, so the lists below are only what ships with the plugin.

- **Enchantments** (`enchants/*.yml`) — `efficiency`, `fortune`, `speed`, `haste`, `night-vision`, `jump`, `token-finder`, `gem-finder`, `xp-finder`, `lucky`, `greed`, `greed-money`, `overflow`, `blessed`, `key-finder`, `key-all`, `token-merchant`, `explosive`, `jackhammer`, `layer`, `nuke`, `thunder`, `meteor`, `cross`, `solar`, `frost-nova`, `geyser`, `soul-spiral`, `comet`, `volcano`, `blackhole`, `aurora`, `sandstorm`, `apocalypse` and `momentum`.
- **Shards** (`shards.yml`) — `power-shard`, `xp-shard`, `rich-shard`, `momentum-shard`, `lucky-shard`, `miner-shard`, `harvester-shard`, `key-shard` and `savings-shard`.
- **Runes** (`runes.yml`) — `power-rune`, `lucky-rune`, `fortune-rune`, `holy-rune`, `wisdom-rune`, `wealth-rune`, `fervor-rune`, `greed-rune` and `cheap-rune`.
- **Bombs** (`bombs.yml`) — `tnt`, `nuke` and `mini`.
- **Drills** (`drills.yml`) — `drill` and `excavator`.
- **Minions** (`minions/*.yml`) — `zombie`, `pigman` and `villager`.
- **Robots** (`robots/*.yml`) — `gem-bot`, `hybrid-bot`, `money-bot` and `token-bot`.
- **Mining LuckyBlocks** (`luckyblocks/*.yml`) — `common`, `rare` and `legendary`.
- **Crates** (`crates/*.yml`) — `vote`, `common` and `legendary`.
- **Pets** (`pets.yml`) — `boomber`, `rotty`, `bonez`, `voidwalker`, `ember`, `webby`, `specter`, `hexa`, `grumble`, `venom`, `oinker`, `purrito` and `boing`.
- **Boost armors** (`armors.yml`, used by `/jpprison armor reset`) — `wraps`, `crimson`, `amber`, `moss`, `azure`, `violet`, `chain`, `iron`, `gilded` and `diamond`.

<div class="cards" markdown>
- [**Admin commands**](admin.md)

    Reload, backup, grants and the diagnostics for these items.

- [**Bombs & drills**](../../guides/bombs-drills.md)

    How blasts and shafts pay out and where they are allowed to break.

- [**Loot chests & crates**](../../guides/loot.md)

    The opening shows behind crate items and their weighted prizes.
</div>
