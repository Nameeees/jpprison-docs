---
description: The public JPPrison API for other plugins — economies, balance events, the WorldGuard flag and per-region zone rules.
icon: code
---

# Developer API

JPPrison ships a small, static integration surface inside the plugin jar, so shops, crates, quests and web stores can read and move money, react to every balance change and ask about WorldGuard rules without depending on JPPrison internals.

<div class="glance" markdown>
- **Economy facade** — `com.jpprison.economy.JPPrisonAPI`
- **Event** — `com.jpprison.economy.BalanceChangeEvent`
- **WorldGuard hook** — `WorldGuardHook`, flag `jpprison-enchants`
- **Null-safe** — unknown ids, missing plugins and offline backends never throw
- **Server target** — Java 8 or newer, Spigot/Paper 1.8.8 through the latest release
</div>

## What the API covers

<div class="cards" markdown>
- [**Economy API**](economy-api.md)

    Balances, unboosted grants and the atomic shop charge for any economy, plus the Vault bridge.

- [**Events**](events.md)

    `BalanceChangeEvent` lets you audit, adjust or veto a balance write before it lands.

- [**WorldGuard & zones**](worldguard.md)

    The canonical `jpprison-enchants` flag instance and the per-region rules behind mining payouts.
</div>

## Add it to your build

JPPrison is a Bukkit plugin, not a published Maven artifact. Point your build at the same `JPPrison.jar` you deploy and mark it `provided` / `compileOnly`: the server already has the classes, so never shade them into your plugin.

The API is made of static calls. There is no service to register, no extra configuration, and nothing beyond the Bukkit API that JPPrison already targets.

```java
import com.jpprison.economy.JPPrisonAPI;

public void payQuestReward(Player player) {
    if (!JPPrisonAPI.isAvailable()) {
        return;   // JPPrison disabled or still loading: nothing to do
    }
    JPPrisonAPI.give("tokens", player.getUniqueId(), 500, "quest_reward");
}
```

## Availability and null-safety

`JPPrisonAPI.isAvailable()` is `true` once JPPrison has finished enabling. Calling the API before that is safe — reads return `0`, `false`, an empty list or `null`, and the zone multipliers return `1.0` — but no balance can be credited yet.

| Call | What it gives you |
| --- | --- |
| `isAvailable()` | Whether the economy service is up. |
| `getManager()` | The live `EconomyManager`, for full control over every economy. |
| `getPlugin()` | The `JPPlugin` instance, for managers beyond this API. |

`init()` and `shutdown()` are internal: JPPrison calls them on enable and disable, and external plugins must not.

## Threading and compatibility

- **Reads anywhere.** Balance reads never throw and never wait on a listener, so they are safe from any thread.
- **Events on the main thread.** Writes fire `BalanceChangeEvent` on the primary thread only. A write attempted from another thread still applies, but listeners do not see it.
- **Same target as JPPrison.** The API classes compile against the 1.8.8 Bukkit API, so an add-on built the same way runs on every server version JPPrison supports.

## Related

<div class="cards" markdown>
- [**Economy API**](economy-api.md)

    Balances, transfers, purchases, offline players and the Vault bridge.

- [**Events**](events.md)

    React to every balance write with `BalanceChangeEvent`.

- [**WorldGuard & zones**](worldguard.md)

    Flag queries and per-region zone rules.
</div>
