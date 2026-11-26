---
description: Daily and weekly quests, the /stats profile card, the /earn dashboard and the automatic earnings recaps.
icon: chart
---

# Quests, stats & earnings

Progression is more than a pickaxe level: players claim daily and weekly quests, read their whole account in one profile card, and see exactly which systems pay them.

<div class="glance" markdown>
- **Config files** — `quests.yml`, `menus/quests.yml`, `menus/stats.yml`, `menus/earn.yml`, `config.yml` (`earnings-summary`)
- **Commands** — `/quests`, `/stats [player]`, `/earn`, plus the leaderboard commands
- **Permissions** — `jpprison.user` for all of them
- **Feature flags** — `features.quests`, `features.stats`, `features.earn-board`, `features.earnings-recap`
- **Related guide** — [Economies](economies.md)
</div>

## What players get

- **A quest board** — daily and weekly goals with six trackers: blocks, one ore, a currency, robot collections, prestige or crate openings. Claim completed ones with a click.
- **A profile card** — `/stats` shows blocks, pickaxe, balances, enchants, collection, ranks and multipliers in one screen.
- **An earnings dashboard** — `/earn` ranks enchants and every built-in system, with trends against the previous period.
- **Automatic recaps** — a short chat summary of the last minute and the last five minutes, switchable per player.
- **Leaderboards** — top-10 lists for blocks, XP and every economy, offline players included.

## How it works

### Quests

The board reads `quests.yml` in file order and renders one card per quest, with progress, a bar, the reward and the reset countdown. A completed quest glints and is claimed with a click; unclaimed progress is lost when its period rolls over. Daily quests reset at `daily-reset-hour`; weekly quests reset on `weekly-reset-day` at `weekly-reset-hour`, both in server local time.

Progress is pushed from each system's own choke point, never polled: block breaks report their material, boosted deposits report income, robot collections report once, prestige reports on success and real crate openings report. Admin `give`/`pay` and crate test shows never count.

The bundled set has four daily and three weekly quests. Rewards are console commands run on claim, and claims persist immediately so a crash can never pay twice.

### Stats

`/stats` opens a read-only profile card. With no argument it shows your own profile; with a name it shows that player, who must be online (exact name first, then prefix match). The card is built entirely from live data:

- blocks mined, rank and the next unclaimed milestone;
- pickaxe level, XP, bar and prestige;
- one row per loaded economy with balance and rank, plus enchants, pets, robots and armor;
- leaderboard ranks and the live multiplier card (same numbers as `/boosts`).

Playtime comes from the vanilla `PLAY_ONE_TICK` statistic. The layout lives in `menus/stats.yml`; there is no data file to configure.

### The earnings dashboard

`/earn` opens a dashboard with one rail of views:

| View | What it shows |
|---|---|
| Summary | Best source first, then one card per economy, blocks and pickaxe XP. |
| Ranking | Every source from highest to lowest with a percentage bar and a trend against the previous period. |
| History | Every time window side by side, with its total and direction. |
| Details | One source: totals, one card per gain and one per window. |

Eight fixed windows frame the data, from the last 30 seconds to since you joined. A second selector picks what to measure: everything, one economy, blocks or pickaxe XP. A trend only shows once the session covers the previous window, and the board refreshes live while open.

Sources include the direct pickaxe payout plus the built-in systems: robots, minions, the clone miner, bombs, drills and manual sales. Each enchant id that pays is ranked on its own.

### Earnings recaps

Every online player gets a chat summary of the last minute and five minutes, with per-economy totals, blocks and XP. With `only-if-gains: true`, a player who earned nothing gets no message. Recap windows and most chat lines can be switched off from the pickaxe settings menu.

Leaderboards (`/blockstop`, `/xptop`, `/<economy> top`) are top-10 lists queried straight from the database, so offline players keep their place; the same ranks feed the `/stats` card.

## Configure it

Quests are defined entirely in `quests.yml`; scheduling and the sound are global:

<div class="split" markdown>
<div class="split__text" markdown>
### Add a quest
One entry per quest: `type`, `amount`, `reset`, `commands` (run on claim with `{player}`) and `reward` (the raw summary line).
</div>
<div class="split__code" markdown>
```yaml title="quests.yml"
daily-reset-hour: 4
weekly-reset-day: MONDAY
weekly-reset-hour: 4
sound: ENTITY_PLAYER_LEVELUP
quests:
  daily-diamonds:
    type: mine-block
    block: DIAMOND_ORE
    amount: 100
    reset: daily
    name: "&bDiamond Hunter"
    description: "Mine 100 diamond ores today."
    icon: DIAMOND_ORE
    commands:
      - "gems give {player} 3"
    reward: "3 Gems"
```
</div>
</div>

| Quest field | What it does |
|---|---|
| `type`, `amount`, `reset` | Goal tracker, goal amount and cadence (`mine-blocks`, `mine-block`, `earn`, `collect-robot`, `prestige`, `open-crate`). |
| `block` / `economy` | Material for `mine-block`; economy id for `earn`, optional for `collect-robot`. |
| `commands`, `reward` | Console commands on claim (`{player}` resolved) and the raw reward summary. |
| `broadcast`, `enabled`, `icon`, `description` | Optional announcement, skip switch and cosmetic fields. |

Recaps have their own block in `config.yml`:

```yaml title="config.yml"
earnings-summary:
  enabled: true
  minute-enabled: true
  five-minute-enabled: true
  only-if-gains: true
  sound-5m-enabled: true
```

## Commands & permissions

| Command | Permission | What it does |
|---|---|---|
| `/quests` | `jpprison.user` | Opens the daily and weekly quest board. Alias: `/quest`. |
| `/stats [player]` | `jpprison.user` | Profile card for yourself or an online player. Alias: `/profile`. |
| `/earn` | `jpprison.user` | Earnings dashboard. Alias: `/earns`. |
| `/blockstop`, `/xptop`, `/<economy> top` | `jpprison.user` | Top-10 leaderboards. |

## Good to know

!!! note "No quest admin command"
    Edit `quests.yml` and run `/jpprison reload`. Disable an entry with `enabled: false`; deleting a bundled quest brings it back on the next reload.

!!! tip "Quests follow the feature flags"
    If the feature a quest tracks is disabled (for example `features.prestige`), that quest can no longer progress or be claimed. Disabling `features.quests` freezes stored progress without deleting it.

!!! warning "The stats target must be online"
    `/stats <player>` needs an online player for the session-profile head and playtime. Offline or unknown names get the shared "player not found" message.

## Related

<div class="cards" markdown>
- [**Prestige, momentum & boosts**](power.md)

    The multipliers the profile card reports and how they stack.

- [**Economies**](economies.md)

    Tokens, gems and custom currencies behind the balances and income rows.

- [**Player commands**](../reference/commands/player.md)

    Syntax, aliases and formats for the commands on this page.
</div>