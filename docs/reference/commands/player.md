---
description: Every JPPrison player command — syntax, aliases, permissions and the menus behind them, from /prison to /quests.
icon: users
filter: true
---

# Player commands

This page lists every command a player can run, with its aliases, the `jpprison.user` permission (default: everyone) and what each one returns or opens. Use it as the lookup page when a player asks how to check a balance, sell items or open a menu.

The tables use the site conventions: `<arg>` is required, `[arg]` is optional, and `a|b` means choose one — the bar is not typed. Every row on this page needs `jpprison.user` unless noted otherwise.

## Getting around

| Command | Permission | What it does |
| --- | --- | --- |
| `/prison` | `jpprison.user` | Shows the player command list. Same as `/prison help`. |
| `/prison help` | `jpprison.user` | Shows the player command list. |
| `/prison balance` | `jpprison.user` | One line per economy with your balance, an hourly income estimate from `autosell.yml`, and your five cheapest enchant upgrades. |
| `/prison prestige` | `jpprison.user` | Resets your pickaxe XP and raises your global prestige. |

## Mining and selling

| Command | Permission | What it does |
| --- | --- | --- |
| `/autosell` (`/as`) | `jpprison.user` | Toggles autosell. With it on, blocks mined inside the `jpprison-enchants` flag are sold when they break. |
| `/sell` | `jpprison.user` | Sells the item in your hand. Reports no sellable items when nothing is sold. |
| `/sellall` (`/sa`) | `jpprison.user` | Sells every sellable item in your inventory and reports the total. |

## Economies

| Command | Permission | What it does |
| --- | --- | --- |
| `/<economy>` | `jpprison.user` | Balance of that economy. Examples: `/tokens`, `/gems`, or `/keys` for a custom `keys` economy. |
| `/<economy> pay <player> <amount>` | `jpprison.user` | Sends part of your balance to another player. The economy needs `allow-transfers: true`. |
| `/<economy> top` | `jpprison.user` | Top 10 of that economy, including offline players. |
| `/tokens` (`/token`) | `jpprison.user` | Declared shortcut for the `tokens` economy: a bare balance check. |
| `/gems` | `jpprison.user` | Declared shortcut for the `gems` economy: a bare balance check. |

Every new `economies/<id>.yml` registers its own `/<id>` command automatically; the two shortcuts above exist because those economies ship with the plugin.

## Leaderboards

| Command | Permission | What it does |
| --- | --- | --- |
| `/blockstop` | `jpprison.user` | Top 10 players by blocks mined. |
| `/xptop` | `jpprison.user` | Top 10 players by pickaxe XP. |

## Menus

| Command | Permission | What it does |
| --- | --- | --- |
| `/pets` (`/pet`, `/pet-pets`) | `jpprison.user` | Opens the pet picker. `/pets help` explains unlocks, levels and boosts. |
| `/armor` (`/armors`) | `jpprison.user` | Opens the boost armor menu. |
| `/autominer` (`/autominers`, `/miner`) | `jpprison.user` | Opens your clone miner menu. |
| `/minion` (`/minions`, `/crew`) | `jpprison.user` | Opens your minion crew menu. |
| `/robots` (`/robot`) | `jpprison.user` | Opens your robot fleet menu. |
| `/luckyblocks` (`/lb`, `/luckyblock`, `/luckyblockmenu`) | `jpprison.user` | Opens your mining LuckyBlock collection. |
| `/earn` (`/earns`) | `jpprison.user` | Opens the earnings dashboard. |
| `/stats [player]` (`/profile`) | `jpprison.user` | Opens a profile card for yourself or an online player. |
| `/quests` (`/quest`) | `jpprison.user` | Opens the daily and weekly quest board. |
| `/boosts` (`/multipliers`) | `jpprison.user` | Prints your current payout multipliers in chat. |

## Command details

### `/prison balance`

The summary starts with one line per economy, then the expected hourly income from the block prices in `autosell.yml` (using `mining.estimated-blocks-per-minute`), then the five cheapest enchant upgrades that are still below their effective max, with the level change and the price.

### `/prison prestige`

Prestige resets pickaxe XP only — enchant levels, economies, blocks mined and pets are kept — and adds one global prestige level, which grants permanent reward and XP multipliers. The next prestige requires the pickaxe level set by `pickaxe.prestige.max-level` (100 by default) and may cost an economy when the tier defines `cost`. The same path is used by `/jpprison prestige` and by the button in the prestige menu.

### `/<economy> pay`

Pay works with an online player, or with an offline player who has played before. The target economy must allow transfers, you cannot pay yourself, an invalid or non-positive amount is rejected, and a balance that is too low reports insufficient funds. If the target would exceed its `max-balance`, only the amount that fits is sent. When another plugin cancels the transfer, the sender is refunded and the command reports that the transfer was blocked.

### `/stats`

The profile card shows blocks mined and rank, milestone progress, pickaxe level, XP, progress and prestige, every economy balance, an enchant summary, the collection (pets, robots, armor), leaderboard ranks and your current payout multipliers. Playtime comes from the vanilla `PLAY_ONE_TICK` statistic. The optional target must be online.

### `/earn`

The dashboard explains itself: pick one of the eight periods on the top row, choose what to measure with the hopper (all, one economy, blocks or XP), then click any card for its details. The views are SUMMARY (your best source first, then one card per economy, blocks and XP), RANKING (who pays you the most, enchants and systems, with a share bar and a comparison against the previous period), HISTORY (every period with its total and direction) and DETAILS (a source broken down by economy and period).

### `/quests`

The board shows daily and weekly quests with progress, bar, reward and a countdown to the reset; a completed quest is claimed by clicking its card. Types are `mine-blocks`, `mine-block` (specific material), `earn` (real income of one economy), `collect-robot`, `prestige` and `open-crate`. Progress resets with its period, and unclaimed progress is lost when the period ends. The quests themselves and the reset schedule live in `quests.yml`.

## Feature flags

Disabling a feature makes its commands refuse with the `features.disabled` message; the change applies on `/jpprison reload`.

| Command family | Feature flag |
| --- | --- |
| `/autosell`, `/sell`, `/sellall` | `features.autosell` |
| `/blockstop`, `/xptop`, `/<economy> top` | `features.top` |
| `/boosts` | `features.boosts` |
| `/prison prestige` | `features.prestige` |
| `/pets` | `features.pets` |
| `/armor` | `features.armors` |
| `/autominer` | `features.autominer` |
| `/minion` | `features.minions` |
| `/robots` | `features.robots` |
| `/luckyblocks` | `features.luckyblocks` |
| `/earn` | `features.earn-board` |
| `/stats` | `features.stats` |
| `/quests` | `features.quests` |

!!! note "Pets also have data permissions"
    Equipping a pet can additionally require its per-pet node (`jpprison.pet.<id>` in `pets.yml`), and pet customization uses `jpprison.pet.armor`. Unlock items bypass the pet node. See [Permissions](../permissions.md).

<div class="cards" markdown>
- [**Admin commands**](admin.md)

    Reloads, backups, XP and economy grants, timed boosts and data resets.

- [**Item deliveries**](items.md)

    The give shortcuts for orbs, shards, runes, pets, crates and the rest.

- [**Permissions**](../permissions.md)

    Both declared nodes and the data-driven pet and armor gates.
</div>
