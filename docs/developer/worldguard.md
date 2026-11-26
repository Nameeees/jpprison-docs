---
description: Query JPPrison's jpprison-enchants WorldGuard flag and the zones.yml per-region rules from your own plugin — canonical flag instance, states and API.
icon: shield
---

# WorldGuard & zones

Two layers connect JPPrison to WorldGuard. The custom `jpprison-enchants` flag decides whether a block is part of a reward mine at all, and `zones.yml` adds per-region rules on top of it. Both are optional and both are queryable from your own plugin.

<div class="glance" markdown>
- **Flag** — `jpprison-enchants` (`StateFlag`), registered before WorldGuard enables
- **Hook** — `WorldGuardHook`, reached through `JPPlugin#getWorldGuard()`
- **Rules file** — `zones.yml` in the JPPrison data folder
- **Optional** — works without WorldGuard; there is no hard dependency
- **Related guide** — [Regions, zones & protection](../guides/worldguard.md)
</div>

## How the two layers fit together

- **The flag is the gate.** JPPrison only pays mining rewards where the `jpprison-enchants` flag is defined at the block. Its value decides `ALLOW` (rewards on) or `DENY` (rewards off).
- **Zones are the tuning.** A zone matches WorldGuard region ids and can mute specific enchants or features, or multiply the rewards, autosell value and pickaxe XP paid at that spot.

Neither layer requires WorldGuard to be installed. Without it there are no regions to match, so the flag gate stays open and only `*` zones (which match everywhere) apply.

## The flag

JPPrison registers `jpprison-enchants` as a custom `StateFlag` from its own `onLoad()`, and `plugin.yml` declares `loadbefore: WorldGuard` so the flag exists before WorldGuard starts. Registration and queries support WorldGuard 6.x and 7.x+ through reflection, so JPPrison can compile and run without WorldGuard on the classpath.

Set it with WorldGuard's own command:

```text
/rg flag <region> jpprison-enchants allow
/rg flag <region> jpprison-enchants deny
```

| State at the broken block | What happens when a player mines |
| --- | --- |
| `ALLOW` | Full mining: economy rewards, autosell, pickaxe XP, pet and armor XP, block counters, enchant procs and destructive enchant sweeps. |
| `DENY` | The block still breaks normally, but nothing is paid: no economy rewards, no autosell (its drops go to the inventory), no progression or XP, no procs or destructive sweeps. The pickaxe menu also drops to vanilla efficiency upgrades only. |
| Undefined (outside every flagged region) | Same mining outcome as `DENY`: no economy rewards, no autosell, no progression or XP, no procs. The block drops into the inventory. |
| No WorldGuard installed | The gate stays open, so every mining reward works everywhere. |

Bombs, drills, the autominer clone, minions, loot chests and LuckyBlocks use the same flag check (each with its own `require-flag` switch where its config file exposes one), so every destructive tool respects your mines.

## Query the flag

The important part is the flag *instance*: WorldGuard keys region flags by identity, so a fresh `new StateFlag("jpprison-enchants")` always misses. Always fetch the canonical instance JPPrison registered:

```java
import com.jpprison.economy.JPPrisonAPI;

Object raw = JPPrisonAPI.getWorldGuardFlag();         // canonical instance or null
String name = JPPrisonAPI.getWorldGuardFlagName();    // "jpprison-enchants"

// With a WorldGuard compile dependency:
StateFlag flag = raw instanceof StateFlag ? (StateFlag) raw : null;
```

For live queries you do not need any reflection or WorldGuard types — cast the JPPrison plugin and use its hook:

```java
import com.jpprison.JPPlugin;
import com.jpprison.compat.WorldGuardHook;
import org.bukkit.Bukkit;

JPPlugin jp = (JPPlugin) Bukkit.getPluginManager().getPlugin("JPPrison");
WorldGuardHook wg = jp.getWorldGuard();

boolean defined = wg.hasFlagAt(location);    // any covering region defines the flag
boolean denied  = wg.isDeniedAt(location);   // the flag resolves to DENY
Boolean state   = wg.queryFlagAt(location);  // null / TRUE (ALLOW) / FALSE (DENY)
```

| Method | Returns | Notes |
| --- | --- | --- |
| `hasFlagAt(location)` | `boolean` | `true` when any covering region defines the flag, whatever its value. |
| `isDeniedAt(location)` | `boolean` | `true` only when the flag resolves to `DENY`. |
| `queryFlagAt(location)` | `Boolean` | `null` when undefined, `TRUE` for `ALLOW`, `FALSE` for `DENY`. |
| `getRegionIdsAt(location)` | `Set<String>` | Lowercase ids of the WorldGuard regions covering the spot. |
| `isHooked()` | `boolean` | Whether queries are ready; every query above is null-safe even when the hook is not. |

JPPrison retries the hook a couple of ticks after its own enable when WorldGuard has not finished starting yet, so a late WorldGuard still connects without a restart.

