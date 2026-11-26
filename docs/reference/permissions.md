---
description: Every permission node JPPrison declares or reads from its YAML files, with defaults and the commands each node gates.
filter: true
icon: key
---

# Permissions

JPPrison keeps permissions simple: one node for everything a player can run and one node for everything an admin can run, with a handful of optional gates that live in the YAML files themselves.

This page is the lookup reference. The first tables cover the nodes declared in `plugin.yml`; later sections cover data-driven gates and the feature flags that are often mistaken for permissions.

## Declared permissions

These are the only nodes registered in `plugin.yml`, so they appear in `/permissions` and in your permission manager's node list.

| Permission | Default | Grants |
|---|---|---|
| `jpprison.user` | `true` | Every player command, including `/prison`, `/autosell`, `/sell`, `/sellall`, `/blockstop`, `/xptop`, `/pets`, `/armor`, `/autominer`, `/minion`, `/robots`, `/luckyblocks`, `/earn`, `/stats`, `/quests`, `/boosts` and `/<economy>` balance, pay and top. |
| `jpprison.admin` | op | The whole `/jpprison` command, `/xpboost`, `/guide`, every item give shortcut, `/pets give`, `/pets luckyblock give` and `check`, `/<economy> give` and `remove`, the economy boost form and `/<economy> <player or global> <mult> <time>`. |
| `jpprison.pickaxe.noconfirm` | `false` | Skips the double-Q confirmation when dropping the pickaxe. Off by default, even for operators: grant it explicitly to the players you trust. |

## Player commands

Players do not need extra nodes beyond `jpprison.user`. The table lists the command groups it covers; the player command reference has the full syntax.

| Command | Permission | What it does |
|---|---|---|
| `/prison` | `jpprison.user` | Player help, balance summary and global prestige. |
| `/autosell` (`/as`) | `jpprison.user` | Toggles automatic selling. |
| `/sell`, `/sellall` (`/sa`) | `jpprison.user` | Sells the held item or the whole inventory. |
| `/<economy>` | `jpprison.user` | Balance, `pay` and `top` for any loaded economy, plus `/tokens` and `/gems`. |
| `/blockstop`, `/xptop` | `jpprison.user` | Top-10 blocks mined and pickaxe XP leaderboards. |
| `/pets` | `jpprison.user` | Opens the pet picker; individual pets may still ask for their own permission. |
| `/armor`, `/autominer`, `/minion`, `/robots` | `jpprison.user` | Open their respective menus. |
| `/luckyblocks` (`/lb`) | `jpprison.user` | Opens the LuckyBlock collection. |
| `/earn`, `/stats`, `/quests`, `/boosts` | `jpprison.user` | Earnings dashboard, profile card, quest board and multiplier totals. |

## Admin commands

Everything below also requires the system to be enabled in `features:`; a permission cannot bypass a disabled feature.

| Command | Permission | What it does |
|---|---|---|
| `/jpprison` (`/jp`) | `jpprison.admin` | `help`, `reload`, `backup`, `announce`, `balance`, `prestige`, `xp`, `boost`, `economy`, `reset` and every long-form item give. |
| `/xpboost` | `jpprison.admin` | Temporary pickaxe XP boost. |
| `/guide` (`/features`) | `jpprison.admin` | In-game developer reference hub. |
| `/<economy> give`, `/<economy> remove` | `jpprison.user` command node plus `jpprison.admin` inside the handler | Grant or remove balance. |
| `/<economy> <player or global> <multiplier> <time>` | `jpprison.user` command node plus `jpprison.admin` inside the handler | Temporary economy boost. |
| `/orb`, `/remnant`, `/shard`, `/rune` (+ plurals) | `jpprison.admin` | Direct boost item deliveries. |
| `/pets give`, `/pets luckyblock give`, `/pets luckyblock check` | `jpprison.admin` | Pet unlock items, pet LuckyBlocks and their diagnostic. |

## Data-driven gates

These nodes are not declared in `plugin.yml`. They are read from YAML fields, so your permission manager will not list them automatically; write them into a group by hand in LuckPerms, GroupManager or whatever you use. An empty or missing value removes the gate.

| Gate | Where it is set | Default |
|---|---|---|
| Equipping a specific pet | `pets.yml` -> `pets.<id>.permission` | One node per pet (see below); unlock items bypass it. |
| Pet armor customization | `menus/pet-armor.yml` -> `permission` | `jpprison.pet.armor`; empty means anyone can open it. |
| Opening a specific crate | `crates/<id>.yml` -> `permission` | Empty in all bundled crates, so anyone can open them. The admin give is never gated. |

### Pet permissions

The bundled pets ask for these nodes when equipped. `boomber` is the starter pet and has no permission, so every player can summon it.

| Pet | Permission |
|---|---|
| `rotty` | `jpprison.pet.rotty` |
| `bonez` | `jpprison.pet.bonez` |
| `voidwalker` | `jpprison.pet.voidwalker` |
| `ember` | `jpprison.pet.ember` |
| `webby` | `jpprison.pet.webby` |
| `specter` | `jpprison.pet.specter` |
| `hexa` | `jpprison.pet.hexa` |
| `grumble` | `jpprison.pet.grumble` |
| `venom` | `jpprison.pet.venom` |
| `oinker` | `jpprison.pet.oinker` |
| `purrito` | `jpprison.pet.purrito` |
| `boing` | `jpprison.pet.boing` |

A pet's unlock item, given with `/pets give`, works regardless of the node: once unlocked, the pet stays unlocked. Deleting the permission value from the pet's entry makes it free to equip for everyone.

## Permissions vs feature flags

Feature flags are not permissions. A permission grants a player access to a command; a `features.*` flag decides whether the system exists at all. When a flag is `false`, its commands are rejected even for a player with `jpprison.admin`, its menus will not open and its listeners ignore item uses.

That split is deliberate: use permissions to decide who may do something, and feature flags to switch entire modules off for the server. There are no per-economy, per-enchant or per-command nodes; fine-grained control is done with the feature flags.

## Good to know

!!! note "Defaults do what they say"
    `jpprison.user` defaults to `true`, so brand-new players can use every player command without setup. `jpprison.admin` defaults to op. `jpprison.pickaxe.noconfirm` defaults to `false` and is not granted to operators automatically.

!!! tip "Tab-complete follows the node"
    The command's own permission gates its suggestions, so a player without `jpprison.admin` will not see admin subcommands or item ids in tab-complete either.

!!! warning "Undeclared nodes are not in the panel"
    `jpprison.pet.<id>`, `jpprison.pet.armor` and crate permissions only exist where you write them. If a pet cannot be equipped, check the pet's `permission:` value before looking at the permission manager's generated list.

## Related

<div class="cards" markdown>
- [**Player commands**](../reference/commands/player.md)

    Syntax, aliases and errors for every command behind `jpprison.user`.

- [**Admin commands**](../reference/commands/admin.md)

    The `jpprison.admin` surface, string by string.

- [**Configuration**](../start/configuration.md)

    Feature flags, the master switches that work alongside permissions.
</div>