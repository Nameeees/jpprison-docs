---
description: Update JPPrison safely — replace the jar with the server stopped, let automatic config migrations run, and keep recoverable backups of data and settings.
icon: refresh
---

# Updating & migrations

Updating JPPrison is a jar swap: the plugin migrates every configuration file to the new version on startup while keeping your edits and comments. Backups make the whole data folder recoverable if something goes wrong.

<div class="glance" markdown>
- **Player data** — `data.db` (SQLite)
- **Backups** — `backups/*.zip`, or `/jpprison backup`
- **Migration** — automatic on startup and `/jpprison reload`
- **Version key** — `config-version` in every data file
</div>

## Update checklist

<div class="steps">
<div class="step"><h3>Back up</h3><p>Run <code>/jpprison backup</code> or copy the whole <code>plugins/JPPrison/</code> folder.</p></div>
<div class="step"><h3>Stop the server</h3><p>Replace the jar only while the server is stopped, so the JVM never keeps the old file open.</p></div>
<div class="step"><h3>Swap the jar</h3><p>Delete the old <code>JPPrison-&lt;version&gt;.jar</code> and put the new one in <code>plugins/</code>.</p></div>
<div class="step"><h3>Start and read the log</h3><p>Start the server and check the console for <code>[migration]</code> lines.</p></div>
<div class="step"><h3>Review, then reload</h3><p>Edit the new options if you want to change them, and run <code>/jpprison reload</code>.</p></div>
</div>

The optional console update checker can tell you when a newer release exists. It is off by default: set `update-checker.enabled: true` and point `update-checker.url` at a version file or a release API, then reload.

## How migrations work

Every data file carries a `config-version` key. On startup and on every `/jpprison reload`, the migrator reads each file and runs the step-wise migrations up to the version the plugin expects:

- **Only changed keys are touched.** Unrelated values stay exactly as you wrote them.
- **Renames keep your value.** When a key moves or is renamed, your value follows it.
- **New keys arrive with their documented defaults**, so a fresh option never needs a hand-written entry.
- **Removed keys are dropped** from the file; features that no longer exist leave no dead sections behind.
- **Comments survive.** The previous file's comment blocks and inline comments are re-injected by YAML path, so the file stays documented.
- **Idempotent.** Restarting or reloading again changes nothing; running migrations twice is safe.

!!! tip "You never need to delete a config to get new options"
    Update the jar, start the server, and the new keys are there. If a value of yours disagrees with a new default, the migrator keeps yours.

## Backups

Backups are zips in `plugins/JPPrison/backups/` named `backup-<timestamp>.zip`. Each one contains the SQLite database plus the settings files, including the per-thing folders such as `economies/`, `enchants/`, `menus/`, `robots/` and `crates/`. The database is flushed and its write-ahead log is checkpointed before the copy, so the snapshot is complete.

| Setting | Default | What it does |
|---|---|---|
| `backups.enabled` | `true` | Turns automatic backups on or off. |
| `backups.interval-hours` | `24` | How often a scheduled backup runs. |
| `backups.on-start` | `true` | Creates a backup shortly after server start. |
| `backups.keep` | `7` | How many backups to keep; older zips are pruned. |

To restore, stop the server, extract the chosen zip over `plugins/JPPrison/` (the archive is flat: `data.db` and the YAML files sit at its root) and start the server.

## Updating across Minecraft versions

The same jar runs from Minecraft 1.8.8 through the latest release, so a Minecraft update does not need a new JPPrison build. Stop the server, update the server software and keep the plugin jar and data folder in place. WorldGuard users should keep their WorldGuard and WorldEdit versions matched to the server.

## Rolling back

If a new release does not behave as expected, stop the server, put the previous jar back and restore the backup taken before the update. Data written by a newer version may include keys or tables an older jar does not know, so the backup is the reliable way back. Report the issue with the server version and the relevant console log.

## Related

<div class="cards" markdown>
- [**Configuration**](configuration.md)

    The file map, the 28 feature flags and what a reload applies.

- [**Installation**](installation.md)

    Requirements and the files the first start generates.

- [**Configuration files**](../reference/files.md)

    The per-file, per-key reference for everything JPPrison generates.
</div>
