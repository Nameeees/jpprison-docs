---
description: Passive economy robots that bank a currency around the clock, online or offline, level up while you collect them and empty with one click from /robots.
icon: cpu
---

# Robots

Robots are passive workers that generate an economy around the clock — while the owner is online, offline or asleep. Each robot banks its earnings into an internal storage the player empties from the fleet menu.

<div class="glance" markdown>
- **Config files** — `robots.yml` + `robots/` (one file per robot)
- **Command** — `/robots` (alias `/robot`)
- **Permission** — `jpprison.user`; granting needs `jpprison.admin`
- **Feature flag** — `features.robots`
- **Admin grant** — `/jpprison robot give <player> <robot>`
</div>

## What players get

- **Income that never stops.** A granted robot accrues its economy every second, including while its owner is offline.
- **A storage with a limit.** Production is banked up to a configured cap, so players can collect once a day instead of watching a timer.
- **One-click collecting.** Clicking a robot collects every economy it pays at once; the `COLLECT ALL` button empties the whole fleet.
- **Levels from use.** Every collection feeds the robot XP, and each level raises its income and with it the capacity.
- **Multi-currency robots.** One robot can pay several economies at once, each with its own independent rate and storage.
- **A full fleet view.** Robots the player does not own appear as locked cards, so the menu doubles as a collection preview.

## How it works

Robots are menu-only: there are no entities in the world, no chunks to load and nothing to protect. An admin grants one with `/jpprison robot give`, which also works for an offline player who has played before. Ownership is written straight to the database.

A robot's storage fills with `amount-per-second` units of its economy for every second of real time. Each payout has its own row and its own cap, computed as the current rate multiplied by `max-stored-seconds` (28800 seconds = eight hours of production by default). When a player joins, the offline production since the stored timestamp is folded in; every second is accounted for exactly once.

Collecting deposits each stored payout through the economy layer, so an active `/<economy>` boost multiplies that economy at collection time and the earnings recap records the income. Collection is also how robots level up: the player earns XP equal to the seconds of production collected (the longest payout when a robot pays several), and every level multiplies all of that robot's rates by `1 + (level - 1) * income-per-level`. The capacity follows the rate, so a leveled robot always stores the same number of hours. Level-ups play a sound, a chat line and, when configured, a title.

The fleet menu shows one head per robot with a status of empty, ready, full or locked, a row per economy with stored, rate and cap, and a progress bar toward the next level. Clicking a robot collects it; clicking a locked card explains that the robot is not owned.

## Configure it

<div class="split" markdown>
<div class="split__text" markdown>
### Global rules
`robots.yml` holds the master switch, the default storage cap and the leveling curve used by every robot without its own overrides.
</div>
<div class="split__code" markdown>
```yaml title="robots.yml"
enabled: true
max-stored-seconds: 28800

leveling:
  enabled: true
  max-level: 25
  xp-per-level: 2500
  xp-curve-exponent: 1.5
  xp-per-second-collected: 1.0
  income-per-level: 0.05
  sound: ENTITY_PLAYER_LEVELUP
```
</div>
</div>

<div class="split" markdown>
<div class="split__text" markdown>
### Robot files
One file per robot under `robots/`. Use `economy` plus `amount-per-second` for a single payout, or the `income:` map for several economies at once.
</div>
<div class="split__code" markdown>
```yaml title="robots/hybrid-bot.yml"
id: hybrid-bot
name: "&dHybrid Bot"
description: "Two payouts, one chassis."
icon: PLAYER_HEAD
owner: "Cyborg"
income:
  tokens: 5
  gems: 0.25
max-level: 25
enabled: true
```
</div>
</div>

| Leveling key | What it does |
| --- | --- |
| `max-level` | Level cap; `0` = unlimited. Level 1 is the base. |
| `xp-per-level` / `xp-curve-exponent` | The XP curve: total XP for level n is `(n-1)^exponent * xp-per-level`. |
| `xp-per-second-collected` | XP earned per second of production collected. |
| `income-per-level` | Income growth per level above 1 (`0.05` = +5% of the base rate). |

The bundled fleet covers one single-economy robot per built-in economy plus a multi-economy example:

| Robot | Payouts |
| --- | --- |
| `token-bot` | Tokens, 10 per second. |
| `gem-bot` | Gems. |
| `money-bot` | Money (Vault). |
| `hybrid-bot` | Tokens and gems, each at its own rate. |

## Commands & permissions

| Command | Permission | What it does |
| --- | --- | --- |
| `/robots` (`/robot`) | `jpprison.user` | Opens the fleet menu and collects stored income. |
| `/jpprison robot give <player> <robot>` | `jpprison.admin` | Grants a robot permanently, offline players included. |
| `/jpprison robot remove <player> <robot>` | `jpprison.admin` | Removes the robot and its storage. |
| `/jpprison robot list <player>` | `jpprison.admin` | Lists the player's robots with what they hold right now. |

Grant and revoke syntax is documented in [Item deliveries](../reference/commands/items.md), and every node in [Permissions](../reference/permissions.md).

## Good to know

!!! tip "Boosts apply when you collect"
    Accrual uses the base rate; an active economy boost multiplies the deposit at collection time, which is also when the earnings recap records it.

!!! note "Levels come from collecting, not from time"
    A robot only earns XP when its storage is emptied. One full storage is always worth the configured number of seconds, whatever the robot's level.

!!! warning "Disabling keeps the money"
    Setting `features.robots: false` stops accrual and refuses the menu, but stored amounts and ownership survive untouched for when you re-enable it.

!!! info "Scoreboard-ready"
    `%jpprison_robots_owned%`, `%jpprison_robots_ready%` and the per-robot placeholders expose stored, rate, cap, level and XP to any PlaceholderAPI plugin.

## Related

<div class="cards" markdown>
- [**Economies**](economies.md)

    The currencies a robot banks, one independent storage each.

- [**Quests, stats & earnings**](progression.md)

    Robot collections feed the earnings recap and the `collect-robot` quests.

- [**Autosell**](autosell.md)

    The mining side of the economy that robots complement.
</div>
