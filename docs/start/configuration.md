---
description: Where every JPPrison setting lives, the 28 feature flags, what a reload applies and how to edit YAML without losing comments or data.
icon: settings
---

# Configuration

Everything in JPPrison is plain YAML inside `plugins/JPPrison/` and applies with `/jpprison reload`: no code, no recompile. This page is the map: which file holds what, the master feature switches, and what a reload does and does not pick up.

<div class="glance" markdown>
- **In-game panel** — `/jpprison panel` & `/jpprison setup`
- **Core settings** — `config.yml`
- **Chat messages** — `messages.yml` (`language: en | es`)
- **Apply changes** — `/jpprison reload`
</div>

!!! tip "Prefer clicking over editing YAML?"
    Run `/jpprison panel` (aliases `admin`, `config`) in-game to toggle all 28 modules, silence or edit mining chat lines, rebalance all 35 enchants with a 1-click **Global Scaler**, add `autosell.yml` blocks from your hand, tune pickaxe/prestige settings, and inspect WorldGuard mine zones. Run `/jpprison setup` to apply a ready-made preset (`Minimal`, `Classic`, `OP`, or `High-Performance 80+`), switch language (`en`/`es`), or re-theme the entire plugin's colors in one click. Every edit preserves YAML comments and applies live.

## Where settings live

| File or folder | What it controls |
|---|---|
| `config.yml` | Pickaxe, autosell switches, Vault bridge, boosts, feature flags, backups, update checker, bStats and debug logging. |
| `messages.yml` | Every chat message. Menu strings live in `menus/`. |
| `menus/` | Every inventory layout, button name and item lore. |
| `autosell.yml` | Per-block sell prices, pickaxe XP and per-economy rewards — the server's payout table. |
| `economies/` | One file per currency: id, name, symbol, color, decimals, balances and transfers. |
| `enchants/` | One file per pickaxe enchant. |
| `zones.yml` | Per-WorldGuard-region rules and multipliers. |
| `data.db` | The SQLite database with player balances, levels and stats. Do not edit it by hand. |

