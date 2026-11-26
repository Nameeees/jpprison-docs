---
description: >-
  The all-in-one Prison core for Spigot and Paper: enchanted pickaxes, custom
  economies, autosell, pets, minions, robots and crates. One jar from 1.8.8 to
  the latest release.
---

<section class="hero">
  <div class="shell hero__grid">
    <div class="hero__copy">
      <p class="eyebrow">Prison core · Spigot &amp; Paper <span class="badge badge--accent">v1.0.0</span></p>
      <h1 class="hero__title">Run the whole prison from <em>one jar</em>.</h1>
      <p class="hero__lede">JPPrison is an all-in-one Prison core: enchanted pickaxes, custom economies, autosell, pets, minions, robots, loot and crates. One plugin that runs from <strong>Minecraft 1.8.8 to the latest release</strong>, with no NMS and no required dependencies.</p>
      <div class="hero__cta">
        <a class="btn btn--primary" href="start/installation/"><span class="ico" data-i="download"></span> Install JPPrison</a>
        <a class="btn" href="guides/index/">Tour the systems</a>
      </div>
      <ul class="hero__meta">
        <li>1.8.8 → latest</li>
        <li>Java 8+</li>
        <li>SQLite, zero-config</li>
        <li>Free with attribution</li>
      </ul>
    </div>

    <div class="hero__aside">
      <div class="panel">
        <div class="panel__bar">
          <span class="panel__dots"><i></i><i></i><i></i></span>
          <span class="panel__title">jpprison · first run</span>
          <span class="panel__badge">ready</span>
        </div>
        <div class="panel__body">
          <div class="panel__row">
            <span class="panel__num">01</span>
            <p class="panel__text">Drop <code>JPPrison.jar</code> in <code>plugins/</code> and restart the server.</p>
          </div>
          <div class="panel__row">
            <span class="panel__num">02</span>
            <p class="panel__text">Open your mine to rewards with <code>/rg flag &lt;region&gt; jpprison-enchants allow</code>.</p>
          </div>
          <div class="panel__row">
            <span class="panel__num">03</span>
            <p class="panel__text">Price your blocks in <code>autosell.yml</code> and run <code>/jpprison reload</code>.</p>
          </div>
        </div>
        <div class="panel__foot">
          <span><span class="ico ico--xs" data-i="check"></span> 24 systems</span>
          <span><span class="ico ico--xs" data-i="check"></span> 35 enchants bundled</span>
          <span><span class="ico ico--xs" data-i="check"></span> 0 required plugins</span>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="stats" aria-label="JPPrison at a glance">
  <div class="shell stats__grid">
    <div class="stat"><span class="stat__num">35</span><span class="stat__label">Pickaxe enchants</span></div>
    <div class="stat"><span class="stat__num">24</span><span class="stat__label">Systems in one jar</span></div>
    <div class="stat"><span class="stat__num">1.8.8<span>+</span></span><span class="stat__label">Every Minecraft version</span></div>
    <div class="stat"><span class="stat__num">0</span><span class="stat__label">Required dependencies</span></div>
  </div>
</section>

