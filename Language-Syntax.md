# Language syntax

This page lists the forms accepted by Wisp 0.0.8. The [language guide](https://github.com/Silverfox0338/Wisp/wiki/Language) has a shorter introduction, and the [API reference](https://github.com/Silverfox0338/Wisp/wiki/API-Reference) lists callable functions and value methods.

## Files and blocks

Use four spaces per indentation level. A colon starts a block, and a newline ends a statement. Tabs are rejected. A `#` starts a line comment. Commands and event handlers normally live in separate `.wisp` files under their configured directories.

```wisp
command "ping":
    description "Check whether the bot is running"
    execute:
        reply "Pong!"
```

## Commands and options

A command needs one `description` and one final `execute` block. Options go before `execute`. Available option types are `string`, `integer`, `number`, `boolean`, `user`, `role`, and `channel`.

```wisp
command "greet":
    description "Greet someone"
    permission: manage_messages
    option who:
        type: user
        description: "Person to greet"
        required: true
    execute:
        reply "Hello, {options.who.name}!"
```

Required options must come before optional ones. A command may set `timeout` in milliseconds. `permission` accepts a named command permission; `default_member_permissions` accepts a decimal permission bitfield. Use one of those permission forms per command.

## Subcommands and groups

Split a command into subcommands such as `/config set` and `/config roles add`. A command with subcommands keeps its description but has no `execute` or options of its own; each subcommand has its own description, options, and `execute`. A `group` holds related subcommands. Groups can't be nested.

```wisp
command "config":
    description "Server settings"

    subcommand "set":
        description "Change a setting"
        option key:
            type: string
            required: true
        execute:
            reply "Set {options.key}"

    group "roles":
        description "Auto-role settings"
        subcommand "add":
            description "Add an auto-role"
            option role:
                type: role
                required: true
            execute:
                reply "Added {options.role.mention}"
```

`interaction.subcommand` and `interaction.group` name the subcommand that ran. `permission`, `timeout`, `defer`, and `cooldown` set on the command apply to all of its subcommands. Discord allows up to 25 subcommands and groups per command, and 25 subcommands per group.

## Suggestions (autocomplete)

A `suggest:` block on a `string`, `integer`, or `number` option shows live suggestions while the user types. Inside the block, `typed` is the text typed so far and `options` holds the other values entered. Return a list of values, or of `{"name": ..., "value": ...}` maps when the label should differ from the value. Wisp keeps the first 25 suggestions. If the block fails or takes longer than 2.5 seconds, the user sees an empty list and the error is logged. An option can't have both `choices` and `suggest:`.

```wisp
command "weather":
    description "Show the weather"
    option city:
        type: string
        required: true
        suggest:
            let found = []
            for city in ["Berlin", "Lisbon", "Oslo"]:
                if city.lower().contains(typed.lower()):
                    found.append(city)
            return found
    execute:
        reply "Weather for {options.city}"
```

## Context menu commands

`user command "Name":` and `message command "Name":` add entries to Discord's right-click **Apps** menu. Their names can contain spaces and capitals. They take no description or options. `target` is the user (a guild member when available) or the message that was right-clicked.

```wisp
user command "Report user":
    execute:
        reply "Reported {target.mention}" ephemeral: true

message command "Quote":
    execute:
        reply "> {target.content}"
```

A context menu command can share its name with a slash command.

## Cooldowns

`cooldown: 24 hours per user` limits how often a command can be used. The units are `seconds`, `minutes`, `hours`, and `days`, and the scope is `per user` (the default), `per guild`, or `per channel`. A cooldown can be from 1 second to 7 days. It works on slash commands, subcommands, and context menus. A subcommand's own cooldown replaces the command's cooldown for that subcommand.

```wisp
command "daily":
    description "Claim your daily coins"
    cooldown: 24 hours per user
    execute:
        reply "Claimed!"
```

If someone uses the command too soon, Wisp replies privately with "Slow down! You can use /daily again…" and a live Discord timestamp, and the command doesn't run. Cooldowns are kept in storage, so they still apply after a restart.

## Declarations and statements

| Form | Purpose |
| --- | --- |
| `let name = expression` | Declare a scoped variable |
| `name = expression` | Assign an existing name, or create one in the current scope |
| `name += expression` | Update in place; also `-=`, `*=`, and `/=` |
| `map.field = expression`, `list[index] = expression` | Change a map field or list item; a missing map field starts at 0 for `+=` |
| `break`, `continue` | Leave a loop, or skip to its next item; `wisp check` reports them outside a loop |
| `global name = expression` | Write the invocation root scope |
| `function name(arg, optional = value):` | Define a function |
| `return expression` | Return from a function or command |
| `import "../utils/file.wisp"` | Import a local Wisp module by relative path |
| `export let name = expression` | Expose a module value |
| `export function name(arg):` | Expose a module function |
| `raise "message"` | Create a runtime error |

Functions capture their surrounding scope. Modules are isolated per command or event invocation and expose only explicitly exported names. Imports cannot escape the project root or load JavaScript modules.

## Control flow

```wisp
if count > 10:
    log.info("Many")
elif count > 0:
    log.info("Some")
else:
    log.info("None")

for item in items:
    log.info(item)

while count < 10:
    count += 1

match status:
    when "open", "pending":
        log.info("Still going")
    when "closed":
        log.info("Done")
    else:
        log.info("Unknown")
```

`match` compares its value with each `when` list in order and runs the first match, or `else:` when nothing matches. `else:` is optional. `for` can walk a list or map. Map iteration yields `{key, value}` entries. `while` loops and function calls have runtime limits. Use `try:` followed by `catch error:` to handle an error; the error includes `code`, `message`, `file`, `line`, and `column`.

## Values and operators

Literals include strings, finite numbers, `true`, `false`, `null`, lists, and maps. Lists and maps may span lines and may have trailing commas.

| Operator | Meaning |
| --- | --- |
| `+`, `-`, `*`, `/` | Arithmetic; `+` also joins two strings |
| `%` | Remainder, always the sign of the right side: `-1 % 3` is `2` |
| `==`, `!=`, `<`, `<=`, `>`, `>=` | Comparison; lists and maps are compared by identity |
| `in`, `not in` | A list item (compared by contents), a map key, or text inside text |
| `not`, `and`, `or` | Boolean logic; `or` also provides a fallback for `null` |
| `??` | Fallback only when the left value is `null` |
| `value.field`, `value[index]` | Property and index access |

Strings interpolate expressions with `{expression}`. Use `{{` and `}}` for literal braces. Conditions must evaluate to booleans. `range(end)` and `range(start, end, step)` return bounded integer lists with an exclusive end.

## Replies and interactions

`reply "text"` sends an initial interaction response. Add `ephemeral: true` for a private reply. `reply embed:` accepts embed fields; a `reply:` layout can combine `content`, `embed`, and `components`.

```wisp
reply:
    content: "Choose one"
    embed: ui.embed("Options", "Pick a button")
    components: [ui.button("pick_1", "First")]
```

Call `interaction.defer(true)` before a slow operation when you want to acknowledge privately, then use `interaction.followUp(...)`. The runtime also acknowledges slow interactions automatically. A handler cannot send two initial replies.

## Events and scheduled work

Built-in events are `on ready:`, `on member_join:`, `on member_leave:`, `on message_create:`, `on message_update:`, `on message_delete:`, and the shard events `on shard_ready:`, `on shard_disconnect:`, `on shard_reconnecting:`, and `on shard_resume:`. Event names are not quoted, and a misspelled name gets a "did you mean" suggestion. `on gateway "DISPATCH_NAME":` handles a raw Gateway dispatch. `on button`, `on select`, and `on modal` handle interactive components; see [Interactive components](https://github.com/Silverfox0338/Wisp/wiki/Interactive-Components).

Each kind of handler has its own built-in values:

| Handler | Has |
| --- | --- |
| Command `execute:` | `guild`, `user`, `interaction`, `options`, and `target` for right-click commands |
| `suggest:` block | `guild`, `user`, `interaction`, `options`, `typed` |
| `on button`, `on select`, `on modal` | `guild`, `user`, `interaction` |
| `on member_join:`, `on member_leave:`, message events | `event`, `guild`, `user` |
| `on ready:`, shard events, `on gateway` | `event` |
| `after` and `every` bodies | `task` |

`wisp check` and the editor warn when a handler uses one it won't have.

```wisp
on ready:
    log.info("Bot connected")

after "reminder" 10 seconds:
    log.info("Ten seconds passed")
```

`after` runs once; `every` repeats. Delays can be computed expressions. Use `scheduler.cancel(name)` to stop a named task. Task names can include `{values}`, and `with {...}` passes data to the body as `task.data`:

```wisp
after "remind-{interaction.user.id}" 600 seconds with {"channel": interaction.channelId}:
    discord.send(task.data.channel, "Reminder!")
```

Pending tasks are saved and survive a restart; see [Modules, storage, and tasks](https://github.com/Silverfox0338/Wisp/wiki/Modules-Storage-and-Tasks).
