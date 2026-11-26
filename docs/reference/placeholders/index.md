---
description: The PlaceholderAPI expansion JPPrison ships — syntax, exact versus shortened values, and every variable group with its own page.
icon: code
filter: true
---

# Placeholders

JPPrison registers a PlaceholderAPI expansion with the identifier `jpprison`, so any plugin that reads placeholders — scoreboards, chat, tablists, holograms — can display balances, pickaxe progress, enchant levels, leaderboards and more. This overview explains the syntax and the value formats; the four pages below list every variable.

## The expansion

| Property | Value |
| --- | --- |
| Identifier | `jpprison` |
| Syntax | `%jpprison_<variable>%` |
| Required plugin | PlaceholderAPI, a soft dependency |
| Without PlaceholderAPI | The placeholders are not replaced and appear as literal text |
| Unknown variable or missing player | Empty string |
| Access | Read-only; no placeholder changes game state |

The expansion registers when JPPrison enables and persists across PlaceholderAPI reloads. The part between `%jpprison_` and the closing `%` is the variable name from the reference pages, such as `blocks_mined` or `pickaxe_level`:

```text
%jpprison_blocks_mined%
%jpprison_pickaxe_level%
%jpprison_tokens%
```

## Value formats

| Ending | What you get | Example |
| --- | --- | --- |
| none | The exact value | `%jpprison_blocks_mined%` returns `15234` |
| `_formatted` | Short form with `K`, `M`, `B`, `T`, `Q` or `QQ` suffixes | `%jpprison_blocks_mined_formatted%` returns `15.2K` |
| `_raw` | Abbreviated balance without the economy symbol | `%jpprison_tokens_raw%` |
| economy | Symbol and decimals from `economies/<id>.yml` | `%jpprison_tokens%` |
| boolean | `true` or `false` | `%jpprison_autosell%` |
| multiplier | Two decimals with an `x` prefix | `%jpprison_momentum_multiplier%` returns `x2.50` |
| chance | One decimal, without a percent sign | `%jpprison_lucky_chance%` returns `12.5` |

Add the percent sign yourself when you print a chance (`%jpprison_lucky_chance%%`). Abbreviated values are display-only; balances and counters keep full precision. For the abbreviation rules see [Formats & limits](../commands/formats.md).

## Where to use them

Placeholders work in any plugin that parses PlaceholderAPI text: scoreboards such as FeatherBoard or TAB, chat format plugins, holograms such as DecentHolograms or HolographicDisplays, menus, MOTD and tablists. A tablist example:

```yaml title="TAB"
header:
  - "&d&lJPPRISON"
  - "&7Tokens: &b%jpprison_tokens% &8| &7Gems: &a%jpprison_gems%"
footer:
  - "&7Blocks #%jpprison_top_blocks% | Combo %jpprison_momentum_multiplier%"
```

A scoreboard block:

```text
&7Blocks: &f%jpprison_blocks_mined_formatted% (#%jpprison_top_blocks%)
&7Level: &d%jpprison_pickaxe_level% &8(%jpprison_pickaxe_progress_percent%)
%jpprison_pickaxe_progress%
&bTokens: &f%jpprison_tokens%
&bRobots: &f%jpprison_robots_owned% &8(&e%jpprison_robots_ready% ready&8)
```

## Variable groups

| Group | What it covers | Page |
| --- | --- | --- |
| Player & pickaxe | Mined blocks, pickaxe level, XP and progress, theme, prestige, momentum, XP boost and autosell. | [Player & pickaxe](player.md) |
| Economies & enchants | Every economy, Vault money, every enchant and the enchant counters. | [Economies & enchants](economies.md) |
| Systems | Boost armors, autominer, minions and robots. | [Systems](systems.md) |
| Leaderboards & quests | Your rank, the server top 10s and quest progress. | [Leaderboards & quests](tops.md) |

## Good to know

!!! warning "A placeholder that does not resolve"
    If it appears exactly as written, PlaceholderAPI is not installed or the variable is misspelled. If it resolves to an empty string, the id does not exist, the player context is missing, or a leaderboard position is out of range.

- **Every variable needs a player context.** Rank and leaderboard values read the database, so the player they describe does not need to be online, but the plugin that parses the placeholder must supply a player. A hologram with no player context gets an empty string.
- **Tops are cached.** Server leaderboard placeholders refresh every 30 seconds, so a new score can take half a minute to show.
- **Nothing is written.** Reading a placeholder never changes balances, counters, combos or boost timers.

<div class="cards" markdown>
- [**Player & pickaxe**](player.md)

    Mined blocks, pickaxe level, XP, progress, theme, prestige, momentum and boosts.

- [**Economies & enchants**](economies.md)

    Every economy balance, Vault money, every enchant and the enchant counters.

- [**Systems**](systems.md)

    Boost armors, the autominer, minions and robots.

- [**Leaderboards & quests**](tops.md)

    Your rank, the server top 10s and quest progress.
</div>
