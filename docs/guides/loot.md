---
description: Mining reward chests with holograms and bonus minigames, plus crate items that open with a roulette show and pay weighted, configurable prizes.
icon: chest
---

# Loot chests & crates

Loot chests appear in the mine while players dig, offering loot with an optional skill minigame. Crates are items handed out by admins that open with a 3D roulette show and pay a weighted prize. Both are configured entirely in YAML.

<div class="glance" markdown>
- **Config files** — `loot-chests.yml`, `crates/*.yml`
- **Libraries** — `minigames.yml`, `animations.yml`, `sounds.yml`
- **Commands** — `/jpprison crate give`, `/jpprison crate open`
- **Permission** — `jpprison.admin` (giving); crates can set their own node
- **Feature flags** — `features.loot-chests`, `features.crates`
</div>

## What players get

- **Treasure in the tunnels.** Every mined block inside the flag can spawn a reward chest with a floating hologram and a claim prompt.
- **Loot with a chance.** Each chest runs command bundles with their own odds, so a common chest mostly pays and occasionally pays extra.
- **Bonus minigames.** A needle reflex game, a memory sequence, a smash challenge, a risk ladder and a lucky pick can add a bonus prize on top of the base loot.
- **Claim streaks.** Claiming chests quickly raises a per-player streak, and hitting a milestone pays bonus loot.
- **Crate shows.** Right-clicking a crate item plays a six-act roulette animation: the crate charges, rises, the loot orbits, the ring brakes and one weighted winner is revealed.
- **Prizes that fit the server.** Crate entries run console commands, so anything from tokens to a rank can be a prize.

## How it works

Loot chests are rolled once per mined block inside the `jpprison-enchants` flag. Each chest type in the file is checked in order and the first one whose `chance` roll wins spawns the chest where the block broke. The chest appears one tick later, with a hologram built from the configured template, and disappears when the claim happens, when `expiration` runs out or when the server stops. Only `max-active-per-player` unclaimed chests can exist per player, and the claim mode decides whether only the miner or anyone may open it.

Claiming gives the loot once. The loot itself is a list of console command bundles, each with its own `chance`; with the claim summary on, the chest's own `claim-message` replaces the individual reward lines and lists the haul in one block. Minigames are optional and per chest: one enabled game opens at random per click, and with games disabled the chest is a plain claim.

Minigames never take the base loot away — the worst outcome is base loot plus an optional consolation. Closing the game forfeits the bonus: the base loot is still claimed and the chest consumed, with no retry and no reroll. The streak combo is tracked per player across chests, so claiming quickly within the window builds it up and a milestone streak pays its bonus commands.

Crates are items: one is consumed on a successful right-click, then the show plays in front of the player. The roll happens before the animation and is weighted by each entry's `weight` (alias `chance`, relative odds), so an entry with weight 40 wins twice as often as one with weight 20. The ring reveals the drawn winner, runs its console commands with `{player}`, shows its private win line and optionally broadcasts. An interrupted show still pays the drawn prize.

## Configure it

<div class="split" markdown>
<div class="split__text" markdown>
### Loot chests
The settings block controls spawns, claims, sounds and the hologram template. Each entry under `chests:` owns its chance, lifetime, minigames and loot.
</div>
<div class="split__code" markdown>
```yaml title="loot-chests.yml"
settings:
  max-active-per-player: 3
  claim-mode: owner-only
  require-flag: true
  claim-summary: true

chests:
  iron-chest:
    material: CHEST
    name: '&bIron Reward Chest'
    chance: 1.5
    expiration: 300
    minigames-enabled: true
    minigames:
      - needle-stop
      - smash-5
    loot:
      commands:
        - chance: 100.0
          display: '&f2 Diamonds &8+ &f50 Tokens'
          commands:
            - 'give {player} diamond 2'
            - 'tokens give {player} 50'
        - chance: 30.0
          display: '&f3 Emeralds'
          commands:
            - 'give {player} emerald 3'
```
</div>
</div>

| Chest key | What it does |
| --- | --- |
| `chance` | Spawn chance per mined block (0-100). |
| `expiration` | Seconds before an unclaimed chest disappears (`0` = never). |
| `minigames-enabled` / `minigames` | Turns the bonus games on and lists presets from `minigames.yml`. |
| `loot.commands` | Console command bundles, each with its own `chance` and optional `display` line. |

<div class="split" markdown>
<div class="split__text" markdown>
### Crates
One file per crate. The item block styles the crate item, the animation block tunes the show, and each loot entry carries a relative weight and the commands it runs.
</div>
<div class="split__code" markdown>
```yaml title="crates/vote.yml"
id: vote
name: "&b&l✦ VOTE CRATE ✦"
permission: ""
payout-count: 1
allow-duplicate-loot: false

item:
  material: CHEST
  name: "&b&l✦ VOTE CRATE ✦"
  lore:
    - "&7Right-click to open!"

animation:
  height: 3.0
  radius: 2.6
  duration-ticks: 80

loot:
  - name: "&f500 Tokens"
    weight: 40
    material: GOLD_INGOT
    commands:
      - "tokens give {player} 500"
  - name: "&d1,000 Tokens"
    weight: 10
    material: GOLD_BLOCK
    glow: true
    commands:
      - "tokens give {player} 1000"
```
</div>
</div>

| Crate key | What it does |
| --- | --- |
| `permission` | Node required to open; empty = anyone. Admin giving is never gated. |
| `payout-count` | Entries paid per open (1-10); the ring reveals the first, the rest arrive as bonus prizes. |
| `allow-duplicate-loot` | When off, a drawn entry leaves the pool so prizes stay distinct. |
| `loot[].weight` | Relative odds; weights do not need to sum to 100. |
| `loot[].commands` | Console commands run at payout, with `{player}`. |

## Commands & permissions

| Command | Permission | What it does |
| --- | --- | --- |
| `/jpprison crate give <player> <crate> [count]` | `jpprison.admin` | Gives crate items. |
| `/jpprison crate open <crate>` | `jpprison.admin` | Plays the opening show for testing without consuming an item. |

Loot chests have no command: they spawn from mining and are claimed by right-click. A crate can carry its own `permission:` so a vote crate and a legendary crate can be gated differently. Crate give syntax is documented in [Item deliveries](../reference/commands/items.md).

## Good to know

!!! warning "Chests are flag-gated"
    Chests spawn only where `jpprison-enchants` is allowed, and never on a deny region. Live chests are protected: chest blocks cannot be mined or blown up, and destructive enchants spare them.

!!! tip "Test a crate for free"
    `/jpprison crate open <crate>` plays the exact show in front of you without touching an item, which is the fast way to tune height, radius, timing and sounds.

!!! note "Interrupted shows still pay"
    If a player quits or the server stops mid-show, the already-drawn prize is still paid offline. A crate with no free ground ahead is not consumed and reports `crates.no-space`.

!!! info "Rewards are commands"
    Both systems pay through console commands, so any other plugin can participate — vanilla `give`, economy `give`, crate keys, permission grants or a custom command of your own.

## Related

<div class="cards" markdown>
- [**LuckyBlocks & milestones**](luckyblocks-milestones.md)

    The other mining-drop reward system, with sealed blocks and thresholds.

- [**Autosell**](autosell.md)

    The block economy whose rewards these chests and crates supplement.

- [**Regions, zones & protection**](worldguard.md)

    The flag that controls where loot chests may spawn.
</div>
