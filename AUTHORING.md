# JPPrison Docs — redesign authoring guide (internal)

This repository is being **rebuilt from scratch** for
<https://nameeees.github.io/jpprison-docs/>: a brand-new custom theme (no
Material for MkDocs), a new information architecture, and every page rewritten
into a consistent structure.

Read this whole file before writing. It is the contract between the writers
and the Lead. When in doubt: **accuracy first, then clarity, then polish.**

---

## 1. Ground rules

1. **Only touch the files assigned to you.** Never edit `mkdocs.yml`, anything
   under `theme/`, `docs/assets/`, `docs/index.md`, `AUTHORING.md`, or pages
   owned by another writer. The Lead owns the theme, navigation and home page.
2. **English only**, American spelling. The live site is English.
3. **Never invent features, commands, permissions or placeholders.** This
   documents a real, shipped plugin. Use the existing pages and repository
   sources listed in `8. If a fact is uncertain, keep the existing wording or
   leave it out — a missing sentence is fine, a fabricated one is not.
4. **Every page must be complete**: frontmatter, one `#` title, an intro, the
   content sections, and a `## Related` card block at the end. No `TODO`, no
   "coming soon", no placeholder text.
5. **Use the page map in `2 for links.** Never link to old paths that are being
   deleted (`features.md`, `getting-started/*`, `reference/commands.md`,
   `reference/placeholders.md`, `developer/api.md`).
6. **Tables over walls of prose** for reference material. Code fences with a
   language and a `title` annotation for every config sample.
7. Keep commands, permissions, placeholders and YAML keys in backticks exactly
   as they appear in the sources: `/jpprison reload`, `jpprison.user`,
   `%jpprison_blocks_mined%`, `autosell.yml`.

---

## 2. Page map (the full site)

Paths are relative to `docs/`. The nav is configured by the Lead; use these
exact paths in links. **H1 of each page = the title shown here.**

| # | Path | H1 / title | Section | Owner |
|---|------|-----------|---------|-------|
| 1 | `index.md` | (custom landing page) | Home | Lead |
| 2 | `start/index.md` | Start here | Start | W1 |
| 3 | `start/installation.md` | Installation | Start | W1 |
| 4 | `start/quick-start.md` | Quick start | Start | W1 |
| 5 | `start/concepts.md` | Core concepts | Start | W1 |
| 6 | `start/configuration.md` | Configuration | Start | W1 |
| 7 | `start/updating.md` | Updating & migrations | Start | W1 |
| 8 | `guides/index.md` | All systems | Guides | W1 |
| 9 | `guides/pickaxe.md` | Pickaxe & enchants | Guides | W1 |
| 10 | `guides/economies.md` | Economies | Guides | W1 |
| 11 | `guides/autosell.md` | Autosell | Guides | W2 |
| 12 | `guides/bombs-drills.md` | Bombs & drills | Guides | W2 |
| 13 | `guides/autominer.md` | Autominer | Guides | W2 |
| 14 | `guides/minions.md` | Minions | Guides | W2 |
| 15 | `guides/robots.md` | Robots | Guides | W2 |
| 16 | `guides/pets.md` | Pets | Guides | W2 |
| 17 | `guides/gear.md` | Shards, runes & armors | Guides | W2 |
| 18 | `guides/loot.md` | Loot chests & crates | Guides | W2 |
| 19 | `guides/luckyblocks-milestones.md` | LuckyBlocks & milestones | Guides | W3 |
| 20 | `guides/power.md` | Prestige, momentum & boosts | Guides | W3 |
| 21 | `guides/progression.md` | Quests, stats & earnings | Guides | W3 |
| 22 | `guides/worldguard.md` | Regions, zones & protection | Guides | W3 |
| 23 | `reference/commands/player.md` | Player commands | Reference | W4 |
| 24 | `reference/commands/admin.md` | Admin commands | Reference | W4 |
| 25 | `reference/commands/items.md` | Item deliveries | Reference | W4 |
| 26 | `reference/commands/formats.md` | Formats & limits | Reference | W4 |
| 27 | `reference/permissions.md` | Permissions | Reference | W3 |
| 28 | `reference/placeholders/index.md` | Placeholders | Reference | W4 |
| 29 | `reference/placeholders/player.md` | Player & pickaxe | Reference | W4 |
| 30 | `reference/placeholders/economies.md` | Economies & enchants | Reference | W4 |
| 31 | `reference/placeholders/systems.md` | Systems | Reference | W4 |
| 32 | `reference/placeholders/tops.md` | Leaderboards & quests | Reference | W4 |
| 33 | `reference/files.md` | Configuration files | Reference | W3 |
| 34 | `reference/menus.md` | Menus | Reference | W3 |
| 35 | `developer/index.md` | Developer API | Developer | W5 |
| 36 | `developer/economy-api.md` | Economy API | Developer | W5 |
| 37 | `developer/events.md` | Events | Developer | W5 |
| 38 | `developer/worldguard.md` | WorldGuard & zones | Developer | W5 |
| 39 | `changelog.md` | Changelog | Changelog | W5 |

What each section is for:

- **Start** — a first-time server owner's path: what JPPrison is, how to
  install it, the 10-minute setup, the mental model (data files, reloads,
  economies, the WorldGuard gate), and configuration/updating.
- **Guides** — one page per system, written for an admin who wants to configure
  it *and* for a player who wants to understand it. The index is a card grid
  linking every guide.
- **Reference** — exhaustive lookup content: commands, permissions,
  placeholders, files, menus, formats.
- **Developer** — the public API for other plugins (economy bridge, events,
  WorldGuard flag/zones). No build internals, no NMS.
- **Changelog** — keep the history exactly; only formatting/frontmatter.

---

## 3. Frontmatter

Every page starts with YAML frontmatter. Only these keys:

```yaml
---
description: One short sentence shown under the title and in search results. 80-160 chars.
icon: pickaxe            # optional; from the list below
filter: true             # optional; only for reference pages with big tables
---
```

- `description` is required (plain sentence, no markup).
- `icon` renders a small icon next to the H1. Allowed values:
  `pickaxe, coins, cart, bomb, drill, bot, users, paw, gem, shield, chest, package, crown, flame, zap, chart, target, compass, terminal, code, book, layers, key, sparkles, clock, cpu, database, globe, plug, refresh, trophy, box, gauge, scroll, download, check, arrow-right, wand, star, settings, search, copy, map, axe, hammer`.
- `filter: true` adds a live "Filter this page" box that filters table rows as
  you type. Use it on commands, permissions, placeholders, files, menus and
  formats pages. Write those pages as **tables** so the filter is useful.
- Do **not** add a `title:` key: the H1 is the title.

---

## 4. Components (exact syntax)

The theme is custom; these are the only "special" blocks. Everything else is
normal Markdown. Keep the markup exactly as shown (classes are styled by the
theme).

### Lead paragraph

The first paragraph right after the H1 is styled large automatically — write
1-2 sentences that say what this page is and why it matters. No markup.

### "At a glance" facts

```html
<div class="glance" markdown>
- **Config file** — `autosell.yml`
- **Reload** — `/jpprison reload`
- **Feature flag** — `features.autosell`
- **Related guide** — [Economies](economies.md)
</div>
```

Use 3-5 facts, always the same kinds when relevant: config file, command,
permission, feature flag, optional integration.

### Cards (link grids)

```html
<div class="cards" markdown>
- [**Pickaxe & enchants**](pickaxe.md)

    35 enchantments with upgrade menus, per-enchant prestige and break effects.

- [**Economies**](economies.md)

    Tokens, gems and any currency you invent — own command, symbol and top list.
</div>
```

Two or three cards per row on desktop; the whole card is clickable.
Optionally prefix the link with an icon:

```html
- <span class="ico" data-i="pickaxe"></span> [**Pickaxe & enchants**](pickaxe.md)
```

### Check lists

```html
<div class="checks" markdown>
- One jar for every Minecraft version
- No required plugins
- Fully data-driven, reloadable with `/jpprison reload`
</div>
```

### Steps (raw HTML, no Markdown inside)

```html
<div class="steps">
<div class="step"><h3>Install the jar</h3><p>Drop <code>JPPrison.jar</code> into <code>plugins/</code> and restart.</p></div>
<div class="step"><h3>Flag your mine</h3><p>Run <code>/rg flag &lt;region&gt; jpprison-enchants allow</code>.</p></div>
</div>
```

### Split (text + code side by side)

```html
<div class="split" markdown>
<div class="split__text" markdown>
### Configure it in YAML
Edit the file and run `/jpprison reload`. No restart, no recompile.
</div>
<div class="split__code" markdown>
```yaml title="enchants/meteor.yml"
id: meteor
name: Meteor
max-level: 25
```
</div>
</div>
```

(Use real backticks for the inner code fence; the outer block above is just an
illustration.) Use `split` for "how it works / what the file looks like" pairs.

### Admonitions

```markdown
!!! tip "Sell prices per block"
    Prices live in `autosell.yml`; changes apply on reload.
```

Supported types: `note`, `tip`, `info`, `warning`, `danger`, `success`,
`example`, `quote`, `abstract`. Use `???` instead of `!!!` for collapsible
blocks (sparingly).

### Badges, buttons, keys

```html
<span class="badge">New in 1.0</span>
<span class="badge badge--gold">Premium</span>
```

```markdown
[Install JPPrison](start/installation.md){ .btn .btn--primary }
[Read the concepts](start/concepts.md){ .btn }
```

Inline keys: `<kbd>Ctrl</kbd> + <kbd>K</kbd>`.

### Tables

Normal Markdown tables. Keep them narrow (2-4 columns) — wide tables scroll.
Group reference pages by H2, one table per group, and add `filter: true` to
the frontmatter.

### Code

Always give a language; add a `title` when it is a file:

```markdown
```yaml title="config.yml"
features:
  quests: true
```
```

Languages used on the site: `yaml`, `bash`, `text`, `java`, `json`,
`properties`.

---

## 5. Writing style

- Address the reader as **you**; the plugin is **JPPrison** (never "the
  plugin" when the name fits).
- Short paragraphs (2-4 sentences) and concrete verbs. Bold the key term at the
  start of a list item, not the whole sentence.
- Headings in **sentence case** (`## How players use it`), no numbering, no
  trailing punctuation.
- Explain *why*, not only *what*: "Runs inside your flag region, so nothing
  outside the mine is ever affected."
- One idea per bullet; no marketing fluff, no emoji, no exclamation marks.
- Keep compatibility facts exact: **Minecraft 1.8.8 through the latest
  release**, **Java 8+**, **SQLite (zero-config)**, optional WorldGuard 6/7+,
  Vault, PlaceholderAPI. No NMS, no required dependencies.
- License: **free with attribution, no resale** (credit MrDriz_).

---

## 6. Page blueprints

### Start page

1. H1, lead paragraph.
2. `<div class="glance">` (3-4 facts).
3. What it is / what the reader will do.
4. Steps or cards leading to the next page.
5. `## Related` cards (2-3 links).

### Guide page

1. H1, lead paragraph (what the system does for players).
2. `glance` block (config file, command, permission, feature flag).
3. `## What players get` — bullets/cards of the player-facing value.
4. `## How it works` — mechanics, in order, with a code/YAML sample
   (use `split` for a config sample).
5. `## Configure it` — the YAML fields that matter, with a real example.
6. `## Commands & permissions` — table linking to the command reference.
7. `## Good to know` — 2-4 admonition tips (gating, edge cases, reload).
8. `## Related` cards (3 links to neighbouring guides/reference).

Target 500-900 words per guide (the reference pages can be longer).

### Reference page

1. H1, lead paragraph, `filter: true` frontmatter.
2. Short "how to read this page" note (1-2 sentences).
3. H2 per group; each group: intro line + Markdown table.
4. Detail sections (`###`) only where behavior needs explanation.
5. `## Related` cards.

Command/permission tables: `| Command | Permission | What it does |`.
Placeholder tables: `| Placeholder | Description |` (examples inside the
description, in backticks).

### Developer page

1. H1, lead paragraph, glance facts (class names, null-safety).
2. Runnable Java snippets with imports implied.
3. Methods/fields as bullet lists or tables.
4. `## Related` cards.

---

## 7. Deletions (only your own)

- **W1**: delete `docs/getting-started/installation.md`, `docs/getting-started/quick-start.md`,
  `docs/getting-started/configuration.md` (and the now-empty `getting-started/` folder)
  plus `docs/features.md` once the replacements exist.
- **W4**: delete `docs/reference/commands.md` and
  `docs/reference/placeholders.md` (old monoliths) once the new pages exist.
- **W5**: delete `docs/developer/api.md` once the new developer pages exist.
- Nobody deletes `docs/index.md`, `docs/changelog.md`, `docs/assets/`.

---

## 8. Source material (accuracy)

Read the existing pages before overwriting them — they are the current,
reviewed documentation:

- `docs/features.md` (24 systems, player-facing summaries)
- `docs/getting-started/*.md` (install, quick start, config)
- `docs/reference/commands.md` (all commands, permissions, formats, errors)
- `docs/reference/placeholders.md` (all placeholders)
- `docs/developer/api.md` (API, events, WG flag, zones)
- `docs/changelog.md` (version history)

Repository root sources (one level up from this docs repo, in the plugin repo
`JPPrison2/`):

- `README.md`, `FEATURES.txt`, `comandos.txt`, `placeholders-papi.txt`,
  `BALANCE.md`, `CHANGELOG.md`
- `AGENTS.md` — the deepest technical reference. Grep it for the system you are
  writing about; it has exact file names, keys, commands and defaults.
- `src/main/resources/` — the shipped YAML files and their comments.

When sources disagree, prefer the code/resources + `AGENTS.md`, then the
existing docs prose.

---

## 9. Definition of done

- All assigned pages exist, with frontmatter, H1, intro, sections, `## Related`
  cards, and no leftover placeholder text.
- All links point to paths from `2 (or `#anchors` on the same page).
- Tables are valid Markdown; code fences have languages.
- Nothing outside your assignment was modified.
- Report back: files written, files deleted, any fact you were unsure about.
