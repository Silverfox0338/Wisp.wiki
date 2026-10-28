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

A command defines a name, description, options, and an `execute` block. Commands can also have:
- subcommands;
- live `suggest:` suggestions;
- a `cooldown`;
- a place in the right-click menu, as a `user command` or `message command`.

See [Language syntax](https://github.com/Silverfox0338/Wisp/wiki/Language-Syntax) for each form.

Put each command in its own file under `commands/` and each event under `events/`. Subfolders such as `commands/economy/daily.wisp` are fine. Strings fill in expressions in braces, as in `"Hi {user.name}"`. Double the braces to write a literal `{` or `}`.

## Values and expressions

Wisp has strings, finite numbers, booleans (`true`, `false`), `null`, lists, and maps. Use `let` to declare a variable, then `=`, `+=`, `-=`, `*=`, or `/=` to change it.

```wisp
let name = options.name ?? "friend"
let labels = ["one", "two", "three"]
let details = {"name": name, "count": labels.length}
details.count += 1
labels[0] = "first"
```

Expressions support:
- arithmetic, including `%` for the remainder;
- comparisons, `not`, `and`, and `or`;
- `in` and `not in` for list items, map keys, and text inside text;
- calls, properties, and indexing;
- `??`, which gives a fallback only when the left side is `null`.

A condition must be `true` or `false`, so write `if x != null:` rather than `if x:`. Text and numbers can't be added; write `"Coins: {coins}"` instead of `"Coins: " + coins`.

`in` compares lists and maps by their contents, so `{"id": 1} in items` finds a matching map. `==` compares lists and maps by identity.

## Control flow

`if`, `elif`, and `else` choose a branch. `for` walks a list or map, and `while` repeats with a bounded number of loops. `break` and `continue` work in both loops. `match` picks a branch by value:

```wisp
let counts = {}
for word in options.text.split(" "):
    if word == "":
        continue
    counts[word] += 1

match options.color:
    when "red", "pink":
        reply "Warm pick!"
    when "blue":
        reply "Cool pick!"
    else:
        reply "Nice pick"
```

A missing map field starts at 0 when you add to it. Functions take parameters, including optional ones with defaults, and return values. Lists and maps may span several lines. Lists have methods such as `append`, `contains`, `map`, `filter`, and `join`; strings have methods such as `split`, `trim`, and `replace`.

## Modules and errors

Local Wisp modules share functions and values between handlers. Mark what other files can use with `export function` or `export let`. Imports can't load JavaScript or npm packages. See [Modules, storage, and tasks](https://github.com/Silverfox0338/Wisp/wiki/Modules-Storage-and-Tasks).

Use `try:` and `catch error:` to handle runtime failures, and `raise "message"` to create one. Errors include a code, message, and source location. Discord REST errors also have `error.status`, `error.code`, and `error.wispCode`.

```wisp
try:
    let message = discord.send(interaction.channelId, "Hello")
    reply "Sent {message.id}"
catch error:
    reply "Could not send the message: {error.message}" ephemeral: true
```

The runtime limits work such as loop iterations, call depth, list sizes, and handler time. Scripts can read and write text files only inside the project's `files/` folder (see [Files and transcripts](https://github.com/Silverfox0338/Wisp/wiki/Files-and-Transcripts)), and they can't run shell commands. Review scripts before running them; the runtime is not a hardened sandbox for untrusted code.
