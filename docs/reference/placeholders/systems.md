---
description: Placeholders for JPPrison systems — boost armors, the autominer clone, the minion crew and robots, including per-id and per-economy robot values.
icon: layers
filter: true
---

# Systems

These placeholders expose the state of the player's boost armors, autominer clone, minion crew and robot fleet. Minion and robot ids come from their own files; write them exactly as defined there.

## Boost armors

| Placeholder | Description |
| --- | --- |
| `%jpprison_armor%` | Id of the equipped armor set, empty when none is equipped. |
| `%jpprison_armor_name%` | Visible set name without color codes; empty when none. |
| `%jpprison_armor_level%` | Level of the equipped set; `0` when none. |
| `%jpprison_armor_count%` | How many sets the player has unlocked. |

## Autominer

| Placeholder | Description |
| --- | --- |
| `%jpprison_autominer_active%` | `true` while the clone is mining, `false` when it is stopped. |
| `%jpprison_autominer_time%` | Stored time formatted with days, hours, minutes and seconds (`1h 2m`, `45s`, `0s`). |
| `%jpprison_autominer_time_seconds%` | The same stored time as an exact number of seconds. |

## Minions

| Placeholder | Description |
| --- | --- |
| `%jpprison_minions_active%` | How many of the player's minions are currently out mining. |

For each minion id (`zombie`, `pigman`, `villager`):

| Placeholder | Description |
| --- | --- |
| `%jpprison_minion_active_<id>%` | `true` while that minion is out, `false` while it is stored. |
| `%jpprison_minion_time_<id>%` | That minion's stored time, formatted (`30m`, `45s`). |
| `%jpprison_minion_time_seconds_<id>%` | That minion's stored time in exact seconds. |

Example:

```text
&7Minions out: &f%jpprison_minions_active%
&7Zombie: &f%jpprison_minion_time_zombie% &8(out: %jpprison_minion_active_zombie%)
```

## Robots

| Placeholder | Description |
| --- | --- |
| `%jpprison_robots_owned%` | How many robots the player owns. |
| `%jpprison_robots_ready%` | How many owned robots have something stored to collect. |

For each robot id (`gem-bot`, `hybrid-bot`, `money-bot`, `token-bot`), the variables without an economy suffix read the robot's first payout:

| Placeholder | Description |
| --- | --- |
| `%jpprison_robot_owned_<id>%` | `true` when the player owns that robot. |
| `%jpprison_robot_stored_<id>%` | Stored amount of the first payout, abbreviated. |
| `%jpprison_robot_cap_<id>%` | Storage cap of the first payout, level-scaled and abbreviated; `0` means no cap. |
| `%jpprison_robot_rate_<id>%` | Production per second of the first payout with the level bonus applied, abbreviated. |
| `%jpprison_robot_economy_<id>%` | Id of the first economy the robot pays. |
| `%jpprison_robot_level_<id>%` | Current robot level, starting at 1. |
| `%jpprison_robot_xp_<id>%` | XP inside the current level, abbreviated. |
| `%jpprison_robot_xp_needed_<id>%` | XP needed for the next level, exact; `0` at the cap. |
| `%jpprison_robot_max_level_<id>%` | Level cap of that robot. |
| `%jpprison_robot_bonus_<id>%` | Income bonus per level as a raw percentage number (`10` means +10%); add the percent sign in your text. |

A robot that pays several economies exposes one value per payout by appending the economy id:

| Placeholder | Description |
| --- | --- |
| `%jpprison_robot_stored_<id>_<economy>%` | Stored amount of that economy, abbreviated. |
| `%jpprison_robot_rate_<id>_<economy>%` | Production per second of that economy with the level bonus, abbreviated. |
| `%jpprison_robot_cap_<id>_<economy>%` | Storage cap of that economy, abbreviated. |

Examples:

```text
&7Robots: &f%jpprison_robots_owned% &8(&e%jpprison_robots_ready% ready&8)
&7Token Bot: &f%jpprison_robot_stored_token-bot% / %jpprison_robot_cap_token-bot%
&7Token Bot Lv.%jpprison_robot_level_token-bot% (+%jpprison_robot_bonus_token-bot%%)
&7Hybrid Bot: &f%jpprison_robot_stored_hybrid-bot_tokens% tokens, %jpprison_robot_stored_hybrid-bot_gems% gems
```

## Bundled ids

- **Minions** (`minions/*.yml`) — `zombie`, `pigman` and `villager`.
- **Robots** (`robots/*.yml`) — `gem-bot`, `hybrid-bot`, `money-bot` and `token-bot`. `hybrid-bot` pays several economies, so it uses the per-economy variables.

<div class="cards" markdown>
- [**Overview**](index.md)

    Expansion syntax, value formats and the other variable groups.

- [**Leaderboards & quests**](tops.md)

    Your rank, the server top 10s and quest progress.

- [**Robots**](../../guides/robots.md)

    How robots accrue, level up and are collected.
</div>
