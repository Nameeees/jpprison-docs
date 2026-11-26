---
description: The /jpprison command family — reloads, backups, announcements, XP and balance grants, timed boosts, diagnostics and data resets.
icon: settings
filter: true
---

# Admin commands

Every administrative command lives here, from the `/jpprison` family to the timed boosts, balance grants and full data resets. Each one requires `jpprison.admin` (default: op), and the tables show the exact syntax and what the command changes. Commands that hand out items or system time are on [Item deliveries](items.md).

Syntax conventions: `<arg>` is required, `[arg]` is optional, and `a|b` means choose one — the bar is not typed.

## The `/jpprison` command

| Command | Permission | What it does |
| --- | --- | --- |
| `/jpprison` (`/jp`) | `jpprison.admin` | Shows the admin command list. |
| `/jpprison panel` (`admin`, `config`) | `jpprison.admin` | Opens the visual in-game Admin Control Panel: modules, chat toggles/texts, enchants + global scaler, autosell blocks, pickaxe/prestige/boosts, and WorldGuard zones (in-game only). |
| `/jpprison setup` | `jpprison.admin` | Opens the 1-minute Quick Setup menu: 4 server presets (`Minimal`, `Classic`, `OP`, `High-Performance`), `en`/`es` language switch, and global `theme.*` color palette (in-game only). |
| `/jpprison export <target>` | `jpprison.admin` | Restores bundled YAML defaults without overwriting existing files. Targets: `enchants`, `menus`, `guide`, `colors`, `upgrades`, `messages_es`, `all`, or a file path (e.g. `enchants/explosive.yml`). |
| `/jpprison help` | `jpprison.admin` | Shows the admin command list. |
| `/jpprison reload` | `jpprison.admin` | Reloads config, messages, economies, enchants, menus, autosell, colors, systems and quests from disk. Feature flags apply instantly. |
| `/jpprison backup` | `jpprison.admin` | Creates `backups/backup-<timestamp>.zip`. Requires `features.backups`. |
| `/jpprison announce <message>` | `jpprison.admin` | Broadcasts the message to the whole server. Accepts `&` codes and hex colors. |
| `/jpprison balance` | `jpprison.admin` | Admin copy of `/prison balance`: economies, hourly estimate and cheapest upgrades. |
| `/jpprison prestige` | `jpprison.admin` | Admin copy of `/prison prestige` for yourself. |
| `/jpprison xp <player> <amount>` | `jpprison.admin` | Grants raw pickaxe XP to an online player. |
| `/jpprison boost <player>` | `jpprison.admin` | Read-only breakdown of every multiplier and its source for an online player. |
| `/jpprison economy` | `jpprison.admin` | Opens the in-game economy creator (in-game only). |
| `/jpprison reset <player> [confirm]` | `jpprison.admin` | Wipes all JPPrison data for one player. |
| `/jpprison reset all confirm` | `jpprison.admin` | Wipes all JPPrison data for every player on the server. |

## Timed boosts

| Command | Permission | What it does |
| --- | --- | --- |
| `/xpboost <player> <mult> <time>` | `jpprison.admin` | Grants a pickaxe XP boost. Put `global` in the player position to target every online player. Requires `features.boosts`. |
| `/<economy> boost <player> <mult> <time>` | `jpprison.admin` | Grants a boost of that economy only; `global` targets everyone online. Requires `features.boosts`. |
| `/<economy> <player> <mult> <time>` | `jpprison.admin` | Legacy spelling of the economy boost command (without the `boost` word). |

## Economy balances

| Command | Permission | What it does |
| --- | --- | --- |
| `/<economy> give <player> <amount>` | `jpprison.admin` | Adds balance. Works with offline players who have played before. |
| `/<economy> remove <player> <amount>` | `jpprison.admin` | Removes balance, never going below zero. Works with offline players who have played before. |

## Reference hub

| Command | Permission | What it does |
| --- | --- | --- |
| `/guide` (`/features`) | `jpprison.admin` | Opens the in-game developer reference hub: files, commands, the API and PlaceholderAPI. Requires `features.guide`. |

## In-game diagnostics

| Command | Permission | What it does |
| --- | --- | --- |
| `/jpprison bomb check` | `jpprison.admin` | Reports the WorldGuard hook, the `jpprison-enchants` flag value at your feet and whether a bomb would detonate. |
| `/jpprison autominer check` | `jpprison.admin` | Same report for the autominer: hook, flag, stored time, running state and verdict. |
| `/jpprison minion check` | `jpprison.admin` | Reports the gate plus one line per defined minion with its stored time and state. |
| `/jpprison crate open <crate>` | `jpprison.admin` | Plays that crate's opening show for you without consuming an item. |
| `/pets luckyblock check` | `jpprison.admin` | Reports the held item, running show, remaining pet pool and menu session for pet LuckyBlocks. |

