---
description: Placeholders for every JPPrison economy, Vault money and every enchant — balances, symbols, boost flags, levels, chances, costs and counters.
icon: coins
filter: true
---

# Economies & enchants

JPPrison builds economy and enchant placeholders from your data files: every `economies/*.yml` and every `enchants/*.yml` automatically exposes its own set, so a new currency or enchant needs no extra configuration. This page lists the variables; write each id exactly as it appears in the file.

## Economy balances

For each economy id (`tokens`, `gems`, `money`, `keys` and so on) these six variables exist:

| Placeholder | Description |
| --- | --- |
| `%jpprison_<economy>%` | Formatted balance: the economy's `format-string` with its `symbol` and `decimals`. |
| `%jpprison_<economy>_formatted%` | Exact alias of the previous variable. |
| `%jpprison_<economy>_raw%` | Abbreviated balance without the symbol (`1.25M`). |
| `%jpprison_<economy>_symbol%` | The `symbol` field from the economy file. |
| `%jpprison_<economy>_name%` | The `name` field from the economy file. |
| `%jpprison_<economy>_boost_active%` | `true` while that economy's timed boost pays above x1 for this player; otherwise `false`. |

Examples with `tokens` and a custom `keys` economy:

```text
Tokens: %jpprison_tokens% (%jpprison_tokens_raw%)
Keys: %jpprison_keys% | Active boost: %jpprison_keys_boost_active%
```

The bundled economies are `tokens` and `gems`; `money` is backed by Vault when a provider is installed and falls back to a local database economy otherwise. The boost flag is driven by `/tokens boost` or by the legacy `/tokens <player> <mult> <time>` spelling.

## Vault money

| Placeholder | Description |
| --- | --- |
| `%jpprison_vault_name%` | Name of the Vault currency, or `Money` when Vault is not installed. |
| `%jpprison_vault_money%` | Formatted Vault balance; `0` when Vault is not installed. |
| `%jpprison_vault_money_formatted%` | Exact alias of `vault_money`. |
| `%jpprison_vault_money_raw%` | Abbreviated Vault balance; `0` when Vault is not installed. |

When a Vault provider is active the `money` economy is registered as the Vault-backed one, so `%jpprison_money%` and `%jpprison_vault_money%` show the same balance. Without Vault, a local database-backed `money` economy is available under the name from `economy.vault-name`.

## Enchant variables

For each enchant id (`fortune`, `efficiency`, `token-finder` and so on) these twelve variables exist:

| Placeholder | Description |
| --- | --- |
| `%jpprison_<enchant>_level%` | Player's level of that enchant; `0` means it was never purchased. |
| `%jpprison_<enchant>_max_level%` | Base max level from the enchant file, without prestige. |
| `%jpprison_<enchant>_effective_max_level%` | Real max level including the prestige bonus. |
| `%jpprison_<enchant>_prestige%` | Prestige level of that enchant. |
| `%jpprison_<enchant>_activations%` | How many times the enchant has activated. |
| `%jpprison_<enchant>_disabled%` | `true` when the player turned the enchant off. |
| `%jpprison_<enchant>_virtual%` | `true` when the enchant is in virtual mode and does not break blocks. |
| `%jpprison_<enchant>_muted%` | `true` when the player muted its chat messages. |
| `%jpprison_<enchant>_chance%` | Real activation chance at the current level with prestige: one decimal and no percent sign (`12.5`). |
| `%jpprison_<enchant>_next_cost%` | Cost of the next level, exact, with any active upgrade-cost discount applied; `0` at max level. |
| `%jpprison_<enchant>_next_cost_formatted%` | The same cost, abbreviated. |
| `%jpprison_<enchant>_upgrade_economy%` | Economy id used to buy the next level (`upgrade-economy` in the enchant file). |

Examples:

```text
Fortune: %jpprison_fortune_level%/%jpprison_fortune_max_level% (real max %jpprison_fortune_effective_max_level%)
Explosive chance: %jpprison_explosive_chance%% | prestige %jpprison_explosive_prestige%
Next Lucky level: %jpprison_lucky_next_cost_formatted% %jpprison_lucky_upgrade_economy%
Token Finder disabled: %jpprison_token-finder_disabled%
```

## Enchant counters

| Placeholder | Description |
| --- | --- |
| `%jpprison_enchant_count%` | How many enchants the player has above level 0. |
| `%jpprison_total_levels%` | Sum of every enchant level. |
| `%jpprison_maxed_count%` | How many enchants are at their base max level. |

## Bundled ids and naming

- **Economies** — `tokens` and `gems`; `money` is backed by Vault when available.
- **Enchants** — `efficiency`, `fortune`, `speed`, `haste`, `night-vision`, `jump`, `token-finder`, `gem-finder`, `xp-finder`, `lucky`, `greed`, `greed-money`, `overflow`, `blessed`, `key-finder`, `key-all`, `token-merchant`, `explosive`, `jackhammer`, `layer`, `nuke`, `thunder`, `meteor`, `cross`, `solar`, `frost-nova`, `geyser`, `soul-spiral`, `comet`, `volcano`, `blackhole`, `aurora`, `sandstorm`, `apocalypse` and `momentum`.

Write each id exactly as it is defined in its file: the hyphen is part of the name (`%jpprison_token-finder_level%` works, `%jpprison_token_finder_level%` does not). Economy ids are normalized to lowercase, so use the lowercase id in placeholders.

<div class="cards" markdown>
- [**Overview**](index.md)

    Expansion syntax, value formats and the other variable groups.

- [**Player & pickaxe**](player.md)

    The pickaxe stats these economy rewards are spent on.

- [**Pickaxe & enchants**](../../guides/pickaxe.md)

    How enchant levels, prestige and upgrades work.
</div>
