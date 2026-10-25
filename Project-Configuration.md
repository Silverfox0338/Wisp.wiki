# Project configuration

Wisp reads `wisp.json` from the project root. `wisp init <name>` writes a working manifest for the installed runtime. Edit that file to change directories, command scope, intents, storage, and logging. Run `wisp check` after changes.

## Manifest fields

| Field | Required | Meaning |
| --- | --- | --- |
| `manifest_version` | Yes | Manifest format; use `1` |
| `name` | Yes | Nonempty project name |
| `version` | Yes | Project version in `major.minor.patch` form |
| `entry` | Yes | Main `.wisp` file relative to the project root |
| `runtime` | Yes | Supported Wisp version range; use the range created by `wisp init` for your installed release |
| `discord.application_id` | Yes | Discord application ID, usually `${DISCORD_APPLICATION_ID}` |
| `discord.token` | Yes | Bot token, usually `${DISCORD_TOKEN}` |
| `discord.intents` | Yes | Gateway intent names; see [intents and permissions](https://github.com/Silverfox0338/Wisp/wiki/Discord-Intents-and-Permissions) |
| `discord.commands.directory` | Yes | Directory containing slash command scripts |
| `discord.commands.scope` | Yes | `"guild"` or `"global"` |
| `discord.commands.guild_id` | For guild scope | Test server ID, usually `${DISCORD_GUILD_ID}` |
| `events.directory` | Yes | Directory containing event and component handlers |
| `storage.engine` | Yes | `"sqlite"` |
| `storage.path` | Yes | SQLite database path under `data/` |
| `logging.level` | No | `"debug"`, `"info"`, `"warn"`, or `"error"`; defaults to `"info"` |
| `packages` | No | Locally installed package versions and SHA-256 integrity hashes; managed by `wisp package` commands |

Unknown manifest fields fail validation. Paths cannot escape the project root, including through symlinks. The storage database must be under `data/`.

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
