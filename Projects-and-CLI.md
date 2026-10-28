# Projects and CLI

## Project layout

`wisp init my-bot` creates a layout like this:

```text
my-bot/
  AGENTS.md          guide for AI coding agents
  .env.example
  .gitignore
  wisp.json          project settings
  main.wisp          startup code, such as on ready:
  commands/ping.wisp one command per file
  events/            one event or component handler per file
  tests/smoke.test.wisp
  data/              the SQLite database
```

Put each command in its own file under `commands/`, and each event or component handler under `events/`. Subfolders such as `commands/economy/daily.wisp` are fine, and folders whose names start with a dot are skipped. A command file can have helper `function`s, `let`, and `import` lines above its command.

Shared code goes in modules anywhere in the project, such as `utils/shop.wisp`. SQLite files belong under `data/`, and files that scripts write go in `files/`.

## Configuration

`wisp.json` sets the project name and version, runtime range, Discord credentials and Gateway intents, command scope, event directory, storage path, and logging level. The generated project uses guild commands so changes appear in a test server.

```json
{
  "manifest_version": 1,
  "name": "my-bot",
  "version": "0.1.0",
  "entry": "main.wisp",
  "runtime": ">=0.1.0 <0.2.0",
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

This example is what `wisp init` writes on Wisp 0.1. The runtime range `>=0.1.0 <0.2.0` keeps working on every 0.1.x release. Older ranges such as `>=0.0.10 <0.0.11` are still accepted. See [Project configuration](https://github.com/Silverfox0338/Wisp/wiki/Project-Configuration) for every field. Credentials use `${UPPER_CASE_NAME}` references from the process environment or a local `.env` file.

## Common commands

| Command | Purpose |
| --- | --- |
| `wisp init <name>` | Create a project |
| `wisp version` | Show the installed runtime version |
| `wisp doctor` | Check Node, credentials, configuration, SQLite, sharding, and common setup problems |
| `wisp check` | Validate scripts and metadata offline, and warn about values a handler won't have |
| `wisp check --verbose` | Show discovered files and module count |
| `wisp check --json` | Return machine-readable check status |
| `wisp test` | Run `.test.wisp` and supported JavaScript tests offline |
| `wisp test --trace` | Write HTML and JSON execution traces for Wisp tests |
| `wisp fmt` | Tidy spacing in every `.wisp` file; it never changes what the code means |
| `wisp fmt --check` | List files that need formatting and exit with code 1, for CI |
| `wisp commands list` | List local command definitions |
| `wisp commands diff` | Compare local and remote commands |
| `wisp commands sync` | Register or update commands owned by this project |
| `wisp commands sync --prune --yes` | Also remove owned commands no longer defined locally |
| `wisp run` | Connect without changing remote commands; starts several processes when `discord.processes` is above 1 |
| `wisp run --debug` | Run with debug timing logs |
| `wisp dev` | Run with script reload and execution traces |
| `wisp build` | Validate and copy project files to `dist/` |
| `wisp storage migrate --from <db> --to <name> --yes` | Copy all Wisp data from SQLite to a named database |
| `wisp package list` | List installed local packages and their integrity hashes |
| `wisp package add <path>` | Install a local Wisp package |
| `wisp package remove <name>` | Remove a local Wisp package |

`wisp commands sync --prune --yes` also removes commands previously managed by this project that no longer exist locally. It preserves unrelated remote commands. Review `commands diff` before syncing.

`wisp fmt` leaves `markdown:` blocks exactly as written. If formatting would change what a file means, it leaves that file alone. The VS Code extension uses the same formatter for **Format Document**.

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
| `mock.press(name, settings)` | Click a button, pick from a select, or submit a modal, and return the handler's replies |
| `mock.members(list)` | Set the fake members behind `guild.members()`, `guild.member(id)`, and user names |
| `mock.shards(list)` | Set what `bot.shards()` returns |
| `mock.httpRespond`, `mock.dbRespond` | Answer web API and database calls; see [Databases and APIs](https://github.com/Silverfox0338/Wisp/wiki/Databases-and-APIs) |

`mock.press` settings are:
- `state`: the button's saved state;
- `values`: the picked options, for a select;
- `fields`: the submitted text, for a modal;
- `user`: the member ID doing the clicking;
- `kind`: which kind of handler, when a button and a select share a name.

Handlers get `guild` and `user`, just as in Discord:

```wisp
mock.members([{"id": "1", "name": "Kuro"}, {"id": "2", "name": "Helper"}])
let replies = mock.press("buy", {"state": {"item": "sword"}, "user": "2"})
assert.ok(replies[0].content.contains("Helper"))
assert.equal(mock.press("color", {"values": ["red"]})[0].content, "You picked red")
```

```wisp
assert.equal(mock.run("daily")[0].content, "Claimed!")
assert.ok(mock.run("daily")[0].content.contains("Slow down!"))
mock.advance(86400)
assert.equal(mock.run("daily")[0].content, "Claimed!")
```

Commands follow their cooldowns in tests just as they do in Discord. `wisp test --trace` and `wisp dev` write HTML and JSON execution traces under `.wisp/traces/`. Traces may contain script results, so keep them private.

The `.wisp/command-state.json` ledger records commands owned by the project. Keep it with the project when moving a bot to another machine.
