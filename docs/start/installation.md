---
description: Install JPPrison on Spigot or Paper 1.8.8+ — requirements, the jar swap, optional integrations and every file the first start generates.
icon: download
---

# Installation

JPPrison ships as one jar with no required dependencies. Stop the server, drop the jar into `plugins/`, start once, and the whole configuration folder generates itself.

<div class="glance" markdown>
- **Server** — Spigot or Paper, Minecraft 1.8.8 through the latest release
- **Java** — 8 or newer
- **Storage** — SQLite, bundled and zero-configuration
- **Required plugins** — none
</div>

## Requirements

| | |
|---|---|
| **Server** | Spigot or Paper, Minecraft **1.8.8 through the latest release**. One jar covers every version. |
| **Java** | Java 8 or newer. |
| **Storage** | SQLite, bundled with the plugin (`data.db` inside the data folder). |
| **Required plugins** | None. |

## Optional integrations

| Plugin | What it adds |
|---|---|
| **WorldGuard 6.x or 7.x+** | The custom `jpprison-enchants` region flag that gates every mining reward. Without WorldGuard, mining pays rewards everywhere. |
| **Vault** | Exposes one JPPrison economy (default `money`) to Vault-based shop plugins. |
| **PlaceholderAPI** | Registers the `%jpprison_<variable>%` expansion for scoreboards, holograms, tab and chat. |

All three are soft dependencies: JPPrison starts and works without them.

## Install

<div class="steps">
<div class="step"><h3>Stop the server</h3><p>Copy the jar while the server is stopped; a running JVM keeps the old file open.</p></div>
<div class="step"><h3>Add the jar</h3><p>Drop <code>JPPrison-&lt;version&gt;.jar</code> into your server's <code>plugins/</code> folder.</p></div>
<div class="step"><h3>Start once</h3><p>On first start every configuration file is generated under <code>plugins/JPPrison/</code>.</p></div>
<div class="step"><h3>Edit and reload</h3><p>Change the generated files, then run <code>/jpprison reload</code> in game or from the console.</p></div>
</div>

!!! warning "Always swap the jar with the server stopped"
    Never overwrite `JPPrison.jar` while the server is running. The JVM keeps a handle to the old file, and classes loaded lazily after the swap fail with `ClassNotFoundException`. Stop the server, copy the jar, restart.

## What gets created

Everything lives in `plugins/JPPrison/`. The first start writes the defaults:

| File or folder | Purpose |
|---|---|
| `config.yml` | Core settings: pickaxe, autosell, the Vault bridge, boosts, feature flags, backups and metrics. |
| `messages.yml` | Every chat message. Menu titles, buttons and lore live in `menus/`. |
| `menus/` | Every inventory layout and its UI strings. |
| `autosell.yml` | Per-block sell prices, pickaxe XP and per-economy rewards. |
| `economies/` | One file per currency: id, name, symbol, color, decimals, balances and transfers. |
| `enchants/` | One file per pickaxe enchant: levels, costs, chances, break effects and prestige. |
| `data.db` | The SQLite database: balances, pickaxe levels, blocks, stats and per-player state. |
| `shards.yml`, `runes.yml`, `pets.yml`, `armors.yml` | Socketable boosts, the pet catalog and the boost armor chain. |
| `bombs.yml`, `drills.yml` | Throwable bomb and placeable drill types. |
| `autominer.yml` + `autominer-upgrades/` | Clone miner settings and its upgrade modules. |
| `minions.yml` + `minions/` + `minion-upgrades/` | Minion crew settings, mob types and per-mob upgrade modules. |
| `robots.yml` + `robots/` | Global robot settings plus one file per passive worker. |
| `loot-chests.yml`, `minigames.yml`, `animations.yml`, `sounds.yml`, `crates/` | The loot chest system, crate items and the opening show. |
| `luckyblocks.yml` + `luckyblocks/`, `milestones.yml`, `quests.yml` | Mining LuckyBlocks, the block milestone ladder and the daily/weekly quest board. |
| `zones.yml` | Per-WorldGuard-region rules: disabled enchants and features, reward/sell/XP multipliers. |
| `colors/`, `orbs.yml`, `remnants.yml` | Pickaxe lore themes and the item look of XP orbs and enchant remnants. |
| `chat-muted.yml` | Per-enchant chat muting for players. |
| `backups/` | Automatic and manual zip backups of the database and settings. |

Every file carries a `config-version` key and is migrated automatically on startup and on `/jpprison reload`. Your edits and comments are preserved; see [Updating & migrations](updating.md).

!!! tip "bStats is on by default"
    JPPrison reports anonymous usage statistics to bStats with the project's own plugin id. Opt out with `bstats.enabled: false` in `config.yml`, or globally with `enabled: false` in `plugins/bStats/config.yml`.

!!! info "Editing files while the server runs"
    YAML files are safe to edit while the server is online; nothing is applied until you run `/jpprison reload`. A malformed file is reported in the console; fix it and run `/jpprison reload` again.

## Related

<div class="cards" markdown>
- [**Quick start**](quick-start.md)

    Flag your mine, price your blocks and mine with a test kit.

- [**Configuration**](configuration.md)

    The config map, the 28 feature flags and what a reload applies.

- [**Core concepts**](concepts.md)

    The mental model behind data files, currencies and the reward gate.
</div>