<section class="section">
  <div class="shell">
    <header class="section__head">
      <p class="eyebrow">Everything included</p>
      <h2 class="section__title">One plugin, the entire mining loop.</h2>
      <p class="section__lede">Mining pays instantly, upgrades live on the pickaxe, and every reward feeds a currency you control. Pick a system to see how it is configured.</p>
    </header>

    <div class="chips" role="group" aria-label="Filter systems by category">
      <button class="chip is-active" type="button" data-filter-cat="all" aria-pressed="true">All systems</button>
      <button class="chip" type="button" data-filter-cat="mining" aria-pressed="false">Mining</button>
      <button class="chip" type="button" data-filter-cat="economy" aria-pressed="false">Economy</button>
      <button class="chip" type="button" data-filter-cat="automation" aria-pressed="false">Automation</button>
      <button class="chip" type="button" data-filter-cat="progression" aria-pressed="false">Progression</button>
      <button class="chip" type="button" data-filter-cat="rewards" aria-pressed="false">Rewards</button>
      <button class="chip" type="button" data-filter-cat="safety" aria-pressed="false">Safety</button>
    </div>

    <div class="systems">
      <a class="system" href="guides/pickaxe/" data-cat="mining">
        <span class="system__top"><span class="system__icon"><span class="ico" data-i="pickaxe"></span></span><span class="system__arrow"><span class="ico" data-i="arrow-right"></span></span></span>
        <span class="system__name">Pickaxe &amp; enchants</span>
        <span class="system__desc">35 enchants, visual upgrade menus, activation effects and per-enchant prestige.</span>
      </a>
      <a class="system" href="guides/economies/" data-cat="economy">
        <span class="system__top"><span class="system__icon"><span class="ico" data-i="coins"></span></span><span class="system__arrow"><span class="ico" data-i="arrow-right"></span></span></span>
        <span class="system__name">Economies</span>
        <span class="system__desc">Tokens, gems and any currency you invent — its own command, symbol, color and top list.</span>
      </a>
      <a class="system" href="guides/autosell/" data-cat="mining economy">
        <span class="system__top"><span class="system__icon"><span class="ico" data-i="cart"></span></span><span class="system__arrow"><span class="ico" data-i="arrow-right"></span></span></span>
        <span class="system__name">Autosell</span>
        <span class="system__desc">Blocks sell the moment they break, at prices and XP you set per block.</span>
      </a>
      <a class="system" href="guides/bombs-drills/" data-cat="mining">
        <span class="system__top"><span class="system__icon"><span class="ico" data-i="bomb"></span></span><span class="system__arrow"><span class="ico" data-i="arrow-right"></span></span></span>
        <span class="system__name">Bombs &amp; drills</span>
        <span class="system__desc">Throwable blast skulls and placeable shaft borers that pay out every block.</span>
      </a>
      <a class="system" href="guides/autominer/" data-cat="automation">
        <span class="system__top"><span class="system__icon"><span class="ico" data-i="cpu"></span></span><span class="system__arrow"><span class="ico" data-i="arrow-right"></span></span></span>
        <span class="system__name">Autominer</span>
        <span class="system__desc">A visible clone wearing your skin that walks the mine and mines for you.</span>
      </a>
      <a class="system" href="guides/minions/" data-cat="automation">
        <span class="system__top"><span class="system__icon"><span class="ico" data-i="users"></span></span><span class="system__arrow"><span class="ico" data-i="arrow-right"></span></span></span>
        <span class="system__name">Minions</span>
        <span class="system__desc">A crew of miniature mobs that mine on their own; feed them time items to keep them going.</span>
      </a>
      <a class="system" href="guides/robots/" data-cat="automation economy">
        <span class="system__top"><span class="system__icon"><span class="ico" data-i="bot"></span></span><span class="system__arrow"><span class="ico" data-i="arrow-right"></span></span></span>
        <span class="system__name">Robots</span>
        <span class="system__desc">Passive workers that bank currency around the clock — online or offline.</span>
      </a>
      <a class="system" href="guides/pets/" data-cat="progression">
        <span class="system__top"><span class="system__icon"><span class="ico" data-i="paw"></span></span><span class="system__arrow"><span class="ico" data-i="arrow-right"></span></span></span>
        <span class="system__name">Pets</span>
        <span class="system__desc">13 floating pets with levels, mini armor and boosts to everything you earn.</span>
      </a>
      <a class="system" href="guides/gear/" data-cat="progression">
        <span class="system__top"><span class="system__icon"><span class="ico" data-i="gem"></span></span><span class="system__arrow"><span class="ico" data-i="arrow-right"></span></span></span>
        <span class="system__name">Shards, runes &amp; armors</span>
        <span class="system__desc">Socketable boosts and ten wearable armor sets that level with you.</span>
      </a>
      <a class="system" href="guides/loot/" data-cat="rewards">
        <span class="system__top"><span class="system__icon"><span class="ico" data-i="chest"></span></span><span class="system__arrow"><span class="ico" data-i="arrow-right"></span></span></span>
        <span class="system__name">Loot chests &amp; crates</span>
        <span class="system__desc">Treasure chests with skill minigames and a 3D crate roulette show.</span>
      </a>
      <a class="system" href="guides/luckyblocks-milestones/" data-cat="rewards mining">
        <span class="system__top"><span class="system__icon"><span class="ico" data-i="sparkles"></span></span><span class="system__arrow"><span class="ico" data-i="arrow-right"></span></span></span>
        <span class="system__name">LuckyBlocks &amp; milestones</span>
        <span class="system__desc">Sealed lucky blocks that unlock by mining, and one-time rewards at block thresholds.</span>
      </a>
      <a class="system" href="guides/power/" data-cat="progression">
        <span class="system__top"><span class="system__icon"><span class="ico" data-i="flame"></span></span><span class="system__arrow"><span class="ico" data-i="arrow-right"></span></span></span>
        <span class="system__name">Prestige, momentum &amp; boosts</span>
        <span class="system__desc">Account-wide prestige, combo multipliers and timed server boost events.</span>
      </a>
      <a class="system" href="guides/progression/" data-cat="progression">
        <span class="system__top"><span class="system__icon"><span class="ico" data-i="chart"></span></span><span class="system__arrow"><span class="ico" data-i="arrow-right"></span></span></span>
        <span class="system__name">Quests, stats &amp; earnings</span>
        <span class="system__desc">Daily and weekly quests, a live profile card and an earnings dashboard.</span>
      </a>
      <a class="system" href="guides/worldguard/" data-cat="safety">
        <span class="system__top"><span class="system__icon"><span class="ico" data-i="shield"></span></span><span class="system__arrow"><span class="ico" data-i="arrow-right"></span></span></span>
        <span class="system__name">Regions, zones &amp; protection</span>
        <span class="system__desc">One WorldGuard flag gates every reward; zones tune what applies where.</span>
      </a>
    </div>
  </div>
