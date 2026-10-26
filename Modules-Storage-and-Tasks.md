# Modules, storage, and tasks

## Share code with modules

Import a local `.wisp` file by relative path. The filename becomes its namespace; `as name` can choose another namespace.

In `commands/hello.wisp`:

```wisp
import "../utils/formatting.wisp"

command "hello":
    description "Say hello"
    execute:
        reply formatting.greet(interaction.user.name)
```

In `utils/formatting.wisp`:

```wisp
export let prefix = "Hello"

export function greet(name):
    return "{prefix}, {name}!"
```

Only exported names are visible to callers. `wisp check` detects missing files and circular imports. Imported code runs with the same Wisp host APIs as its caller; it does not gain Node or shell access.

## Store bot data

The project manifest places the SQLite database under `data/`. Use `storage.get`, `set`, `delete`, and `has` for values. `storage.increment` updates a counter atomically. `sharedGet`, `sharedSet`, and `sharedIncrement` use a project-wide scope shared by commands, component handlers, and tasks.

```wisp
let count = storage.increment("uses", 1)
reply "Used {count} times"
```

Keep the database private and back it up with its WAL files while the bot is stopped, or use SQLite's backup API. Deleting the database removes stored values and persistent component state.

## Schedule work

`after` runs once after a delay; `every` repeats. Tasks are named so they can be cancelled with `scheduler.cancel(name)`.

```wisp
every "heartbeat" 60 seconds:
    log.info("Still running")
```

Delays can be computed expressions.

### Timers survive restarts

Each pending task is saved to storage and re-armed when the bot starts again. Runs that fall due while the bot is offline are skipped: a missed `after` is dropped, and a missed `every` picks up at its next interval. Scheduling the same name again replaces the saved task. If a saved task's code has been deleted, it's removed with a warning in the log. A `wisp dev` reload keeps saved tasks and re-arms them against the new scripts.

A restarted bot finds a task's code by its name, so two different `after` or `every` blocks can't share a name; `wisp check` reports it.

### Per-user timers and task data

Task names can include `{values}`, so each user can have their own timer. A task body runs on its own and doesn't see the variables of the command that scheduled it, so pass what it needs with `with {...}` and read it back as `task.data`. `task.name` is the filled-in name.

```wisp
after "remind-{interaction.user.id}" options.minutes * 60 seconds with {"channel": interaction.channelId, "user": interaction.user.id}:
    discord.send(task.data.channel, "<@{task.data.user}> here's your reminder!")
```

At most 32 tasks can be pending at once. Set `"scheduler": {"max_tasks": 200}` in `wisp.json` to allow up to 1,000. Saved tasks move with `wisp storage migrate`.

## Local packages

Use `wisp package add <local-path>` to copy a local Wisp package into a project. `wisp package list` shows installed packages, and `wisp package remove <name>` removes one. The manifest records each package's version and integrity hash. That hash detects local changes; review a package's source before installing it.
