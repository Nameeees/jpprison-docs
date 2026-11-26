---
description: Run Tokens, Gems, money and any currency you invent — economy files, per-economy commands, payments, top lists, display formatting and the Vault bridge.
icon: coins
---

# Economies

JPPrison does not stop at money: every currency on the server is a first-class economy with its own balance, command, formatting and leaderboard. Players earn them by mining, and admins define them in one small YAML file.

<div class="glance" markdown>
- **Config files** — one file per currency in `economies/`
- **Commands** — `/<id>` for balance, pay and top
- **Bundled** — `tokens`, `gems` and `money` (Vault-backed, or a built-in fallback)
- **Reload** — `/jpprison reload`
- **Create in game** — `/jpprison economy`
</div>

## What players get

- **A balance per currency** — `/tokens`, `/gems`, `/keys` and so on, each with its own symbol and decimal display.
- **Payments** — `/<id> pay <player> <amount>` sends a balance to another player, online or offline, when the currency allows transfers.
- **Leaderboards** — `/<id> top` shows the top 10 for that currency, offline players included.
- **Mining income** — block rewards configured in `autosell.yml` are deposited automatically, then multiplied by boosts and enchant multipliers.
- **One overview** — `/prison balance` lists every balance with an estimated hourly income and the cheapest enchant upgrades; `/stats` shows the same balances on a profile card and `/earn` shows where the income came from.
- **Timed boosts** — admins can run a multiplier on any currency for one player or the whole server, and players see it in `/boosts`.

## How it works

### One file per currency

Every `.yml` file in `economies/` defines one currency. The folder is read at startup and on every `/jpprison reload`; ids are normalized to lowercase, so `Tokens` and `tokens` are the same economy.

Two currencies are bundled: `tokens` (transfers allowed) and `gems` (transfers off by default). Their files are the templates for any new currency.

### The money economy

`money` is special because it is the default Vault bridge target:

- **With Vault installed**, `money` is the Vault balance: earned money lands in the Vault economy other plugins already use.
- **Without Vault**, a local database-backed `money` economy is created automatically, named from `economy.vault-name`.
- **`economy.vault-currency`** chooses which economy is exposed to Vault-based shop plugins, so a shop can charge tokens instead. `none` disables the bridge. Vault can only hold one currency, so the rest stay available through the API and placeholders.

### Commands and payouts

A new economy id gets its own command automatically on the next reload. The base command shows the player's balance; `pay`, `top`, `give`, `remove` and `boost` are subcommands of the same command.

Deposits come from everything that pays through the economy API: mining rewards, autosell payouts, robots and plugin integrations. Timed currency boosts multiply deposits, while admin `give` and `pay` transfers are raw and unboosted. Before every balance write, a cancellable `BalanceChangeEvent` is fired, so another plugin can veto or adjust a transaction; the developer-facing details are in [Economy API](../developer/economy-api.md).

Top lists are read straight from the database, which is why offline players keep their rank.

### Display formatting

The `format-string` controls how a balance is printed, with `%symbol%`, `%amount%` and `%name%` placeholders. `color` is the chat color of the currency name on reward lines, and `decimals` is display-only: storage keeps full precision, so `pay` and `give` can use decimals even on a whole-number currency.

## Configure it

<div class="split" markdown>
<div class="split__text" markdown>
### A currency in ten lines

Copy the file, change the `id` and display values, reload, and the new `/<id>` command exists. `starting-balance` is what a new player starts with; `max-balance: 0` means no cap.
</div>
<div class="split__code" markdown>
```yaml title="economies/tokens.yml"
config-version: 1
id: tokens
name: "Tokens"
symbol: "⛃"
color: "&d"
decimals: 0
starting-balance: 0.0
max-balance: 0.0
format-string: "%symbol%%amount%"
allow-transfers: true
```
</div>
</div>

| Key | What it does |
|---|---|
| `id` | Unique id. It becomes the `/<id>` command and is used by rewards, placeholders and the API. |
| `name` | Display name in balances, menus and messages. |
| `symbol` | Prefix or suffix glyph printed by the format string. |
| `color` | Chat color code used for the economy name on reward lines. |
| `decimals` | Maximum decimals shown; 0 shows whole numbers. Display-only. |
| `starting-balance` | Balance a player starts with the first time it is read. |
| `max-balance` | Maximum balance; 0 means uncapped. Deposits clamp to it. |
| `format-string` | Balance format with `%symbol%`, `%amount%` and `%name%`. |
| `allow-transfers` | Enables `/<id> pay` for players. Default is `false`. |

The matching `config.yml` keys:

| Key | What it does |
|---|---|
| `economy.vault-currency` | Which economy Vault shop plugins charge (default `money`, `none` disables). |
| `economy.vault-name` | Display name of the money economy (default `Money`). |
| `economy.vault-color` | Chat color of the money name on reward lines. |
| `economy.decimals` | Server-wide default for the display decimals; a file's `decimals` wins. |

## Create an economy

There are two ways to add a currency:

- **From game** — `/jpprison economy` opens an eight-field creator. Type fields are answered in chat (60-second timeout, `cancel` aborts); color and decimals cycle in place; transfers is a toggle. CREATE writes `economies/<id>.yml` and reloads, so the new command works immediately.
- **From a file** — copy `economies/tokens.yml`, change the id and display values, save it, and run `/jpprison reload`.

Both ways produce the same commented file, so an economy created in game can be edited later like any other.

## Commands & permissions

| Command | Permission | What it does |
|---|---|---|
| `/<id>` | `jpprison.user` | Shows your balance of that economy. |
| `/<id> pay <player> <amount>` | `jpprison.user` | Sends balance to another player; needs `allow-transfers`. |
| `/<id> top` | `jpprison.user` | Top 10 of that economy, offline players included. |
| `/<id> give <player> <amount>` | `jpprison.admin` | Adds balance; accepts offline players. |
| `/<id> remove <player> <amount>` | `jpprison.admin` | Removes balance; never goes below zero. |
| `/<id> boost <player\|global> <mult> <time>` | `jpprison.admin` | Timed multiplier for that currency. |
| `/jpprison economy` | `jpprison.admin` | Opens the in-game economy creator. |
| `/prison balance` | `jpprison.user` | Every balance, estimated income and cheapest upgrades. |

## Good to know

!!! tip "Keep `money` for Vault"
    With Vault installed, `money` is the Vault balance and the bridge target for shop plugins. Create a new id (for example `coins`) when you want a second currency instead of redefining `money`.

!!! warning "Decimals are display-only"
    `decimals` only changes how a balance is printed. Balances keep full precision, and admin commands and payments accept decimal amounts regardless of the display setting.

!!! info "Transfers are opt-in"
    `allow-transfers` defaults to `false`: `pay` is refused for that currency while `give` and `remove` still work for admins. The bundled `gems` file ships with transfers off.

!!! tip "One Vault currency, many JPPrison currencies"
    `economy.vault-currency` exposes exactly one economy to Vault. Every other currency is still available in chat, menus, placeholders and the API.

## Related

<div class="cards" markdown>
- [**Pickaxe & enchants**](pickaxe.md)

    The upgrade menu that spends these currencies and the enchants that multiply the rewards.

- [**Autosell**](autosell.md)

    The block price table that decides how much of each currency a block pays.

- [**Economy API**](../developer/economy-api.md)

    Balance calls, atomic purchases and the balance change event for your own plugins.
</div>