</section>

<section class="section section--band">
  <div class="shell split2">
    <div class="split2__text">
      <p class="eyebrow">Configure, reload, done</p>
      <h2 class="section__title">YAML files, not recompiles.</h2>
      <p>Enchants, economies, menus, pets, robots, bombs, drills, crates and quests are all plain YAML files in the plugin folder. Edit one, run <code>/jpprison reload</code>, and the change is live — no restart, no rebuild.</p>
      <div class="checks">
        <ul>
          <li>Every data file is versioned and migrates itself on update</li>
          <li>Comments and your admin edits are preserved</li>
          <li>A new enchant or economy needs no Java code</li>
        </ul>
      </div>
      <p><a class="btn" href="start/configuration/">Read the configuration guide</a></p>
    </div>
    <div class="split2__code">
      <div class="prose">
        <div class="highlight"><span class="filename">enchants/meteor.yml</span><pre><code><span class="nt">id</span><span class="p">:</span><span class="w"> </span><span class="l l-Scalar l-Scalar-Plain">meteor</span>
<span class="nt">name</span><span class="p">:</span><span class="w"> </span><span class="l l-Scalar l-Scalar-Plain">Meteor</span>
<span class="nt">icon</span><span class="p">:</span><span class="w"> </span><span class="l l-Scalar l-Scalar-Plain">FIREBALL</span>
<span class="nt">max-level</span><span class="p">:</span><span class="w"> </span><span class="l l-Scalar l-Scalar-Plain">25</span>
<span class="nt">cost-per-level</span><span class="p">:</span><span class="w"> </span><span class="l l-Scalar l-Scalar-Plain">300</span>
<span class="nt">upgrade-economy</span><span class="p">:</span><span class="w"> </span><span class="l l-Scalar l-Scalar-Plain">gems</span>
<span class="nt">break-type</span><span class="p">:</span><span class="w"> </span><span class="l l-Scalar l-Scalar-Plain">meteor</span>
<span class="nt">required-pickaxe-level</span><span class="p">:</span><span class="w"> </span><span class="l l-Scalar l-Scalar-Plain">20</span>
<span class="nt">radius</span><span class="p">:</span><span class="w"> </span><span class="l l-Scalar l-Scalar-Plain">2</span>
<span class="nt">radius-y</span><span class="p">:</span><span class="w"> </span><span class="l l-Scalar l-Scalar-Plain">2</span>
</code></pre></div>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="shell">
    <header class="section__head">
      <p class="eyebrow">From download to payout</p>
      <h2 class="section__title">Live in about ten minutes.</h2>
      <p class="section__lede">No configuration wizards, no dependency chain. The plugin creates its complete file tree on first start and is playable before you touch a single value.</p>
    </header>
    <div class="steps">
      <div class="step"><h3>Install the jar</h3><p>Drop <code>JPPrison.jar</code> into <code>plugins/</code> and restart. Every config, enchant, economy, menu and pet file is generated automatically.</p></div>
      <div class="step"><h3>Flag your mine</h3><p>Rewards only happen where you allow them: <code>/rg flag &lt;region&gt; jpprison-enchants allow</code>. No WorldGuard? Everything works everywhere.</p></div>
      <div class="step"><h3>Price your blocks</h3><p>Set the sell value and XP of each block in <code>autosell.yml</code>, then run <code>/jpprison reload</code>.</p></div>
      <div class="step"><h3>Hand out a kit</h3><p>Orbs, shards, runes, bombs, drills, pets and crates are one command away. Mine for a minute and check <code>/earn</code>.</p></div>
    </div>
    <p class="section__actions"><a class="btn btn--primary" href="start/quick-start/">Quick start guide</a> <a class="btn" href="reference/commands/player/">Command reference</a></p>
  </div>
