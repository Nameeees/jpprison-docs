---
description: How the JPPrison pickaxe works — XP levels, 35 bundled enchants, upgrade menus, activation chances, per-enchant prestige and break-type effects.
icon: pickaxe
---

# Pickaxe & enchants

The pickaxe is the heart of a JPPrison server. It levels up as players mine, unlocks 35 bundled enchantments that change how blocks break, and turns every break into the server's economy loop.

<div class="glance" markdown>
- **Config files** — `enchants/*.yml` and `menus/pickaxe.yml`
- **Open the menu** — right-click while holding the pickaxe
- **Feature flag** — `features.enchants`
- **Upgrade economy** — `upgrade-economy` per enchant (default `tokens`)
- **Related system** — global prestige, in [Prestige, momentum & boosts](power.md)
</div>

## What players get

- **A pickaxe that levels** — mine blocks to earn XP, and every level unlocks new enchants. Name, lore, progress bar and level-up title are all configurable.
- **A visual upgrade menu** — right-click the pickaxe to open the enchant grid, filterable by currency, type and break effect. Click an enchant for its manage screen: buy `+1`, `+10`, `+50` or `MAX`, disenchant with no refund, or prestige.
- **35 enchants out of the box** — stat boosts, reward multipliers, proc bonuses and 17 break-type effects with animations.
- **Per-enchant prestige** — at the effective max level an enchant can be prestiged to extend its cap and stack bonuses.
- **Safe handling** — pickaxes never land in death drops by default, and dropping one needs two quick <kbd>Q</kbd> presses. A permission can skip the confirmation.

The same menu also opens the shard and rune sockets, the notification settings and the global prestige screen.

## How it works

### XP and levels

Mining a block inside a flagged region grants pickaxe XP equal to that block's `xp` value in `autosell.yml` (default 1). The clone miner and minions also grant XP for the blocks they break.

Total XP for level n is `n^exponent * xp-per-level`. With the defaults (`xp-per-level: 100`, `xp-curve-exponent: 2.0`) level 10 needs 10,000 XP; `max-level: 0` keeps levels infinite. Level-ups show the configured chat message, title and sound, and the held pickaxe lore refreshes with level, XP, progress, balances and the enchant list.

Each enchant can set `required-pickaxe-level`. Below it the enchant is locked: it shows gray in the menu, cannot be upgraded, and remnant items refuse to apply. Levels already owned are kept, so a lock only gates progress.

### Upgrades and costs

Every enchant has `cost-per-level`, `max-level` and `upgrade-economy`. Going from level L to L+1 costs `cost-per-level * (L + 1)`, so later levels cost progressively more.

The default upgrade currency is `tokens`; the bundled break-type enchants ship with `gems`. Any economy id works, and other systems (a cheap rune, for example) can discount the price. Quick buys stop at the effective max level, which per-enchant prestige can raise.

### Activation chances

Enchants that roll use `activation-chance`. By default the chance scales with level: a chance of `2.0` is 2% at level 1 and 20% at level 10, capped at 100%. The menu shows the real chance at the player's current level.

Set `scale-chance: false` for a flat chance where levels only raise the multiplier; the bundled `token-finder` and `gem-finder` do this. Multiplier enchants roll when a payout is paid and add their multiplier only when the roll succeeds.

### Multipliers

A custom enchant with `multiplier-per-level` and `multiplier-target` adds `level * multiplier` to that economy's payout roll. An empty target matches every economy.

The **Lucky** enchant amplifies the activation chance of the other multiplier enchants for that break. The combined result appears in the pickaxe menu head and in `/boosts`.

### Break-type effects

17 enchants change the break itself: explosions, craters, layers, a meteor, a light beam and elemental sweeps, each with its own animation. The enchant rolls its chance on the broken block and then breaks a shape around it.

Every block a sweep breaks goes through the normal payout pipeline: `autosell.yml` rewards, pickaxe XP, autosell or drops, boosts and multipliers. They are real breaks, so they count for blocks mined and for milestones.

