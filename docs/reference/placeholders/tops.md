---
description: Placeholders for your rank, the server top 10 leaderboards and quest progress — offline-aware positions with a 30 second cache.
icon: trophy
filter: true
---

# Leaderboards & quests

These placeholders read the stored leaderboard positions and the quest board. Ranks and server tops are computed from the database, so the players they describe do not need to be online; quest values are per player and reset with their period.

## Your rank

| Placeholder | Description |
| --- | --- |
| `%jpprison_top_blocks%` | Your position in blocks mined, starting at 1. |
| `%jpprison_top_xp%` | Your position in pickaxe XP. |
| `%jpprison_top_<economy>%` | Your position in that economy (`top_tokens`, `top_gems`, `top_keys` and so on). |

A player with no stored data still gets a position, and offline players are included in the ranking.

## Server leaderboards

The pattern is `%jpprison_top_<what>_<position>_name%` and `%jpprison_top_<what>_<position>_value%`:

| Placeholder | Description |
| --- | --- |
| `%jpprison_top_<what>_<n>_name%` | Name of the player at position `<n>`, or the raw UUID when no name can be resolved. |
| `%jpprison_top_<what>_<n>_value%` | Formatted value at that position: abbreviated for `blocks` and `xp`, economy-formatted for an economy id. |

- `<what>` is `blocks`, `xp` or an economy id (`tokens`, `gems`, `money`, `keys` and so on).
- `<n>` is 1 through 10; any other position returns an empty string.
- An empty leaderboard, an unknown `<what>` or a position past the last entry returns an empty string.
- Values refresh every 30 seconds, so a new score can take half a minute to appear.

Scoreboard lines for the top 5 tokens:

```text
&6&lTOP TOKENS
&e#1 &f%jpprison_top_tokens_1_name% &7- &b%jpprison_top_tokens_1_value%
&e#2 &f%jpprison_top_tokens_2_name% &7- &b%jpprison_top_tokens_2_value%
&e#3 &f%jpprison_top_tokens_3_name% &7- &b%jpprison_top_tokens_3_value%
&e#4 &f%jpprison_top_tokens_4_name% &7- &b%jpprison_top_tokens_4_value%
&e#5 &f%jpprison_top_tokens_5_name% &7- &b%jpprison_top_tokens_5_value%
```

And a rank line for a player:

```text
&7You are &e#%jpprison_top_blocks% &7in blocks and &e#%jpprison_top_tokens% &7in tokens.
```

## Quests

For each quest id from `quests.yml` (`daily-miner`, `daily-diamonds`, `daily-income`, `daily-robots`, `weekly-marathon`, `weekly-prestige` and `weekly-crates`):

| Placeholder | Description |
| --- | --- |
| `%jpprison_quest_<id>_progress%` | Current progress, abbreviated (`640`, `12.5K`). |
| `%jpprison_quest_<id>_goal%` | The quest goal, abbreviated. |
| `%jpprison_quest_<id>_claimable%` | `true` when the quest is complete and not claimed, so it should be claimed now. |
| `%jpprison_quest_<id>_claimed%` | `true` when the player already claimed this period's reward. |

- Progress resets by itself when the daily or weekly period changes, and unclaimed progress is lost with the period.
- Quest ids keep their hyphens: `daily-miner` is written exactly like that.
- The reward is claimed from the `/quests` board, not from the placeholder.

```text
&aDaily: &f%jpprison_quest_daily-miner_progress%/%jpprison_quest_daily-miner_goal%
&6Claimable: &f%jpprison_quest_daily-miner_claimable%
```

<div class="cards" markdown>
- [**Overview**](index.md)

    Expansion syntax, value formats and the other variable groups.

- [**Systems**](systems.md)

    Armor, autominer, minion and robot placeholders.

- [**Quests, stats & earnings**](../../guides/progression.md)

    How the quest board, the profile card and the earnings dashboard work.
</div>
