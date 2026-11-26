---
description: The time, multiplier, amount, player-name and id formats JPPrison commands accept, plus the caps that apply to each system.
icon: gauge
filter: true
---

# Formats & limits

Every JPPrison command accepts a small set of input formats: durations, multipliers, amounts, player names and ids. This page documents each grammar together with the caps that stop an input from going past the configured limit. It is the companion of [Player commands](player.md), [Admin commands](admin.md) and [Item deliveries](items.md).

The defaults below are the shipped ones. Any key that points to a file changes the limit after you edit it and run `/jpprison reload`.

## Command syntax

- **Required arguments** are shown as `<arg>`.
- **Optional arguments** are shown as `[arg]`. When omitted, the command uses a default, usually a count of 1.
- **Alternatives** are written with a bar, like `<player|global>`. Type one of them, never the bar itself.
- **Leading `give`** is accepted by the boost item shortcuts, so `/shard give <player> <shard>` and `/shard <player> <shard>` are the same command.
- **Legacy spellings** stay supported: for example `/jpprison bomb give <player> <count>` and `/<economy> <player> <mult> <time>` still parse like their current forms.

## Boost durations

Used by `/xpboost`, `/<economy> boost` and the legacy `/<economy> <player> <mult> <time>` form.

| Input | Read as |
| --- | --- |
| `30s` | 30 seconds |
| `2m` | 2 minutes |
| `2:30m` | 2 minutes 30 seconds |
| `90s` | 90 seconds |

Boost durations accept only the `s` and `m` suffixes; there is no hour or day form here. Input is case-insensitive, so `30S` and `2M` work. A duration longer than the configured cap is shortened to the cap rather than rejected: `pickaxe.xp-boosts.max-duration-minutes` for XP boosts and `economy-boosts.max-duration-minutes` for economies, both 240 minutes by default.

## Grant durations

Used by `/jpprison autominer give <player> <time>` and `/jpprison minion give <player> <minion> <time> [count]`.

| Input | Read as |
| --- | --- |
| `30s`, `90s` | seconds |
| `10m` | minutes |
| `2:30m` | minutes and seconds |
| `2h` | hours |
| `1d` | days |
| `45` | a plain number means minutes |

Grant durations are clamped by the stored-time cap of the system: `max-stored-seconds` in `autominer.yml` (86400 seconds, 24 hours) and in `minions.yml` (43200 seconds, 12 hours); `0` means no cap. Stored time is spent per block broken, never for walking or waiting.

## Multipliers

Used by `/xpboost` and both economy boost spellings.

| Input | Value |
| --- | --- |
| `2` | 2 |
| `2x` | 2 |
| `1.5X` | 1.5 |
| `0.5` | Clamped up to 1.01 |
| `250` | Clamped down to 100 |

The trailing `x` is optional and case-insensitive. Every multiplier is clamped into `1.01` through `100`, so an out-of-range value is applied at the nearest limit instead of being rejected. Blank, non-numeric, NaN and infinite values fail and print the command's usage line.

## Amounts and counts

| Value | Rule | Used by |
| --- | --- | --- |
| Economy amount | Decimal number above zero. Storage keeps full precision; only the display is rounded to the economy's `decimals`. | `/<economy> give`, `remove` and `pay` |
| Pickaxe XP | Whole number above zero. | `/orb <player> <xp> [count]` and `/jpprison xp <player> <amount>` |
| Remnant levels | Whole number above zero. | `/remnant <player> <enchant> <levels> [count]` |
| Item count | Whole number above zero; defaults to 1. | Every give shortcut |
| Clamped count | Whole number clamped to 1 through 64. | `/jpprison minion give`, `/jpprison luckyblock give` and `/pets luckyblock give` |
| Multiplier | See the previous section. | `/xpboost` and the economy boost commands |

## Player names

| Commands | Accepted player argument |
| --- | --- |
| `/xpboost`, `/<economy> boost`, `/stats [player]` | Online players; an exact name or a unique name prefix. |
| `/jpprison xp`, `/jpprison boost`, `/jpprison pet remove`, every item delivery | Online players with the exact name. |
| `/<economy> give`, `/<economy> remove`, `/<economy> pay`, `/jpprison armor reset`, `/jpprison robot give`, `remove` and `list`, `/jpprison reset` | An online player (exact name or prefix), or an offline player who has played before. |

The offline-capable commands resolve in this order: exact online name, then the first online prefix match, then the offline account when `hasPlayedBefore` is true. A name that matches nobody prints `Player not found`.

## Ids and keys

