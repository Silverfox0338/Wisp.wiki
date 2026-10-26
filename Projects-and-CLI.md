# Projects and CLI

## Project layout

`wisp init my-bot` creates a layout like this:

```text
my-bot/
  .env.example
  .gitignore
  wisp.json
  main.wisp
  commands/ping.wisp
  tests/smoke.test.wisp
  events/
  data/
```

Put each command in its own file under `commands/`. Event and component handlers belong in `events/`. Local modules can be imported by scripts. SQLite files belong under `data/`.

## Configuration

`wisp.json` sets the project name and version, runtime range, Discord credentials and Gateway intents, command scope, event directory, storage path, and logging level. The generated project uses guild commands so changes appear in a test server.

```json
{
  "manifest_version": 1,
  "name": "my-bot",
  "version": "0.0.8",
  "entry": "main.wisp",
  "runtime": ">=0.0.8 <0.0.9",
  "discord": {
    "application_id": "${DISCORD_APPLICATION_ID}",
    "token": "${DISCORD_TOKEN}",
    "intents": ["guilds"],
    "commands": {
      "directory": "./commands",
      "scope": "guild",
      "guild_id": "${DISCORD_GUILD_ID}"
    }
  },
  "events": {"directory": "./events"},
  "storage": {"engine": "sqlite", "path": "./data/bot.db"},
  "logging": {"level": "info"}
}
```

This example reflects Wisp 0.0.8. Use the version and runtime range created by `wisp init` if you are working with another release. Credentials use `${UPPER_CASE_NAME}` references from the process environment or a local `.env` file.

## Common commands

| Command | Purpose |
| --- | --- |
| `wisp init <name>` | Create a project |
| `wisp version` | Show the installed runtime version |
| `wisp doctor` | Check Node, credentials, configuration, SQLite, and common setup problems |
| `wisp check` | Validate scripts and metadata offline |
| `wisp check --verbose` | Show discovered files and module count |
| `wisp check --json` | Return machine-readable check status |
| `wisp test` | Run `.test.wisp` and supported JavaScript tests offline |
| `wisp test --trace` | Write HTML and JSON execution traces for Wisp tests |
| `wisp commands list` | List local command definitions |
| `wisp commands diff` | Compare local and remote commands |
| `wisp commands sync` | Register or update commands owned by this project |
| `wisp commands sync --prune --yes` | Also remove owned commands no longer defined locally |
| `wisp run` | Connect without changing remote commands |
| `wisp run --debug` | Run with debug timing logs |
| `wisp dev` | Run with script reload and execution traces |
| `wisp build` | Validate and copy project files to `dist/` |
| `wisp package list` | List installed local packages and their integrity hashes |
| `wisp package add <path>` | Install a local Wisp package |
| `wisp package remove <name>` | Remove a local Wisp package |

`wisp commands sync --prune --yes` also removes commands previously managed by this project that no longer exist locally. It preserves unrelated remote commands. Review `commands diff` before syncing.

`wisp build` copies scripts, imported modules, installed packages, and the manifest to `dist/` with SHA-256 metadata. It is a validated project bundle, not a standalone executable. `wisp dev` keeps the last valid script generation when a reload fails. Sync commands again after changing slash command metadata; restart after changing the manifest or Gateway intents.

## Offline tests and traces

Place tests under `tests/` with a `.test.wisp` suffix. The test runner uses a temporary SQLite database and a fake Discord REST client:

```wisp
mock.respond("POST", "/channels/42/messages", {"id": "99"})
let sent = discord.send("42", "Hello")
assert.equal(sent.id, "99")
assert.called("POST", "/channels/42/messages")
```

Use `mock.fail(method, path, status, code)` to simulate an API failure, `mock.run(commandName, options)` to invoke a command, and `mock.runEvent(eventName, data)` to invoke matching event handlers. Name a subcommand by its path, such as `mock.run("config roles add", {...})`.

Other helpers cover the newer command features:

| Helper | Use |
| --- | --- |
| `mock.suggest(command, option, typed)` | Run an option's `suggest:` block and return its choices |
| `mock.runUser(name, target)` / `mock.runMessage(name, target)` | Run a context menu command against a fake target map |
| `mock.advance(seconds)` | Move the fake clock forward, for example to end a cooldown |
| `mock.as(userId)` | Run later commands as a different fake user |
| `mock.tasks()` / `mock.runTask(name)` | List scheduled tasks, or run one now |

```wisp
assert.equal(mock.run("daily")[0].content, "Claimed!")
assert.ok(mock.run("daily")[0].content.contains("Slow down!"))
mock.advance(86400)
assert.equal(mock.run("daily")[0].content, "Claimed!")
```

Commands follow their cooldowns in tests just as they do in Discord. `wisp test --trace` and `wisp dev` write HTML and JSON execution traces under `.wisp/traces/`. Traces may contain script results, so keep them private.

The `.wisp/command-state.json` ledger records commands owned by the project. Keep it with the project when moving a bot to another machine.
