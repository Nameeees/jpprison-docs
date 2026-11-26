---
description: Every file and folder JPPrison creates in plugins/JPPrison, what it controls and how it is reloaded.
filter: true
icon: database
---

# Configuration files

Everything JPPrison ships is a plain YAML file in `plugins/JPPrison/`. This page maps each file and folder to the system it controls, so you can find the right file for a setting before opening it.

The tables are grouped by system. All YAML files are reloaded with `/jpprison reload` unless a row says otherwise; most carry a `config-version` (or `version`) key that migrations keep current, so you never delete a file to receive new options.

## Core files

| File | What it holds |
|---|---|
| `config.yml` | Core settings (7 numbered sections with a Table of Contents): language (`en`/`es`), global `theme.*` palette, `mining.messages.*` switches, pickaxe curve and lore, prestige, boosts, Vault bridge, feature flags, backups, update checker, bStats, debug logging. |
| `messages.yml` | Every chat message (English default). Chat only: menu titles, buttons and lore live in `menus/`. Setting any value to `""` mutes that line cleanly. |
| `messages_es.yml` | Optional Spanish language pack (loaded automatically from the jar when `language: es` is set in `config.yml`; export with `/jpprison export messages_es` to customize). |
| `data.db` | SQLite database: balances, pickaxe stats, prestige, pets, shards and runes, armors, miners, robots, milestones, quests and the LuckyBlock collection. |

## Economies and selling

| File / folder | What it holds |
|---|---|
| `autosell.yml` | Sell price, XP and per-economy rewards for each block, plus defaults for unpriced blocks. |
| `economies/` | One file per economy: id, name, symbol, color, decimals. Bundled: `tokens`, `gems`. |

## Enchanting and gear

| File / folder | What it holds |
|---|---|
| `enchants/` | One file per enchant: icon, max level, cost, economy, break effects, prestige and FX. Bundled: 35 files. |
| `orbs.yml` | Item look of XP orbs given with `/orb`. |
| `remnants.yml` | Item look of enchant remnants given with `/remnant`. |
| `shards.yml` | Pickaxe shards: slots, effects, levels and item look. |
| `runes.yml` | Pickaxe runes: effects, levels and item look. |
| `armors.yml` | Boost armor chain: order, levels, effects and physical set per armor. |
| `colors/` | Pickaxe lore themes. `default.yml` plus the bundled color files. |

## Miners and tools

| File / folder | What it holds |
|---|---|
| `bombs.yml` | Throwable bomb types: blast radius, reward multiplier, throw tuning and protected materials. |
| `drills.yml` | Placeable drill types, depth, speed and protected materials. |
| `autominer.yml` + `autominer-upgrades/` | Clone miner settings and one file per upgrade module. |
| `minions.yml` + `minions/` + `minion-upgrades/` | Crew settings, one file per mob type and one per upgrade module. |
| `robots.yml` + `robots/` | Robot fleet settings (caps, leveling) and one file per robot: economies, rates, skull. |

## Loot and rewards

| File / folder | What it holds |
|---|---|
| `loot-chests.yml` | Chest spawn chance by type, hologram, loot bundles and expiration. |
| `minigames.yml` | Named minigame library for loot chests. |
| `animations.yml` | Named particle-animation library for loot chests. |
| `sounds.yml` | Named sound-effect library for loot chests. |
| `crates/` | One file per crate: item look, opening animation, weighted loot, permission. |

## Progression and regions

| File / folder | What it holds |
|---|---|
| `luckyblocks.yml` + `luckyblocks/` | LuckyBlock global switches and one file per type: chance, seal, textures, lore and rewards. |
| `milestones.yml` | Block-count thresholds and the rewards each one pays once. |
| `quests.yml` | Daily and weekly quests, reset schedule and claim sound. |
| `zones.yml` | Per-region rules: disabled enchants and features, reward, sell and XP multipliers. |

## Menus

| File / folder | What it holds |
|---|---|
| `menus/` | Every menu layout and its UI strings. `menus/shared.yml` holds the strings shared by all menus and the custom placeholders. |
| `chat-muted.yml`, `eco-notify.yml`, `chat-toggles.yml` | Per-player preferences written by the plugin: per-enchant chat muting from the enchant menu, and the economy and recap toggles from the pickaxe settings menu. Not meant for manual editing. |

## Versions, reloads and backups

Versioned files are migrated on startup and on every `/jpprison reload`:

- the migrator reads each file's version key (`config-version` or `version`), runs the step-wise changes for it and re-saves UTF-8;
- only changed keys are touched, renames keep your values, and new keys arrive with documented defaults;
- comments are re-injected by YAML path, so your notes survive the rewrite.

`/jpprison reload` reads the whole data folder again. A few switches are read once at startup (for example bStats), so a restart is needed for those.

Backups are zip files in `backups/`, created on start and at the configured interval by default. Each zip contains `data.db` plus the core files and every YAML under `economies/`, `enchants/`, `menus/`, `colors/`, `autominer-upgrades/`, `minions/`, `minion-upgrades/`, `robots/`, `luckyblocks/` and `crates/`.

!!! tip "Editing tips"
    Save files as UTF-8 and run `/jpprison reload` after changes. Use `/jpprison panel` to edit modules, chat messages, enchants, blocks, pickaxe/prestige and mine zones in-game, `/jpprison setup` for presets, language and global theme, `/jpprison economy` to create currencies, and `/jpprison export <target>` to restore any deleted default file.

!!! warning "Do not edit the database by hand"
    `data.db` runs in WAL mode, so recent commits may live in `data.db-wal` until a checkpoint. Copy the database only while the server is stopped or through a backup zip; editing it directly can corrupt player data.

## Related

<div class="cards" markdown>
- [**Menus**](menus.md)

    Every menu file, the item fields and the click actions behind them.

- [**Permissions**](permissions.md)

    The nodes that gate commands, pets, crates and the pet armor menu.

- [**Configuration**](../start/configuration.md)

    The first-time tour of `config.yml`, feature flags and reloading.
</div>