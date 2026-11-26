---
description: New to JPPrison? Learn what the plugin does, install it, flag your mine and start paying rewards in under ten minutes.
icon: compass
---

# Start here

JPPrison is an all-in-one Prison core for Spigot and Paper: enchanted pickaxes, custom economies, autosell, pets, minions, robots, crates and more in a single jar. It runs on Minecraft 1.8.8 through the latest release, with no NMS and no required dependencies.

This section takes you from a fresh jar to a mine that pays, then explains the model every other page builds on.

<div class="glance" markdown>
- **Server** — Spigot or Paper, Minecraft 1.8.8 through the latest release
- **Java** — 8 or newer
- **Dependencies** — none required; WorldGuard, Vault and PlaceholderAPI are optional
- **Configuration** — plain YAML files, applied with `/jpprison reload`
</div>

## What you will set up

JPPrison ships with 24 systems, but a Prison server only needs a few of them on day one: a pickaxe that levels, a currency, a block price table and a region where rewards are allowed. Everything else can be switched on later with a feature flag.

<div class="checks" markdown>
- Install one jar and let the default files generate
- Flag your mine so rewards only pay inside it
- Price blocks and pickaxe XP in `autosell.yml`
- Create or edit a currency, then reload
</div>

## Your first ten minutes

<div class="steps">
<div class="step"><h3>Install JPPrison</h3><p>Drop the jar into <code>plugins/</code> with the server stopped, then start it once to generate the data folder.</p></div>
<div class="step"><h3>Flag your mine</h3><p>Run <code>/rg flag &lt;region&gt; jpprison-enchants allow</code> so mining inside the region pays rewards.</p></div>
<div class="step"><h3>Price your blocks</h3><p>Set <code>sell</code>, <code>xp</code> and per-economy <code>rewards</code> in <code>autosell.yml</code>.</p></div>
<div class="step"><h3>Test the loop</h3><p>Give yourself orbs, bombs and a crate, mine for a minute and check <code>/prison balance</code>.</p></div>
</div>

## Start with these

<div class="cards" markdown>
- <span class="ico" data-i="download"></span> [**Installation**](installation.md)

    Requirements, the install steps and every file JPPrison generates.

- <span class="ico" data-i="zap"></span> [**Quick start**](quick-start.md)

    The ten-minute path: region flag, block prices and a test kit.

- <span class="ico" data-i="book"></span> [**Core concepts**](concepts.md)

    The mental model behind data files, currencies and the WorldGuard reward gate.
</div>

A first-time admin can stop after the quick start. The rest of the site is organized by system: pick the guides your server needs, then use the reference pages for exact commands, permissions and placeholders.

## Related

<div class="cards" markdown>
- [**Configuration**](configuration.md)

    Where every setting lives, the 28 feature flags and what a reload applies.

- [**Updating & migrations**](updating.md)

    Safe jar swaps, automatic config migrations and backups.

- [**All systems**](../guides/index.md)

    The full guide map, grouped by what each system does for your server.
</div>