- **Economy ids** are normalized everywhere: trimmed and lowercased, so `Tokens`, `TOKENS` and `tokens` are the same economy. The in-game creator validates new ids as 1 through 16 characters using letters, digits, `_` and `-`.
- **Every other id** comes from its own file: `enchants/*.yml`, `shards.yml`, `runes.yml`, `bombs.yml`, `drills.yml`, `minions/*.yml`, `robots/*.yml`, `crates/*.yml`, `luckyblocks/*.yml`, `armors.yml` and `pets.yml`. Write the id exactly as defined there, lowercase by convention.
- **Hyphenated ids keep their hyphen** in commands and placeholders: `/remnant Steve frost-nova 3` and `%jpprison_frost-nova_level%`.
- **Pet names** are matched on the clean display name: the leading glyph and color codes are stripped, so `/pets give Steve Boomber` works even though the name is styled. Pet names containing spaces can be typed in full.
- **Economies also create commands**: a `keys` economy adds `/keys` automatically, with no extra configuration.

## Numbers and display

| Value | How it is displayed | Example |
| --- | --- | --- |
| Exact values | Plain number, no grouping | `blocks_mined` returns `15234` |
| Abbreviated values | Short suffix: `K`, `M`, `B`, `T`, `Q` or `QQ` | `1500` becomes `1.5K`, `2500000` becomes `2.5M`, `1234567890` becomes `1.23B` |
| Economy balances | The economy's `format-string` with its `symbol`, amount limited to `decimals` | Default `%symbol%%amount%` |
| Multipliers | Two decimals with an `x` prefix | `x2.50` |
| Chances | One decimal, no percent sign | `12.5` |
| Booleans | `true` or `false` | The `autosell` and `boost_active` placeholders |

Values that use the short form are marked `_formatted` on the [Placeholders](../placeholders/index.md) pages; economy balances also expose a `_raw` short value without the symbol and decimals. The abbreviation is display-only: the underlying balances, XP and counters keep full precision.

## Limits at a glance

| Limit | Default | Where to change it |
| --- | --- | --- |
| Pickaxe level cap | No cap | `pickaxe.max-level` in `config.yml`; `0` means infinite levels |
| Global prestige requirement | Pickaxe level 100 | `pickaxe.prestige.max-level`; individual tiers may set `required-level` |
| Boost multiplier | 1.01 through 100 | Built in |
| Boost duration | 240 minutes | `pickaxe.xp-boosts.max-duration-minutes` and `economy-boosts.max-duration-minutes` |
| Autominer stored time | 86400 seconds (24 hours) | `autominer.yml`, key `max-stored-seconds`; `0` means no cap |
| Minion stored time | 43200 seconds (12 hours) | `minions.yml`, key `max-stored-seconds`; `0` means no cap |
| Minions out at once | 3 | `minions.yml`, key `max-active-per-player` |
| Robot storage | 28800 seconds of production (8 hours) | `robots.yml`, key `max-stored-seconds`; `0` means no cap |
| Robot level cap | 25 | `robots.yml`, key `leveling.max-level`; a robot file may override it |
| Stacked payout multiplier | No cap | `boosts.global-cap` in `config.yml`; `0` means uncapped |
| Give-command counts | 1 through 64 | Built in for minion, mining LuckyBlock and pet LuckyBlock counts |
| Leaderboard placeholders | Positions 1 through 10 | Built in |
| Leaderboard cache | 30 seconds | Built in |

## Common input errors

| Message or symptom | Likely cause |
| --- | --- |
| Usage line printed | Missing or invalid arguments; the command prints its own syntax line. |
| `Player not found` | The account does not exist, is offline while the command requires an online player, or the name was mistyped. |
| `Invalid amount` | A balance command received zero, a negative number, a non-number or an infinite value. |
| `In-game players only` | The command was run from console; most menus and player commands need a player. |
| `No permission` | Missing `jpprison.admin`, `jpprison.user` or a data permission such as `jpprison.pet.<id>`. |
| `That feature is disabled` | The feature flag is off in `config.yml`; enable it and run `/jpprison reload`. |
| Unknown id error | The economy, enchant, shard, rune, bomb, drill, minion, robot, crate or LuckyBlock is not defined by its file, or the file failed to load and the console shows the reason. |
| Transfer blocked | The economy has `allow-transfers: false`, or another plugin canceled the balance change. |

<div class="cards" markdown>
- [**Player commands**](player.md)

    The menu commands and the player-facing counterparts of these inputs.

- [**Admin commands**](admin.md)

    Where boost durations, multipliers and balance amounts are entered.

- [**Item deliveries**](items.md)

    The give commands whose counts, ids and player arguments follow these rules.
</div>
