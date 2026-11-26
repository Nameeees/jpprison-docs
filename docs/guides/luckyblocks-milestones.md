---
description: Sealed LuckyBlocks that unseal as you mine, and one-time milestone rewards at mined-block thresholds.
icon: sparkles
---

# LuckyBlocks & milestones

Two mining surprises run in the background: sealed LuckyBlocks that unseal as you mine and open into prizes, and milestone rewards that pay once at mined-block thresholds.

<div class="glance" markdown>
- **Config files** — `luckyblocks.yml` + `luckyblocks/` and `milestones.yml`
- **Commands** — `/luckyblocks` for the collection; grants use `/jpprison luckyblock give`
- **Permissions** — `jpprison.user` for players, `jpprison.admin` for grants
- **Feature flags** — `features.luckyblocks` and `features.milestones`
- **Related guide** — [Regions, zones & protection](worldguard.md)
</div>

## What players get

- **LuckyBlock drops** — rare heads that appear while mining, sealed in gray with a lore asking for a number of mined blocks.
- **Progress you can trade** — the seal lives on the item: every block you break fills its counter, and storing or trading it keeps the progress.
- **A collection screen** — drops are stored in `/luckyblocks` by default, showing every type, its counts and the five closest to unsealing.
- **Weighted prizes** — opening one runs its commands: weighted bundles enter a raffle where one wins, while independent bonus rolls can win too.
- **Milestone rewards** — one-time rewards when the counter hits a threshold, from a first-steps tier to a server-legend tier.

## How it works

### The drop and the seal

Every mined block rolls each type in file order; each has its own `chance` (percent per block) and the first winner drops. `chance: 0` never drops naturally and is admin-grant only. Drops are gated by the `jpprison-enchants` flag: with `require-flag: true` they only appear where it is ALLOW, and DENY always blocks them.

Every block you break with a sealed item in your inventory adds one to its progress; at `unlock-blocks` the texture swaps to the real LuckyBlock with a title, a sound and a chat line. `unlock-title: false` mutes only the title. Right-clicking an unsealed copy consumes one and resolves its rewards.

### Running the reveal

Rewards are console commands, so anything on the server can be a prize. Three shapes are supported:

- **`command:`** — always runs, with no display line.
- **`weight:`** — enters the weighted raffle. Exactly one weighted bundle is picked per opening, by relative odds, so the prize changes from reveal to reveal.
- **`chance:`** — rolls independently (0 to 100). Several can win together, on top of the raffle winner.

Each winner can carry a `display:` line, and the reveal chat prints a summary with one line per winning display. A `broadcast:` line is optional and server-wide.

### The collection menu

`/luckyblocks` lists every configured type in file order, with owned copies split into sealed and ready, plus unsealing progress and the five types closest to a seal break. Left-click a type to open one ready copy; right-click or shift-click to open every available copy (collection first, then physical items). Physical LuckyBlocks in your inventory count in the collection too, so old items keep working and keep unsealing.

### Milestones

`milestones.yml` holds a ladder of thresholds, sorted ascending at load. When the counter crosses one, the reward is delivered: console commands, a sound, a private chat line and an optional broadcast. Manual mining, enchant sweeps, the clone and the minions all feed the same ladder, and crossing several thresholds at once pays them in order.

Claims are written immediately, so a reward can never be paid twice, even across a crash. With `retroactive: false` (the default) thresholds already passed when a player is first seen are marked claimed silently; `true` pays the backlog on the next mined block.

## Configure it

The global switches live in `luckyblocks.yml`:

<div class="split" markdown>
<div class="split__text" markdown>
### One file per type
Drop chance, seal requirement, both head skins, names, lore, sounds and rewards all live in `luckyblocks/<id>.yml`. Add a file and run `/jpprison reload`. Every LuckyBlock type also has a `config-version` that migrations keep current.
</div>
<div class="split__code" markdown>
```yaml title="luckyblocks.yml"
enabled: true
require-flag: true
store-drops: true
```
</div>
</div>

A type file is self-contained:

```yaml title="luckyblocks/common.yml"
id: common
rarity: "Common"
rarity-color: "&7"
chance: 0.5
unlock-blocks: 750
name-locked: "&7&lSealed LuckyBlock"
name: "&7&lCommon LuckyBlock"
lore-locked:
  - "&7Mine &f{required} &7blocks with it in"
  - "&7your inventory to unseal it."
  - " &8- &7Mined: &f{progress}&8/&f{required}"
rewards:
  - weight: 50
    display: "&f25,000 Tokens"
    command: "tokens give {player} 25000"
  - chance: 10
    display: "&eBonus roll! +1,500 extra Tokens"
    command: "tokens give {player} 1500"
```

Keep `name-locked` and `name` different and unique across every type: on 1.8 the display-name pair is the item identity. `lore-locked` needs a line carrying `{progress}` when `unlock-blocks` is above zero.

Milestone entries are just as simple:

```yaml title="milestones.yml"
enabled: true
retroactive: false
sound: ENTITY_PLAYER_LEVELUP
milestones:
  first-steps:
    blocks: 1000
    name: "&7First Steps"
    commands:
      - "tokens give {player} 15000"
      - "jpprison xp {player} 2500"
  stone-breaker:
    blocks: 10000
    name: "&fStone Breaker"
    commands:
      - "tokens give {player} 100000"
      - "gems give {player} 5"
    broadcast: "&f{player} &7reached the &f{name} &7milestone!"
```

## Commands & permissions

| Command | Permission | What it does |
|---|---|---|
| `/luckyblocks` | `jpprison.user` | Opens the LuckyBlock collection menu. Aliases: `/lb`, `/luckyblock`, `/luckyblockmenu`. |
| `/jpprison luckyblock give <player> <block> [count] [ready]` | `jpprison.admin` | Gives sealed copies; add `ready` to deliver them unsealed. |

Milestones have no command: edit `milestones.yml` and run `/jpprison reload`.

## Good to know

!!! warning "Both systems need the flag"
    Drops and seal progress, like loot chests, only work where `jpprison-enchants` is ALLOW when `require-flag: true`. Milestone counters are gated the same way, so mining outside your regions never progresses either system.

!!! tip "Stored drops keep the old behavior optional"
    `store-drops: true` is the default. Set it to `false` to go back to physical item drops; copies already in inventories and in the collection keep working either way.

!!! note "Disabling is not deleting"
    With `features.luckyblocks` off there are no new drops or seal progress and right-clicks refuse without consuming the item. With `features.milestones` off nothing pays, but existing claims stay claimed. Re-enable the flag and the data is still there.

## Related

<div class="cards" markdown>
- [**Quests, stats & earnings**](progression.md)

    Daily and weekly goals, the profile card and the dashboard that tracks what mining pays.

- [**Regions, zones & protection**](worldguard.md)

    The `jpprison-enchants` flag that gates drops and milestones, plus per-region zone rules.

- [**Configuration files**](../reference/files.md)

    What `luckyblocks.yml`, `milestones.yml` and every other data file controls.
</div>