`radius` and `radius-y` size the shape where the effect supports it, and per-enchant prestige can add radius. The activation FX are configurable per enchant with `activation-sound`, `activation-effect` and `lightning`.

### Per-enchant prestige

At the current effective max level, an enchant can be prestiged: pay the next tier's `cost` in its `cost-economy`, keep the level and raise the cap. The tier can add:

| Bonus | Effect |
|---|---|
| `max-level-bonus` | Raises the effective max level. |
| `activation-chance-bonus` | Raises the proc chance. |
| `multiplier-bonus` | Raises the reward multiplier. |
| `radius-bonus` | Bigger shape on explosive, nuke, thunder and meteor. |
| `rewards-bonus` | Passive bonus to every economy payout. |
| `xp-bonus` | Passive bonus to pickaxe XP. |
| `cost-reduction` | Cheaper upgrades, capped at 50%. |
| `momentum-bonus` | Stronger momentum multiplier. |

Global pickaxe prestige is a separate track: it resets pickaxe XP in exchange for permanent economy and XP multipliers. See [Prestige, momentum & boosts](power.md).

## Bundled enchants

### Stat boosts

| Enchant | ID | What it does |
|---|---|---|
| Efficiency | `efficiency` | Mine faster. |
| Fortune | `fortune` | Doubles block drops. |
| Haste | `haste` | Grants Haste while holding the pickaxe. |
| Speed | `speed` | Grants Speed while holding the pickaxe. |
| Jump | `jump` | Grants Jump Boost while holding the pickaxe. |
| Night Vision | `night-vision` | Grants Night Vision while holding the pickaxe. |

### Multipliers and luck

| Enchant | ID | What it does |
|---|---|---|
| Token Finder | `token-finder` | Multiplies obtained tokens. |
| Gem Finder | `gem-finder` | Multiplies obtained gems. |
| XP Finder | `xp-finder` | Multiplies pickaxe XP gained. |
| Key Finder | `key-finder` | Multiplies obtained rewards. |
| Greed | `greed` | Multiplies obtained money. |
| Token Merchant | `token-merchant` | A large tokens multiplier. |
| Lucky | `lucky` | Increases the activation chance of the other enchants. |
| Momentum | `momentum` | Builds a combo multiplier while mining nonstop. |

### Procs and utility

| Enchant | ID | What it does |
|---|---|---|
| Blessed | `blessed` | A bag of tokens and money for the miner. |
| Chanty | `greed-money` | Gives tokens and money to every player online. |
| Key-All | `key-all` | Runs the configured key reward for every player online. |
| OverFlow | `overflow` | Activates three other enchants at once. |

### Break-type effects

| Enchant | ID | What it does |
|---|---|---|
| Explosive | `explosive` | Breaks a 3x3x3 area. |
| JackHammer | `jackhammer` | Breaks an entire row. |
| Layer | `layer` | Breaks a complete layer. |
| Nuke | `nuke` | A massive block explosion. |
| Thunder | `thunder` | A lightning strike carves a small circular crater. |
| Meteor | `meteor` | A falling meteor carves a crater. |
| Cross | `cross` | Splits the mine with a giant plus sign, top to bottom. |
| Solar | `solar` | A golden beam sweeps the mine. |
| Frost Nova | `frost-nova` | A freezing nova blooms outward in rings. |
| Geyser | `geyser` | A geyser bursts through rock, up or down. |
| Comet | `comet` | A blazing comet races where you look and crashes. |
| Volcano | `volcano` | The ground erupts ring by ring. |
| Blackhole | `blackhole` | The void gathers, then everything collapses at once. |
| Aurora Beam | `aurora` | A pillar of light charges and slams down. |
| Sandstorm | `sandstorm` | A grinding storm expands in waves. |
| Apocalypse | `apocalypse` | The sky falls: a full-spectacle sweep. |
| Soul Spiral | `soul-spiral` | Souls gather and burst upward in a helix. |

## Configure it

Every enchant is one file. Create `enchants/<id>.yml`, set its look, cost, currency and effect, then run `/jpprison reload`. New enchant ids appear in the menu automatically.

