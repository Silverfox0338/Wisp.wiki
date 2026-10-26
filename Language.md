# Wisp language

Wisp files use four-space indentation and colons to start blocks. A `#` begins a comment. Tabs are rejected.

```wisp
function greeting(name):
    return "Hello, {name}!"

command "hello":
    description "Greet someone"
    option name:
        type: string
        description: "Who to greet"
        required: true
    execute:
        reply greeting(options.name)
```

A command defines a name, description, options, and an `execute` block. Commands can also have subcommands, live `suggest:` suggestions, a `cooldown`, or be right-click `user command` and `message command` entries; see [Language syntax](https://github.com/Silverfox0338/Wisp/wiki/Language-Syntax). Put each command in a separate file under `commands/`. Event handlers live in `events/`. Strings interpolate expressions in braces; double the braces to write literal `{` or `}`.

## Values and expressions

Wisp has strings, finite numbers, booleans, `null`, lists, and maps. Use `let` to declare a variable. Expressions support arithmetic, comparisons, calls, properties, indexing, `not`, `and`, `or`, and `??`. Use `??` when you want a fallback only for `null`.

```wisp
let name = options.name ?? "friend"
let labels = ["one", "two", "three"]
let details = {"name": name, "count": labels.length}
```

Control flow includes `if`, `elif`, `else`, `for`, and bounded `while` loops. Functions can take parameters and return values. Lists and maps may span multiple lines. Lists and maps have methods such as `append`, `contains`, `map`, `filter`, and `length`; strings have methods such as `split`, `trim`, and `replace`.

## Modules and errors

Local Wisp modules share functions and values between handlers. Modules explicitly export the names they expose. Imports cannot load arbitrary JavaScript or Node modules. See [Projects and CLI](https://github.com/Silverfox0338/Wisp/wiki/Projects-and-CLI) for project layout.

Use `try:` and `catch error:` to handle runtime failures. Errors include a code, message, and source location. Discord REST errors also expose `error.status`, `error.code`, and `error.wispCode`.

```wisp
try:
    let message = discord.send(interaction.channelId, "Hello")
    reply "Sent {message.id}"
catch error:
    reply "Could not send the message: {error.message}" ephemeral: true
```

The runtime limits work such as loop iterations, call depth, list sizes, and handler time. Wisp scripts cannot directly access the filesystem or execute shell commands. Review scripts before running them; the runtime is not a hardened sandbox for untrusted code.