</section>

<section class="section section--band">
  <div class="shell">
    <header class="section__head">
      <p class="eyebrow">Fits your stack</p>
      <h2 class="section__title">Optional integrations, never required ones.</h2>
      <p class="section__lede">JPPrison runs alone. When these plugins are present it hooks in cleanly and stays out of the way.</p>
    </header>
    <div class="integrations">
      <div class="integration">
        <span class="integration__icon"><span class="ico" data-i="shield"></span></span>
        <span><span class="integration__name">WorldGuard 6 &amp; 7+</span><span class="integration__desc">The <code>jpprison-enchants</code> region flag gates every mining reward and protects everything outside your mines.</span></span>
      </div>
      <div class="integration">
        <span class="integration__icon"><span class="ico" data-i="coins"></span></span>
        <span><span class="integration__name">Vault</span><span class="integration__desc">Expose one economy to shop plugins and keep the rest as custom currencies.</span></span>
      </div>
      <div class="integration">
        <span class="integration__icon"><span class="ico" data-i="plug"></span></span>
        <span><span class="integration__name">PlaceholderAPI</span><span class="integration__desc">The full <code>%jpprison_…%</code> expansion for scoreboards, tab, holograms and chat.</span></span>
      </div>
      <div class="integration">
        <span class="integration__icon"><span class="ico" data-i="chart"></span></span>
        <span><span class="integration__name">bStats</span><span class="integration__desc">Anonymous, optional metrics with a one-line opt-out; no player data is collected.</span></span>
      </div>
    </div>
    <div class="prose">
      <table>
        <tbody>
          <tr><td><strong>Server</strong></td><td>Spigot / Paper <strong>1.8.8 through the latest release</strong> — one jar covers every version</td></tr>
          <tr><td><strong>Java</strong></td><td>8 or newer</td></tr>
          <tr><td><strong>Storage</strong></td><td>SQLite, bundled and zero-config</td></tr>
          <tr><td><strong>Required plugins</strong></td><td>None</td></tr>
          <tr><td><strong>License</strong></td><td>Free with attribution, no resale — use it on monetized servers and keep the credit</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="section">
  <div class="shell">
    <div class="cta-panel">
      <p class="eyebrow" style="justify-content: center;">Ready when you are</p>
      <h2 class="section__title">Start mining in the next ten minutes.</h2>
      <p class="section__lede">Install the jar, flag your mine, set your prices. The quick start walks you through it step by step.</p>
      <div class="cta-panel__actions">
        <a class="btn btn--primary" href="start/quick-start/"><span class="ico" data-i="rocket"></span> Quick start</a>
        <a class="btn" href="guides/index/"><span class="ico" data-i="book"></span> Browse all guides</a>
        <a class="btn" href="developer/index/"><span class="ico" data-i="code"></span> Developer API</a>
      </div>
    </div>
  </div>
</section>
