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

Delays can be computed expressions in Wisp 0.0.6. Tasks run in memory, do not survive a restart, and do not replay missed executions. A successful `wisp dev` reload replaces tasks from the previous script generation.

## Local packages

Use `wisp package add <local-path>` to copy a local Wisp package into a project. `wisp package list` shows installed packages, and `wisp package remove <name>` removes one. The manifest records each package's version and integrity hash. That hash detects local changes; review a package's source before installing it.
