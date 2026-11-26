---
description: Move money in any JPPrison economy from your own plugin with the static, null-safe JPPrisonAPI — balances, grants, atomic purchases and Vault rules.
icon: coins
---

# Economy API

Every economy in JPPrison — the bundled `tokens`, `gems` and `money`, plus any economy you add — is reachable through one static facade, `com.jpprison.economy.JPPrisonAPI`. Use it to pay rewards, charge a shop, inspect balances or resolve offline players; every call is null-safe and returns a result instead of throwing.

<div class="glance" markdown>
- **Entry point** — `com.jpprison.economy.JPPrisonAPI`
- **Result type** — `EconomyManager.TransferResult`
- **Null-safe** — unknown economies, null players and invalid amounts never throw
- **Atomic charge** — `tryPurchase` checks and debits under one lock
- **Related guide** — [Economies](../guides/economies.md)
</div>

## Read balances

```java
import com.jpprison.economy.JPPrisonAPI;

UUID uuid = player.getUniqueId();
double tokens = JPPrisonAPI.getBalance("tokens", uuid);   // 0 when unknown
if (JPPrisonAPI.has("tokens", uuid, 500)) {
    String text = JPPrisonAPI.format("tokens", tokens);   // format-string + formatted amount
}
```

| Method | Returns | Notes |
| --- | --- | --- |
| `getBalance(ecoId, uuid)` | `double` | `0` when JPPrison is off, the economy is unknown or the read fails. |
| `getBalance(ecoId, player)` | `double` | `OfflinePlayer` overload; a `null` player reads `0`. |
| `has(ecoId, uuid, amount)` | `boolean` | `false` for NaN, infinite or non-positive amounts. |
| `exists(ecoId)` | `boolean` | Whether the economy is loaded. |
| `format(ecoId, amount)` | `String` | The economy's `format-string`; an unknown id returns the plain number. |
| `getEconomyIds()` | `List<String>` | Every loaded id, in load order. |
| `getEconomy(ecoId)` | `Economy` | The live object for its id, name, symbol, color and decimals. |

## Move money

`give` and `take` are unboosted by design: timed `/<economy> boost` multipliers apply to JPPrison's own payouts, never to admin grants or API credits.

```java
JPPrisonAPI.give("tokens", uuid, 1000, "quest_reward");
JPPrisonAPI.take("gems", uuid, 25, "crate_refund");

EconomyManager.TransferResult result =
        JPPrisonAPI.tryPurchase(uuid, "tokens", 500, "my-shop");
if (result == EconomyManager.TransferResult.OK) {
    giveTheItem(player);
}
```

The cause string is yours: it is normalized to lowercase and reported to `BalanceChangeEvent` listeners, so an audit log can tell a quest reward from a shop refund.

Rules that apply to every write:

- **Validated amounts.** Finite, not NaN and greater than zero; anything else returns `INVALID_AMOUNT`.
- **No overdraw, no overshoot.** `take` returns `INSUFFICIENT` without writing when the balance is too low, and a file economy clamps a `give` to its `max-balance` (0 = uncapped).
- **One atomic purchase.** `tryPurchase` checks funds and debits under a single lock. Never combine `has()` and `take()` yourself — that is where double-spends live.
- **Event first.** Every write fires `BalanceChangeEvent`; a cancelled event aborts the write and returns `EVENT_CANCELLED`.

### `TransferResult`

| Constant | Meaning |
| --- | --- |
| `OK` | The write landed. |
| `UNKNOWN_ECONOMY` | No such economy id, or a `null` player or id. |
| `INVALID_AMOUNT` | NaN, infinite or non-positive amount. |
| `INSUFFICIENT` | Not enough balance for the charge. |
| `EVENT_CANCELLED` | A `BalanceChangeEvent` listener vetoed the write; across the Vault bridge it also covers a charge the external provider declined. |
| `BACKEND_ERROR` | Unexpected storage failure; the write did not complete. |

## Resolve offline players

`give` and `take` accept a `UUID` or an `OfflinePlayer`. For command-style input, `resolvePlayer(name)` runs the same lookup JPPrison's own economy commands use:

```java
OfflinePlayer target = JPPrisonAPI.resolvePlayer(args[0]);
if (target == null) {
    sender.sendMessage("Player not found.");
    return;
}
JPPrisonAPI.give("gems", target, 100, "vote_reward");
```

The lookup tries an exact online match first, then a case-insensitive online prefix, then an offline player who has played before. It returns `null` when nobody matches.

## Prices in any economy

`EconomyCost` is a generic price tag (economy id + amount) for menus, chests, drills or your own shop. Every parser is pure and null-safe: invalid input returns `null` instead of throwing.

```java
import com.jpprison.economy.EconomyCost;

EconomyCost cost = EconomyCost.parse("500 tokens");      // "tokens 500" and "tokens:500" too
EconomyCost fallback = EconomyCost.parse("500", "tokens");
EconomyCost fromYaml = EconomyCost.parse(config.getConfigurationSection("cost"));

if (JPPrisonAPI.tryPurchase(uuid, cost, "my-shop") == EconomyManager.TransferResult.OK) {
    giveTheItem(player);
}
```

| Parser | Accepted input |
| --- | --- |
| `parse(String)` | `"500 tokens"`, `"tokens 500"`, `"tokens:500"` |
| `parse(String, defaultEconomy)` | A bare number such as `"500"` uses the default economy. |
| `parse(ConfigurationSection)` | `economy` (aliases `id`, `currency`, `eco`) plus `amount` (aliases `price`, `cost`, `value`). |
| `parse(Map)` | The same keys in a plain map. |

```yaml title="your-plugin/config.yml"
cost:
  economy: tokens
  amount: 500
```

## Vault bridge

Vault supports a single economy. `economy.vault-currency` in JPPrison's `config.yml` selects which JPPrison economy is exposed to stock Vault shop plugins, under the Vault name `JPPrison`:

```yaml title="config.yml"
economy:
  vault-name: "Money"
  vault-currency: money   # a JPPrison economy id, or none to disable the bridge
```

- The default `money` is the Vault money provider itself when one exists; without Vault, JPPrison registers a local database-backed `money` economy, so `vault-currency: money` keeps working.
- Selecting another id, for example `tokens`, makes stock Vault shops charge that economy instead.
- `none` disables the bridge; an unknown id warns and leaves it off.
- Vault charges and deposits are unboosted, exactly like `JPPrisonAPI.give` and `take`.
- Every other economy stays reachable through `JPPrisonAPI` and the `%jpprison_<id>%` placeholders.

## Good to know

!!! tip "Boosts stay on mining income"
    A timed `/<economy> boost` multiplies the payouts JPPrison makes through its economy layer. Values you grant through the API are never multiplied, so a reward is exactly the amount you pass.

!!! warning "A cancelled write is not retried"
    When a listener vetoes a write you get `EVENT_CANCELLED` and the balance stays untouched. Treat it as a failed charge and do not deliver the goods.

## Related

<div class="cards" markdown>
- [**Events**](events.md)

    Audit, tax, adjust or veto every balance write with `BalanceChangeEvent`.

- [**WorldGuard & zones**](worldguard.md)

    Query the flag and zone rules that gate mining income.

- [**Economies**](../guides/economies.md)

    The admin and player guide to tokens, gems and custom currencies.
</div>
