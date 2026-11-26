---
description: Listen to JPPrison's BalanceChangeEvent to audit, tax, adjust or veto any economy write before it lands — fields, causes and timing.
icon: zap
---

# Events

JPPrison has one custom event, `BalanceChangeEvent`. It fires synchronously before every economy write, which makes it the place for taxes, purchase guards, audit logs and reward scripts that need to see money moving before it moves.

<div class="glance" markdown>
- **Event** — `com.jpprison.economy.BalanceChangeEvent`
- **Fires** — Before every balance write, on the primary thread
- **Cancellable** — yes; `setNewBalance` also adjusts the outcome
- **Cause ids** — `com.jpprison.economy.TransactionCause`
- **Related guide** — [Economies](../guides/economies.md)
</div>

## When it fires

The event fires immediately before a write lands, for both file-backed economies and the Vault-backed `money` economy. A listener can let the write proceed, replace the resulting balance or veto the write entirely.

- **Synchronous.** Listeners run on the server thread as part of the write, so keep handlers fast: no blocking database calls, no network calls.
- **Main thread only.** Bukkit forbids calling synchronous events off the primary thread, so JPPrison skips the event for a write attempted elsewhere — the write still applies, just without listeners.
- **One event per write.** Mining payouts, autosell, `/pay`, admin commands and every `JPPrisonAPI` write go through it.

## Listen for it

```java
import com.jpprison.economy.BalanceChangeEvent;
import org.bukkit.event.EventHandler;
import org.bukkit.event.Listener;

public final class EconomyGuard implements Listener {

    @EventHandler
    public void onBalanceChange(BalanceChangeEvent event) {
        // Example: block a single API purchase larger than 10K.
        if ("my-shop".equals(event.getCause()) && event.getDelta() < -10_000) {
            event.setCancelled(true);
        }
    }
}
```

Register the listener like any Bukkit event:

```java
@Override
public void onEnable() {
    getServer().getPluginManager().registerEvents(new EconomyGuard(), this);
}
```

## Fields and methods

| Member | Type | Meaning |
| --- | --- | --- |
| `getPlayerId()` | `UUID` | The account owner. |
| `getEconomy()` | `Economy` | The live economy object. |
| `getEconomyId()` | `String` | Its normalized id, such as `tokens`. |
| `getOldBalance()` | `double` | Balance before the write. |
| `getNewBalance()` | `double` | Balance the write proposes. |
| `setNewBalance(double)` | `void` | Replace the proposed balance. |
| `getDelta()` | `double` | Signed change: positive credit, negative debit. |
| `getCause()` | `String` | Normalized transaction id. |
| `isCancelled()` / `setCancelled(boolean)` | `boolean` / `void` | Veto the write. |
| `getHandlerList()` | `HandlerList` | Static handler list Bukkit needs for listener dispatch. |

## Veto or adjust

- **Cancel aborts the write.** The balance stays at `getOldBalance()`; the API call that triggered it returns `EconomyManager.TransferResult.EVENT_CANCELLED`, and internal payouts simply skip the credit.
- **Adjust with `setNewBalance`.** File economies write the value you set, clamped to `>= 0` and to the economy's `max-balance`.
- **Vault only vetoes.** The Vault-backed `money` economy honors a cancellation but cannot apply an arbitrary new balance, because Vault has no set-balance call.
- **Cancel wins.** A cancelled event is never adjusted, even if a later listener sets a new balance.

## Transaction causes

`getCause()` always returns a lowercase id. The `TransactionCause` enum ships these constants:

| Constant | Id |
| --- | --- |
| `REWARD` | `reward` |
| `AUTOSELL` | `autosell` |
| `ADMIN_GIVE` | `admin_give` |
| `ADMIN_REMOVE` | `admin_remove` |
| `PAY` | `pay` |
| `PURCHASE` | `purchase` |
| `PLUGIN` | `plugin` |
| `VAULT` | `vault` |
| `UNKNOWN` | `unknown` |

Custom ids are fully supported: pass any descriptive string to `give`, `take` or `tryPurchase` and listeners receive it trimmed and lowercased. JPPrison labels its own writes with ids such as `pay` for player transfers, `admin_give` and `admin_remove` for admin commands, feature ids such as `prestige` or `enchant_upgrade` for menu and module purchases, and `vault` for charges made through the Vault bridge.

## Good to know

!!! note "Off-thread writes skip the event"
    A deposit from an async task still lands, but no listener runs. If you must observe every write, keep the call on the main thread.

!!! tip "`/pay` is two writes"
    A player transfer charges the sender and credits the receiver as two separate events with the `pay` cause. Use the sign of `getDelta()` to tell the sides apart; if the credit is vetoed, JPPrison refunds the sender.

!!! warning "A veto is final"
    JPPrison does not retry a cancelled write. Deliver goods only when the API call returned `OK`.

## Related

<div class="cards" markdown>
- [**Economy API**](economy-api.md)

    Balances, transfers, atomic purchases and the result codes a veto surfaces as.

- [**WorldGuard & zones**](worldguard.md)

    The flag and per-region rules that gate mining income.

- [**Economies**](../guides/economies.md)

    The admin and player guide to tokens, gems and custom currencies.
</div>