<div class="split" markdown>
<div class="split__text" markdown>
### A file per enchant

The id is the file name and the key used by commands and placeholders. `upgrade-economy` can be any economy id; `break-type` is what turns the enchant into a world effect.
</div>
<div class="split__code" markdown>
```yaml title="enchants/explosive.yml"
id: explosive
name: "Explosive"
icon: TNT
enabled: true
required-pickaxe-level: 10
max-level: 30
cost-per-level: 5000
enchant-type: custom
activation-chance: 2.0
break-type: explosive
upgrade-economy: gems
radius: 1
radius-y: 1
description: "&7Breaks blocks in a 3x3x3 area"
```
</div>
</div>

| Field | What it does |
|---|---|
| `id` | Unique enchant id, also the file name. Used by `/remnant` and placeholders. |
| `name` | Display name in the menu. |
| `icon` | Menu icon material. With `PLAYER_HEAD` you can add `texture` or `owner` for a skinned head. |
| `enabled` | Per-enchant switch; disabled enchants do not load into the menu. |
| `max-level` | Highest level buyable before prestige bonuses. |
| `cost-per-level` | Base price of one level; the next level costs this times the next level number. |
| `upgrade-economy` | Economy charged for upgrades (default `tokens`). |
| `required-pickaxe-level` | Locks the enchant until the player's pickaxe reaches this level. |
| `enchant-type` | `custom` for plugin enchants, or a vanilla type such as `efficiency` or `fortune`. |
| `activation-chance` | Base proc chance; scales with level unless `scale-chance: false`. |
| `break-type` | Turns the enchant into a world effect (`explosive`, `meteor`, `nuke`, ...). |
| `radius`, `radius-y` | Shape size for break-type effects that support it. |
| `prestige` | Per-enchant prestige tiers, each with a cost and bonus keys. |
| `activation-sound`, `activation-effect`, `lightning` | Optional activation FX overrides. |
| `description` | The line shown in the enchant's manage screen. |

## Commands & permissions

| Command | Permission | What it does |
|---|---|---|
| `/prison` | `jpprison.user` | Player help, balance and prestige shortcuts. |
| `/prison prestige` | `jpprison.user` | Prestiges the pickaxe once it reaches the required level. |
| `/jpprison xp <player> <amount>` | `jpprison.admin` | Grants raw pickaxe XP. |
| `/orb <player> <xp> [count]` | `jpprison.admin` | Gives XP orbs, applied by clicking them onto a pickaxe. |
| `/remnant <player> <enchant> <levels> [count]` | `jpprison.admin` | Gives enchant-level items. |
| `/jpprison reload` | `jpprison.admin` | Applies YAML edits, including new enchant files. |

The `jpprison.pickaxe.noconfirm` permission skips the double-<kbd>Q</kbd> drop confirmation. It is off by default, even for ops.

## Good to know

!!! tip "Default upgrade currencies"
    Most enchants cost `tokens`; the bundled break-type enchants are priced in `gems`. Change `upgrade-economy` per file to use any economy your server has.

!!! info "Locked enchants keep their levels"
    `required-pickaxe-level` only blocks upgrading and applying remnants. If a player already owns levels, they stay and still work.

!!! warning "The region flag and zones apply to enchants"
    Procs only fire inside an `allow` region of the `jpprison-enchants` flag. A zone in `zones.yml` can also disable specific enchant ids in a mine; see [Regions, zones & protection](worldguard.md).

!!! tip "Adding an enchant needs no code"
    Drop a file into `enchants/`, run `/jpprison reload`, and the enchant appears in the menu. Its id becomes available to `/remnant` and to placeholders at the same time.

## Related

<div class="cards" markdown>
- [**Economies**](economies.md)

    The currencies that pay for upgrades and receive mining rewards.

- [**Prestige, momentum & boosts**](power.md)

    Global prestige, per-enchant bonuses, combo momentum and timed multipliers.

- [**Shards, runes & armors**](gear.md)

    Socketable boosts and armor sets that amplify everything the pickaxe does.
</div>