The full list of generated files is in [Installation](installation.md#what-gets-created); the exhaustive per-key reference is [Configuration files](../reference/files.md).

## The main config.yml sections

| Section | What you tune there |
|---|---|
| `language` & `theme` | Built-in language pack (`en` or `es`) and global color palette (`theme.primary`, `theme.accent`, `theme.muted`, supporting `&` and Hex `&#RRGGBB`). |
| `mining` | `estimated-blocks-per-minute` plus `mining.messages.*` server-wide toggles (`block-rewards`, `chanty`, `key-all`, `blessed`, `overflow`). |
| `autosell` | `default-toggle` for new players and `payout-currency` (the economy autosell pays in). |
| `pickaxe` | Item name and lore, XP curve (`xp-curve-exponent`), level cap (`max-level`, 0 = infinite), progress bar, level-up notice, drop protection and passive potion effects. |
| `pickaxe.prestige` | Global prestige: level gate, per-level economy and XP multipliers, optional tiers with their own requirement and cost. |
| `pickaxe.xp-boosts` | Maximum duration and activation sound of `/xpboost`. |
| `pickaxe.item-lore` | The held pickaxe lore template, with its placeholders documented inline. |
| `economy` | Vault display name and color, the economy exposed to Vault (`vault-currency`) and display decimals. |
| `economy-boosts` | Maximum duration and sound of per-economy boosts. |
| `boosts` | `global-cap`, the ceiling for the stacked mining multiplier (0 = uncapped). |
| `earnings-summary` | The automatic 1-minute and 5-minute earnings chat recaps. |
| `broadcasts` | Crate win announcements: `default`, `all` or `none`. |
| `features` | The 28 master on/off module switches (grouped by category). |
| `backups` | Backup interval, retention and the backup on server start. |
| `update-checker` | Optional console update notice (off by default). |
| `bstats` | Anonymous metrics switch and plugin id. |
| `debug` | Verbose logging for placeholders and integrations. |

## Feature flags

`features:` in `config.yml` holds one master switch per module. All 28 default to `true`, a missing key counts as on, and each flag is combined with the module's own `enabled` key when it has one.

| Switch | System |
|---|---|
| `mining` | The core block-break pipeline: rewards, procs and autosell/drops handling. |
| `enchants` | Enchant procs, break-type sweeps and enchant level purchases. |
| `autosell` | Automatic selling, `/autosell`, `/sell` and `/sellall`. |
| `orbs` | XP orb items and click-to-apply. |
| `remnants` | Enchant remnant items and click-to-apply. |
| `bombs` | Throwable bombs. |
| `drills` | Placeable drills. |
| `autominer` | The clone miner and its upgrades. |
| `minions` | The mini-mob crew and its upgrades. |
| `robots` | Passive economy workers. |
| `luckyblocks` | Mining LuckyBlocks. |
| `milestones` | Block-count milestone rewards. |
| `stats` | `/stats` player profiles. |
| `quests` | The daily and weekly quest board. |
| `loot-chests` | Mining loot chests and their minigames. |
| `crates` | Crate openings. |
| `shards` | Pickaxe shards. |
| `runes` | Pickaxe runes. |
| `pets` | Floating pets. |
| `armors` | Boost armors. |
| `earn-board` | The `/earn` earnings dashboard. |
| `earnings-recap` | Automatic 1m/5m chat recaps. |
| `prestige` | Global pickaxe prestige and per-enchant prestige. |
| `momentum` | The mining combo multiplier. |
| `boosts` | Timed multipliers. |
| `top` | Leaderboards. |
| `backups` | Automatic and manual backups. |
| `guide` | The `/guide` in-game reference hub. |

What disabling a switch does:

- **No new effect** — commands refuse, menus will not open, listener uses are swallowed so items are never wasted, and procs stop firing.
- **In-flight state finishes** — a running clone or minion idles without charging time, spawned pets keep following without boosts, live loot chests stay protected and claimable.
- **Nothing is deleted** — flip the flag back and the data is still there.
- **Always on by design** — raw admin grants (`give`/`pay`, `/jpprison xp`), core balances, usage lines, PlaceholderAPI and tab-completes.

## What a reload applies

`/jpprison reload` runs the config migrations first, then re-reads `config.yml`, `messages.yml`, economies, enchants, menus, autosell prices, colors, shards, runes, pets, armors, bombs, drills, autominer, minions, robots, luckyblocks, milestones, quests, loot chests, crates and zones. It also re-arms the backup scheduler and the update checker and re-resolves the Vault provider.

- **Immediate** — feature flags, zone rules, enchant and economy changes, menu layouts and messages.
- **Startup only** — the bStats switch and plugin id. Restart to change them.
- **Jar changes** — always stop the server, replace the jar and start again; `/jpprison reload` does not reload code.

## Editing safely

- **Keep the comments** — every bundled file documents its keys; they also tell you which values accept colors or placeholders.
- **Stick to UTF-8** — values may contain symbols and colors. Edit with a proper UTF-8 editor instead of a Windows console command that rewrites files in the local code page.
- **Back up first** — run `/jpprison backup` before large edits. It zips the database and every configuration file into `backups/`.
- **Fix, then reload** — a malformed YAML file is reported in the console. Correct it and run `/jpprison reload` again.
- **Use one file per thing** — add an economy or an enchant by adding a file, not by editing an existing one.

!!! tip "Bundled defaults regenerate"
    If a shipped file goes missing, the default is written again on the next start. Your own added files are never touched. Take a backup before deleting anything you have edited.

## Related

<div class="cards" markdown>
- [**Core concepts**](concepts.md)

    The mental model behind data files, currencies and the reward gate.

- [**Updating & migrations**](updating.md)

    Safe jar swaps, automatic migrations and backups.

- [**Configuration files**](../reference/files.md)

    The per-file, per-key reference for everything JPPrison generates.
</div>
