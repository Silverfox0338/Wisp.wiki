# Language syntax

This page lists the forms accepted by Wisp 0.0.6. The [language guide](https://github.com/Silverfox0338/Wisp/wiki/Language) has a shorter introduction, and the [API reference](https://github.com/Silverfox0338/Wisp/wiki/API-Reference) lists callable functions and value methods.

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

## Declarations and statements

| Form | Purpose |
| --- | --- |
| `let name = expression` | Declare a scoped variable |
| `name = expression` | Assign an existing name, or create one in the current scope |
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
    count = count + 1
```

`for` can walk a list or map. Map iteration yields `{key, value}` entries. `while` loops and function calls have runtime limits. Use `try:` followed by `catch error:` to handle an error; the error includes `code`, `message`, `file`, `line`, and `column`.

## Values and operators

Literals include strings, finite numbers, `true`, `false`, `null`, lists, and maps. Lists and maps may span lines and may have trailing commas.

| Operator | Meaning |
| --- | --- |
| `+`, `-`, `*`, `/` | Arithmetic; `+` also joins strings |
| `==`, `!=`, `<`, `<=`, `>`, `>=` | Comparison |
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

Use `event ready:`, `event member_join:`, `event member_leave:`, and the message event forms for built-in events. `on gateway "DISPATCH_NAME":` handles a raw Gateway dispatch. `on button`, `on select`, and `on modal` handle interactive components; see [Interactive components](https://github.com/Silverfox0338/Wisp/wiki/Interactive-Components).

```wisp
event ready:
    log.info("Bot connected")

after "reminder" 10 seconds:
    log.info("Ten seconds passed")
```

`after` runs once; `every` repeats. Delays may be computed expressions in 0.0.6. Tasks are in memory and do not survive restart. Use `scheduler.cancel(name)` to stop a named task.