## Zones

`zones.yml` is created in the JPPrison data folder, carries a `config-version`, is included in backups and is re-read by `/jpprison reload`. Each zone binds one or more WorldGuard region ids to three kinds of rules:

| Key | What it does |
| --- | --- |
| `regions` | WorldGuard region ids the zone covers. Missing means the zone key itself is the region id. |
| `disabled-enchants` | Enchant ids that never trigger at that spot: no break-type rolls, no procs, no multiplier contribution. |
| `disabled-features` | `features.*` ids (such as `autosell` and `enchants`) that read as off at that spot. |
| `reward-multiplier` | Multiplies every economy reward paid at that spot. |
| `sell-multiplier` | Multiplies the autosell payout paid at that spot. |
| `xp-multiplier` | Multiplies the pickaxe XP granted at that spot. |
| `enabled` | Turns this one zone off without deleting it (default `true`). |

`settings.enabled` at the top of the file is the master switch for the whole zone system.

```yaml title="zones.yml"
settings:
  enabled: true

zones:
  mina-vip:
    regions: [mina-vip]
    disabled-enchants: [nuke, meteor, apocalypse]
    disabled-features: []
    reward-multiplier: 2.0
    sell-multiplier: 2.0
    xp-multiplier: 1.5
  mina-prestigio:
    regions: [mina-prestigio]
    disabled-enchants: [explosive, jackhammer, layer, nuke, thunder]
    disabled-features: [autosell]
    reward-multiplier: 3.0
    sell-multiplier: 1.0
    xp-multiplier: 2.0
```

Matching and stacking rules:

- **Case-insensitive ids.** Region, enchant and feature ids are trimmed and compared in lowercase.
- **Wildcard.** The special region `*` matches everywhere, with or without WorldGuard.
- **Product stacking.** Overlapping zones multiply together: two x2 zones pay x4, clamped to x1000 combined. Each multiplier accepts 0 to 100, where 0 pays nothing and 1 is the default.
- **Applied after the cap.** Zone multipliers land after `boosts.global-cap`, on top of the `autosell.yml` audit, exactly like timed boosts. That is why a zone can always pay more than the audited baseline.
- **Mining scope.** Manual breaks, destructive enchant sweeps, the clone miner and minions resolve the zone rules. `disabled-features` is enforced by mining for `autosell` (blocks drop instead of selling) and `enchants` (no procs, no sweeps); other modules keep their own global switch.

## Query zones

```java
import com.jpprison.economy.JPPrisonAPI;
import org.bukkit.Location;

Location loc = block.getLocation();
for (String zone : JPPrisonAPI.getZoneIdsAt(loc)) {
    // zones covering this block, in file order
}
double reward = JPPrisonAPI.getZoneRewardMultiplier(loc);   // 1.0 when no zone
boolean sellOff = !JPPrisonAPI.isFeatureEnabledAt(loc, "autosell");
```

| Method | Returns | Default when there is no match |
| --- | --- | --- |
| `getZoneIds()` | `List<String>` | Every defined zone id. |
| `getZoneIdsAt(location)` | `List<String>` | Zones covering the spot, in file order. |
| `getRegionIdsAt(location)` | `Set<String>` | WorldGuard region ids covering the spot. |
| `isEnchantDisabledAt(location, enchantId)` | `boolean` | `false` — nothing disabled. |
| `isFeatureDisabledAt(location, featureId)` | `boolean` | `false` — the zone adds no restriction. |
| `isFeatureEnabledAt(location, featureId)` | `boolean` | `true` — the global `features.<id>` switch ANDed with the zone rules. |
| `getZoneRewardMultiplier(location)` | `double` | `1.0` |
| `getZoneSellMultiplier(location)` | `double` | `1.0` |
| `getZoneXpMultiplier(location)` | `double` | `1.0` |

## Good to know

!!! tip "Fail-open by design"
    A missing `zones.yml`, a missing WorldGuard or a location outside every zone reads as "no rule": multipliers stay at 1.0 and nothing is disabled. Unknown enchant or feature ids never break startup — they simply never match.

!!! note "Reload, not restart"
    Edit `zones.yml` and run `/jpprison reload`. The flag itself is registered once at startup; its value is always read live from WorldGuard.

!!! warning "Instance identity"
    Never construct your own `StateFlag` with the same name. WorldGuard stores region values per flag instance, so use the canonical one — from `JPPrisonAPI.getWorldGuardFlag()` or WorldGuard's own flag registry lookup.

## Related

<div class="cards" markdown>
- [**Regions, zones & protection**](../guides/worldguard.md)

    The admin and player guide: flag setup, zone recipes and protection behavior.

- [**Economy API**](economy-api.md)

    The API that pays the rewards these rules gate.

- [**Events**](events.md)

    Observe every balance write the mining pipeline makes.
</div>
