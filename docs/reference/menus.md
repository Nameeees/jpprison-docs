---
description: Every bundled menu file, the YAML fields that build a menu, the item fields and the click actions available.
filter: true
icon: layers
---

# Menus

Menus are YAML files under `plugins/JPPrison/menus/`. A simple menu is a layout and a list of items, with no code involved; paginated and controller-driven screens use a few extra fields.

This page is the field reference. The bundled menu table tells you which file draws which screen; the tables below cover what each key does, which item fields exist and which actions a button can run.

## Bundled menus

All of these are written to the data folder on startup if missing, and are safe to edit.

| File | Menu id | Screen |
|---|---|---|
| `pickaxe.yml` | `pickaxe` | Enchant atlas: enchant grid, balances, shortcuts, filters. |
| `enchant-sub.yml` | `enchant-sub` | Per-enchant manage screen: buy, disenchant, toggles, prestige. |
| `pickaxe-settings.yml` | `pickaxe-settings` | Per-player notification toggles. |
| `pickaxe-prestige.yml` | `pickaxe-prestige` | Global pickaxe prestige. |
| `colors.yml` | `colors` | Pickaxe lore theme picker. |
| `shards.yml` | `shards` | Shard sockets. |
| `runes.yml` | `runes` | Rune sockets. |
| `pets.yml` | `pets` | Pet picker. |
| `pet-sub.yml` | `pet-sub` | Pet actions: summon, armor, animations, particles. |
| `pet-armor.yml` | `pet-armor` | Pet armor customization. |
| `armor.yml` | `armor` | Boost armor chain. |
| `autominer.yml` | `autominer` | Clone miner panel. |
| `autominer-upgrades.yml` | `autominer-upgrades` | Clone upgrade shop. |
| `minions.yml` | `minions` | Minion crew. |
| `minion-sub.yml` | `minion-sub` | One minion: feed, deploy, upgrades. |
| `minion-upgrades.yml` | `minion-upgrades` | Minion module shop. |
| `robots.yml` | `robots` | Robot fleet and collection. |
| `earn.yml` | `earn` | Earnings dashboard. |
| `stats.yml` | `stats` | Player profile. |
| `quests.yml` | `quests` | Daily and weekly quest board. |
| `luckyblocks.yml` | `luckyblocks` | LuckyBlock collection. |
| `economy.yml` | `economy` | Economy creator wizard. |
| `shared.yml` | (shared) | Strings shared by every menu, plus custom placeholders. |

The `/guide` hub adds one detail page per system: `guide.yml` plus `guide-economies`, `guide-enchants`, `guide-pickaxe`, `guide-insertables`, `guide-pets`, `guide-tools`, `guide-loot`, `guide-minions`, `guide-robots`, `guide-luckyblocks`, `guide-milestones`, `guide-stats`, `guide-quests`, `guide-boosts` and `guide-system`.

## Layout fields

| Field | What it does |
|---|---|
| `id` | Unique menu identifier. Menus opened by a `menu:<id>` action need it to match. |
| `title` | Inventory title, with `&` colors and placeholders. |
| `size` | Inventory slots, a multiple of 9 from 9 to 54. Invalid values are clamped with a warning. |
| `filler` / `filler-slots` | Filler material (`MATERIAL:DATA`) and the slots or ranges it fills (`"0-8"`). |
| `items` | Named inline items, each with its own `slot`, fields and actions. |
| `slot-actions` | Slot to action mapping for filler slots that have no item. |
| `open-sound` / `click-sound` | Sounds played on open and on click (Bukkit names; unknown values stay silent). |
| `refresh-ticks` | Live re-render cadence for data-driven menus. `0` turns it off; values are clamped to at least 10. |
| `inventory-type` | Container style for plain data-driven menus: `HOPPER`, `DROPPER`, `DISPENSER`, `FURNACE`, `BREWING` (and `BLAST_FURNACE` / `SMOKER` on 1.14+). Size comes from the type. |

## Navigation and pagination

| Field | What it does |
|---|---|
| `prev-slot`, `next-slot`, `info-slot` | Previous page, next page and page-info slots. |
| `back-slot` | Back/previous slot on controller menus (the pickaxe menu uses `18` by default). |
| `content`, `content-slot`, `content-per-page` | Content provider id, its first slot and the items per page. |
| `grid-row-starts`, `grid-cols`, `grid-per-page` | Grid layout that overrides the linear content slot. |
| `grid-filler` | Panel material for empty grid cells; falls back to `filler`. |

Navigation labels come from `menus/shared.yml` (`menu.prev-page`, `menu.back`, `menu.next-page`, `menu.next-disabled`, `menu.page-format`); a menu file can override the same keys.

## Pickaxe menu fields

