# Project configuration

Wisp reads `wisp.json` from the project root. `wisp init <name>` writes a working manifest for the installed runtime. Edit that file to change directories, command scope, intents, storage, databases, HTTP access, timers, and logging. Run `wisp check` after changes.

## Manifest fields

| Field | Required | Meaning |
| --- | --- | --- |
| `manifest_version` | Yes | Manifest format; use `1` |
| `name` | Yes | Nonempty project name |
| `version` | Yes | Project version in `major.minor.patch` form |
| `entry` | Yes | Main `.wisp` file relative to the project root |
| `runtime` | Yes | Supported Wisp version range. New projects use `">=0.1.0 <0.2.0"`, which works on every 0.1.x release; older ranges are still accepted |
| `discord.application_id` | Yes | Discord application ID, usually `${DISCORD_APPLICATION_ID}` |
| `discord.token` | Yes | Bot token, usually `${DISCORD_TOKEN}` |
| `discord.intents` | Yes | Gateway intent names; see [intents and permissions](https://github.com/Silverfox0338/Wisp/wiki/Discord-Intents-and-Permissions) |
| `discord.shards` | No | `"auto"` (the default) uses Discord's recommended shard count; a number from 1 to 1,000 fixes it. See [Sharding](https://github.com/Silverfox0338/Wisp/wiki/Sharding) |
| `discord.processes` | No | Processes that share the shards in `wisp run`, from 1 to 100; defaults to 1. More than 1 needs PostgreSQL, MySQL, or Redis storage |
| `discord.commands.directory` | Yes | Directory containing command scripts; subfolders are read too |
| `discord.commands.scope` | Yes | `"guild"` or `"global"` |
| `discord.commands.guild_id` | For guild scope | Test server ID, usually `${DISCORD_GUILD_ID}` |
| `events.directory` | Yes | Directory containing event and component handlers; subfolders are read too |
| `storage.engine` | For SQLite | `"sqlite"` |
| `storage.path` | For SQLite | SQLite database path under `data/` |
| `storage.connection` | Instead of SQLite | Name of a `databases` entry that holds all Wisp data |
| `databases.<name>.engine` | No | `"postgres"`, `"mysql"`, or `"redis"`; scripts use it as `db.<name>` |
| `databases.<name>.url` | With `databases` | Connection URL, usually an `${ENV}` reference |
| `http.allow` | No | Hosts that `http` calls may reach |
| `http.apis` | No | Named APIs with `base_url` and optional `headers`, `query`, `timeout_ms`, and `cache_seconds` |
| `scheduler.max_tasks` | No | How many `after`/`every` tasks can be pending at once, from 1 to 1,000; defaults to 32 |
| `files.directory` | No | Folder for `files.write` and the other `files` calls; defaults to `./files`. It can't be the project root, `data/`, or the commands or events folder |
| `logging.level` | No | `"debug"`, `"info"`, `"warn"`, or `"error"`; defaults to `"info"` |
| `packages` | No | Locally installed package versions and SHA-256 integrity hashes; managed by `wisp package` commands |

Unknown manifest fields fail validation. Paths cannot escape the project root, including through symlinks. A SQLite database must be under `data/`. `discord.processes` can't be more than a fixed `discord.shards`.

## Environment values

Use `${UPPER_CASE_NAME}` references for credentials and IDs. Wisp reads process environment variables and then fills missing values from a local `.env` file. An existing process environment value takes precedence. Keep `.env` and database files out of Git.

```text
DISCORD_APPLICATION_ID=your_application_id
DISCORD_TOKEN=your_bot_token
DISCORD_GUILD_ID=your_test_server_id
```

`wisp check` can validate scripts without populated secrets. `wisp doctor`, `wisp run`, `wisp dev`, and remote command operations need usable credentials. Guild-scoped projects also need a valid guild ID.

## Command registration

Guild scope is useful while testing because commands register in one server. `wisp commands diff` previews remote changes. `wisp commands sync` creates or updates commands managed by this project; it does not prune removed commands unless you use `--prune --yes`. Wisp keeps an ownership ledger in `.wisp/command-state.json` so it can distinguish its commands from unrelated remote commands. Keep that ledger when moving the project.

Changing command metadata requires another sync. Changing the manifest or Gateway intents requires restarting a running bot. See [Projects and CLI](https://github.com/Silverfox0338/Wisp/wiki/Projects-and-CLI) for the full command list.
