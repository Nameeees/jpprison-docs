---
description: The rules behind every JPPrison system — data files and reloads, the WorldGuard reward gate, the shared payout table, currencies and feature flags.
icon: book
---

# Core concepts

Almost every part of JPPrison is a YAML file you can edit while the server runs, and a small set of rules decides when a player gets paid. These are the ideas every other page builds on.

<div class="glance" markdown>
- **Configuration** — YAML files under `plugins/JPPrison/`
- **Apply changes** — `/jpprison reload`
- **Reward gate** — the `jpprison-enchants` WorldGuard flag
- **Payout table** — `autosell.yml`
</div>

## Data files, not code

JPPrison is data-driven by design. An enchant, an economy, a robot, a crate, a minion or a drill type is one YAML file in its own folder; the bundled examples are copied on first start and can be edited, renamed or extended without recompiling.

- **One file per thing** — `enchants/meteor.yml`, `economies/tokens.yml`, `robots/token-bot.yml`, `crates/legendary.yml`.
- **Documented keys** — shipped files carry an inline comment for every section and key.
- **Reloadable** — `/jpprison reload` re-reads files from disk. A restart is only needed for startup-only switches or after replacing the jar.
- **Loud on mistakes** — invalid menu definitions and unknown ids are logged in the console; features that read an unknown id fail open instead of crashing the server.

## The reward gate

Mining rewards are gated by a custom WorldGuard flag, `jpprison-enchants`. Economy rewards, pickaxe XP, pet and armor XP, block counters and autosell all happen only where the flag is **defined**:

| Flag state | What happens |
|---|---|
| `allow` | Rewards pay normally. |
| `deny` | No rewards; blocks still break. |
| Undefined or outside any region | No economy rewards and no autosell; blocks drop into the inventory. |
| No WorldGuard installed | There are no regions to enforce, so everything works everywhere. |

The same gate covers bombs, drills, the clone miner, minions and loot chests. Zones in `zones.yml` refine the rule per region: they can disable specific enchants or features and multiply reward, sell and XP payouts. See [Regions, zones & protection](../guides/worldguard.md).

## The payout table

`autosell.yml` is the single source of truth for what a block is worth: `sell` (the autosell currency), `xp` (pickaxe XP) and `rewards` per economy with an optional `chance` and a `min`/`max` roll. Blocks that are not listed fall back to `defaults.price` and `defaults.xp`.

Every mining source pays from this one table: the pickaxe, break-type enchant sweeps, bombs, drills, the autominer and minions. Tune the table once and the whole server's economy moves with it.

## Currencies are economies

Each file in `economies/` defines one currency: `id`, `name`, `symbol`, `color`, `decimals` and flags such as `allow-transfers`. Two are bundled (`tokens` and `gems`), and `money` comes from Vault or from a local database-backed fallback when Vault is absent.

Every economy automatically gets its own command: `/tokens` shows a balance, `/tokens pay <player> <amount>` sends money, `/tokens top` shows the leaderboard, and admins use `/tokens give` or `/tokens remove`. A new id becomes a new command on the next reload. See [Economies](../guides/economies.md).

## The pickaxe is the progression spine

Players earn pickaxe XP by mining, and each pickaxe level unlocks enchantments through their `required-pickaxe-level`. Enchants are bought with an economy, have their own max level and can be prestiged individually. Global prestige resets pickaxe XP only; it never touches enchant levels or balances.

Levels, balances, stats and toggles persist in `data.db`. That is why backups include the database: it is the save file of your players.

## Feature flags

`features:` in `config.yml` holds one master switch per module, 28 in this release, all default `true`. A missing key counts as on, so older files keep working after an update.

Turning a switch off means "no new effect": its commands refuse, its menus will not open, its listeners ignore uses and its procs stop. Nothing is deleted, and in-flight state finishes naturally or goes neutral. Flip a flag and run `/jpprison reload`. See [Configuration](configuration.md#feature-flags).

## Chat and menus are separate

`messages.yml` is chat only. Menu titles, button names and item lore live in the `menus/` files, together with the layouts. Both are reloadable, so you can rename a menu without touching a message and edit a message without touching a menu.

## Reloads and migrations

`/jpprison reload` runs the same migrations as startup before re-reading the files, so an updated file is live on the same reload. Every data file has a `config-version`; migrations only touch keys that changed, move your values when a key is renamed and keep your comments.

A few switches are read once at startup (bStats is the usual example). If a change does not show up after a reload, restart. The whole flow is covered in [Updating & migrations](updating.md).

## Related

<div class="cards" markdown>
- [**Configuration**](configuration.md)

    The file map, every feature flag and what a reload applies.

- [**Updating & migrations**](updating.md)

    Jar swaps, automatic config migrations and backups.

- [**All systems**](../guides/index.md)

    One guide per system, written for admins and players.
</div>