| Field | What it does |
|---|---|
| `head-slot`, `head-material`, `head-name`, `head-lore` | Player head and its stat/boost templates. `PLAYER_HEAD` skins it with the owner's profile. |
| `positions` | Slot to enchant id map for the unfiltered view. |
| `filters`, `filter-slots` | Filter definitions (`icon`, `name`, `match`) and the slots that hold them. |
| `filter-layouts` | Legacy explicit layout per filter; still honored when present. |
| `click-actions` | Click type to action map: `open`, `buy-N` or `buy-max`. |
| `confirm-upgrades`, `confirm-window-seconds` | Arm-then-execute behavior for the enchant submenu buttons. |

## Item fields

Every entry under `items:` supports these keys.

| Field | What it does |
|---|---|
| `slot` | Slot number inside the menu. Required for inline items. |
| `material`, `data`, `amount` | Item identity and stack size. |
| `name`, `lore` | Display text, with placeholders and colors. |
| `enchanted`, `flags` | Glint and item flags (for example `HIDE_ATTRIBUTES`). |
| `action`, `actions` | Default click action, or one per click type (`left`, `right`, `shift-left`, `shift-right`). |
| `condition` | `key:value` guard that hides the item unless the menu context matches. |
| `skull-texture`, `skull-owner` | Base64 or URL skin for head items, plus a fallback owner below 1.20.2. |
| `custom-model-data` | Resource-pack model id (ignored on 1.8 to 1.12). |
| `sound` | Per-button click sound, overriding the menu's `click-sound`. |

## Actions

| Action | What it does |
|---|---|
| `command:<cmd>` | Runs the command as the player. |
| `console:<cmd>` | Runs the command from the console. |
| `message:<text>` | Sends a chat message. |
| `menu:<id>` | Opens another menu and pushes the current one to the back stack. |
| `back` | Pops the history stack. |
| `home:<id>` | Clears history and opens that menu as the root. |
| `close` | Closes the inventory and clears history. |
| `color:<id>` | Applies a pickaxe theme. |
| `minion-feed:<id>` | Feeds a mob from the carried time items. |
| `minion-deploy:<id>` / `minion-park:<id>` | Deploys or parks one minion, with the same guards as `/minion`. |
| `minion-park-all` | Parks every deployed minion. |

An unknown action does nothing. The minion actions resolve `{placeholders}` from the click context, so `minion-feed:{minion}` works in shared templates.

## Placeholders in menus

Menu text goes through the same pipeline as chat: PlaceholderAPI first, then `{...}`, then math and conditionals, then colors.

| Token family | Examples | Notes |
|---|---|---|
| Player | `{player}`, `{displayname}`, `{uuid}` | Always available. |
| Economy | `{tokens}`, `{balance_tokens}`, `{tokens_raw}`, `{tokens_symbol}`, `{money}` | One set per loaded economy; `-` and `_` spellings are equivalent. |
| PlaceholderAPI | `%luckperms_prefix%` | Resolved per viewer when PlaceholderAPI is installed. |
| Math and conditionals | `{math:1+2*3}`, `{calc:...}`, `{if:A > B?yes\|no}`, `{if_empty:V?yes\|no}` | Pure arithmetic; failures stay verbatim. |
| Custom | `custom-placeholders:` in `menus/shared.yml` | Any `{name}` you define; expands through the full pipeline, max 5 passes. |

Values are raw: colors and bold live in the template around the placeholder. Unknown tokens stay verbatim, and with `debug: true` the console logs each unknown token once.

## How menus load

- Files are read from `menus/` on startup and on `/jpprison reload`; new bundled files are written when missing.
- Invalid sizes, out-of-range slots and missing ids log a warning and fall back safely instead of breaking startup.
- Menus without a controller are rendered by the generic renderer; the pickaxe, stats, quests, earn, luckyblocks and other screens have their own controller and may read extra keys from their file.
- Each menu file is commented at the top with its specific placeholders and extra keys, and every missing UI key falls back to hardcoded English.

!!! tip "Titles cannot animate"
    On 1.8 the inventory title is fixed at open time, so a `refresh-ticks` re-render updates the items but not the title. Keep animated text out of titles.

!!! note "Shared strings first"
    Put repeated labels in `menus/shared.yml`. Any menu file that defines the same key overrides it for that screen only, which is the intended way to customize one menu without duplicating every string.

## Related

<div class="cards" markdown>
- [**Configuration files**](files.md)

    What every file in the data folder holds, including the whole `menus/` folder.

- [**Pickaxe & enchants**](../guides/pickaxe.md)

    The screen most players open first and the fields that drive it.

- [**Configuration**](../start/configuration.md)

    Feature flags, reload behavior and the general editing workflow.
</div>