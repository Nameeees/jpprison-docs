---
description: JPPrison player placeholders — mined blocks, pickaxe level, XP, progress, theme, prestige, momentum, XP boost and autosell.
icon: pickaxe
filter: true
---

# Player & pickaxe

These placeholders describe one player: how much they mined, how their pickaxe is progressing, and the temporary and permanent multipliers around them. They all need a player context, and every value is read live when the placeholder is requested.

## Mining and pickaxe

| Placeholder | Description |
| --- | --- |
| `%jpprison_blocks_mined%` | Total blocks mined, exact. |
| `%jpprison_blocks_mined_formatted%` | Total blocks mined, abbreviated (`15234` becomes `15.2K`). |
| `%jpprison_pickaxe_level%` | Current pickaxe level (`27`). |
| `%jpprison_pickaxe_xp%` | Current pickaxe XP, exact. |
| `%jpprison_pickaxe_xp_formatted%` | Pickaxe XP, abbreviated. |
| `%jpprison_pickaxe_xp_needed%` | Total XP threshold for the next level, exact. It is the target, not the remaining amount: subtract `pickaxe_xp` to get the remainder. |
| `%jpprison_pickaxe_xp_needed_formatted%` | The same threshold, abbreviated. |
| `%jpprison_pickaxe_progress%` | Progress bar toward the next level, built from `pickaxe.progress-bar.length`, `filled` and `empty` plus the player's theme colors. It shows a full bar at the level cap. |
| `%jpprison_pickaxe_progress_percent%` | Progress percentage with the percent sign (`63%`), or `100%` at the level cap. |
| `%jpprison_pickaxe_color%` | Stored id of the pickaxe theme (`default`, `red`). |
| `%jpprison_pickaxe_color_name%` | Visible theme name with its color codes translated to colors. |
| `%jpprison_pickaxe_prestige%` | Global pickaxe prestige level. |

The bar and its percentage both respect the cap: with `pickaxe.max-level` set and reached, the bar is full and the percentage is `100%`.

## Momentum

| Placeholder | Description |
| --- | --- |
| `%jpprison_momentum_multiplier%` | Current combo multiplier with the `x` prefix (`x2.50`). Reading it does not extend the combo. |
| `%jpprison_momentum_multiplier_raw%` | The same value without the `x` (`2.50`), handy for calculations in other plugins. |
| `%jpprison_momentum_active%` | `true` while the combo is alive, `false` after it expires. |

## XP boost

| Placeholder | Description |
| --- | --- |
| `%jpprison_xpboost_multiplier%` | Current pickaxe XP boost multiplier with the `x` prefix; `x1.00` when no boost is active. |
| `%jpprison_xpboost_remaining%` | Remaining boost time in whole minutes. |
| `%jpprison_xpboost_active%` | `true` only while the boost pays above x1; use it to hide the line when there is no boost. |

## Autosell

| Placeholder | Description |
| --- | --- |
| `%jpprison_autosell%` | `true` when the player has `/autosell` on, `false` when it is off. |

## Example

```text
&7Blocks: &f%jpprison_blocks_mined_formatted% (#%jpprison_top_blocks%)
&7Level: &d%jpprison_pickaxe_level% &8(%jpprison_pickaxe_progress_percent%)
%jpprison_pickaxe_progress%
&7Combo: &e%jpprison_momentum_multiplier% &8(active: %jpprison_momentum_active%)
&7XP Boost: &b%jpprison_xpboost_multiplier% &8(%jpprison_xpboost_remaining% min)
&7Auto-sell: &f%jpprison_autosell%
```

<div class="cards" markdown>
- [**Overview**](index.md)

    Expansion syntax, value formats and the other variable groups.

- [**Economies & enchants**](economies.md)

    Balances and the per-enchant variables that follow the pickaxe.

- [**Pickaxe & enchants**](../../guides/pickaxe.md)

    How levels, XP, theme colors and prestige are earned.
</div>