## Player data

| Command | Permission | What it does |
| --- | --- | --- |
| `/jpprison armor reset <player> [armor]` | `jpprison.admin` | Resets armor data to level 1 with 0 XP and re-equips the highest unlocked set. `[armor]` limits the reset to one set. Works offline. |
| `/jpprison pet remove <player>` | `jpprison.admin` | Removes the player's active pet. The player must be online. |
| `/jpprison pet list` | `jpprison.admin` | Lists every defined pet id and name. |

## Command details

### What `/jpprison reload` re-reads

The whole data folder is re-read: `config.yml` and `messages.yml` (including pending migrations), `economies/`, `enchants/`, `menus/`, `autosell.yml`, `colors/`, `orbs.yml`, `remnants.yml`, `bombs.yml`, `drills.yml`, `autominer.yml`, `minions.yml`, `robots.yml`, `luckyblocks.yml`, `milestones.yml`, `quests.yml`, `loot-chests.yml`, `crates/`, `zones.yml`, `shards.yml`, `runes.yml`, `pets.yml` and `armors.yml`. The backup scheduler and update checker restart, and the Vault provider is re-resolved. No command on this page needs a server restart.

### Boost rules

Multipliers accept a bare number or the `x` spelling and are clamped to `1.01` through `100`, so `2`, `2x` and `1.5X` all work. Durations use the boost format (`30s`, `2m`, `2:30m`) and are capped by `pickaxe.xp-boosts.max-duration-minutes` for XP and `economy-boosts.max-duration-minutes` for economies (240 minutes each by default). The target player must be online; `global` applies the boost to everyone online at that moment. Each economy keeps its own independent boost. Activation sends a chat notice and a sound to the affected players; the admin gets a confirmation. See [Formats & limits](formats.md) for the full grammar.

### Granting pickaxe XP

`/jpprison xp` adds raw XP: no multipliers are applied and no level-up notice fires, the amount must be an integer above zero, the player must be online with an exact name, and the grant stops at `pickaxe.max-level` when that cap is set. The pickaxe lore refreshes immediately.

### About the full reset

`/jpprison reset <player>` only warns until you repeat it as `/jpprison reset <player> confirm`; `/jpprison reset all confirm` wipes every player. Use `all` (or `*`) in the player position for the server-wide wipe. A single player can be offline as long as the account has played before. The wipe deletes the stored rows for economies, pickaxe data (levels, activations, toggles, blocks, XP, prestige, lore color), pets and their unlocks, armors and the equipped set, shards, runes, autominer and its upgrades, minions and their upgrades, robots and their storage, milestones, quests and LuckyBlock progress. It also resets the autosell toggle and runtime toggles, clears boosts and momentum, and zeroes Vault money when a Vault provider is active. Inventory items and other plugins' data are never touched; online players are re-seeded as if joining for the first time.

!!! danger "The reset is not reversible"
    Take a backup first (`/jpprison backup` or the scheduled backups). The command only asks for `confirm`, it does not create one for you.

### Which player argument works

| Commands | Player argument |
| --- | --- |
| `/jpprison xp`, `/jpprison boost`, `/xpboost`, `/<economy> boost` | Online players only. |
| `/jpprison pet remove` | Online players only, exact name. |
| `/<economy> give`, `/<economy> remove`, `/jpprison armor reset`, `/jpprison robot give`, `remove` and `list`, `/jpprison reset` | Online exact name, an online prefix, or an offline player who has played before. |

## Feature flags

The raw grants (`/jpprison xp`, `/<economy> give` and `remove`), the core economy commands, `/jpprison reload`, `/jpprison announce`, `/jpprison reset` and `/jpprison economy` always stay available. These are the gated ones:

| Command | Feature flag |
| --- | --- |
| `/jpprison backup` | `features.backups` |
| `/xpboost`, `/<economy> boost` | `features.boosts` |
| `/jpprison prestige` | `features.prestige` |
| `/jpprison bomb check` | `features.bombs` |
| `/jpprison autominer check` | `features.autominer` |
| `/jpprison minion check` | `features.minions` |
| `/jpprison crate open` | `features.crates` |
| `/pets luckyblock check` | `features.pets` |
| `/jpprison armor reset` | `features.armors` |
| `/jpprison pet remove`, `/jpprison pet list` | `features.pets` |
| `/guide` | `features.guide` |

Item and system delivery commands are gated by their own flags; see [Item deliveries](items.md).

<div class="cards" markdown>
- [**Player commands**](player.md)

    The menu commands and the player-facing counterparts of these grants.

- [**Item deliveries**](items.md)

    Orbs, remnants, shards, runes, bombs, drills, minions, robots, pets and crates.

- [**Permissions**](../permissions.md)

    Declared nodes, data permissions and how to grant them.
</div>
