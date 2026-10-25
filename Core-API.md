# Core API

Reference checked against [Wisp source 4e299de](https://github.com/Silverfox0338/Wisp/tree/4e299de). These are Wisp calls, not JavaScript or discord.js methods. IDs passed to Discord helpers are strings.

## Global functions

Available in scripts without a namespace.

| Call or field | Description |
| --- | --- |
| `len(value: Value): number` | Length of a string, list, or map. |
| `range(start: number, end: number = null, step: number = 1): list` | Bounded integer sequence, end exclusive. |

## Interaction

Available while handling a slash command or component interaction. Some fields apply only to component or modal interactions.

| Call or field | Description |
| --- | --- |
| `interaction.user` | The user or guild member who invoked the interaction. |
| `interaction.guildId` | Guild snowflake or null. |
| `interaction.channelId` | Channel snowflake. |
| `interaction.commandName` | Slash command name. |
| `interaction.createdAt` | UTC interaction creation timestamp. |
| `interaction.options` | Typed slash command options. |
| `interaction.defer(ephemeral: boolean = true): null` | Acknowledge a slash interaction before a long operation. |
| `interaction.followUp(content: string, ephemeral: boolean = false): null` | Send a follow-up message. |
| `interaction.values` | Selected values from a component interaction. |
| `interaction.fields` | Submitted modal text fields. |
| `interaction.state` | Persistent component state map. |
| `interaction.kind` | Component interaction kind. |
| `interaction.name` | Full component name. |
| `interaction.index` | Numeric suffix matched by an on button wildcard, or null. |

## Guild

Available in a guild context. Roster and ranking calls require the necessary member intent and a complete current roster.

| Call or field | Description |
| --- | --- |
| `guild.id` | Discord guild snowflake. |
| `guild.name` | Guild name. |
| `guild.memberCount` | Reported current member count. |
| `guild.member(id: string): Member \| null` | Fetch a current guild member by ID. Returns null when unavailable. |
| `guild.members(): Member[]` | Fetch the complete current roster within the configured safety limit. |
| `guild.joinRank(member: Member): number \| null` | Return a current member’s join rank or null. |
| `guild.firstMembers(count: number, includeBots: boolean = true): Member[]` | Earliest current members, ordered by joinedAt and ID. |
| `guild.lastMembers(count: number, includeBots: boolean = true): Member[]` | Most recently joined current members. |
| `guild.joinPage(page: number, count: number = 10, includeBots: boolean = true): Page` | Return a page of the current join order. |

## Storage

Keys are scoped to the current handler unless the method starts with `shared`. Values must be JSON-compatible. `increment` and `sharedIncrement` are atomic.

| Call or field | Description |
| --- | --- |
| `storage.get(key: string, fallback: Value = null): Value` | Read a value from the current script scope. |
| `storage.set(key: string, value: Value): null` | Persist a JSON-compatible value. |
| `storage.delete(key: string): null` | Delete a scoped key. |
| `storage.has(key: string): boolean` | Check whether a scoped key exists. |
| `storage.increment(key: string, amount: number = 1): number` | Atomically increment a numeric key. |
| `storage.sharedGet(key: string, fallback: Value = null): Value` | Read a project-wide key shared across handlers. |
| `storage.sharedSet(key: string, value: Value): null` | Write a project-wide key shared across handlers. |
| `storage.sharedIncrement(key: string, amount: number = 1): number` | Atomically increment a project-wide counter. |

```wisp
let visits = storage.increment("visits", 1)
reply "Visit {visits}"
```

## Math

Random functions use Node’s cryptographic random source.

| Call or field | Description |
| --- | --- |
| `math.abs(value: number): number` | Absolute value. |
| `math.floor(value: number): number` | Round down. |
| `math.ceil(value: number): number` | Round up. |
| `math.round(value: number): number` | Round to nearest integer. |
| `math.min(...values: number[]): number` | Smallest argument. |
| `math.max(...values: number[]): number` | Largest argument. |
| `math.randomInt(min: number, max: number): number` | Random safe integer in [min, max). |
| `math.randomChoice(items: list): Value` | Choose one item from a nonempty list. |
| `math.clamp(value: number, min: number, max: number): number` | Keep a number within inclusive bounds. |

```wisp
let die = math.randomInt(1, 7)
```

## Time

Numbers are Unix seconds. ISO text and formatted output use UTC.

| Call or field | Description |
| --- | --- |
| `time.now(): string` | Current UTC ISO timestamp. |
| `time.iso(value: string \| number): string` | Normalize an ISO or Unix-seconds timestamp to UTC. |
| `time.parse(value: string \| number): number` | Parse a timestamp to Unix seconds. |
| `time.format(value: string \| number, pattern: string): string` | Format a UTC timestamp with YYYY, MM, DD, HH, mm, and ss. |
| `time.add(value: string \| number, seconds: number): string` | Add seconds to a timestamp and return UTC ISO text. |
| `time.diff(later: string \| number, earlier: string \| number): number` | Difference between two timestamps in seconds. |
| `time.relative(value: string \| number): string` | Human-readable time relative to now. |
| `time.discord(value: string \| number, style: string = "R"): string` | Discord timestamp markup. Style is one of t, T, d, D, f, F, R. |
| `time.duration(seconds: number): string` | Format seconds as hours, minutes, and seconds. |

```wisp
let stamp = time.discord(time.now(), "R")
```

## JSON

JSON input and output are limited to 64 KiB.

| Call or field | Description |
| --- | --- |
| `json.parse(text: string): Value` | Parse JSON text with size and nesting limits. |
| `json.stringify(value: Value): string` | Serialize a JSON-compatible value. |

## Logging

`debug` output depends on the configured log level.

| Call or field | Description |
| --- | --- |
| `log.info(message: Value): null` | Write an informational message. |
| `log.warn(message: Value): null` | Write a warning. |
| `log.error(message: Value): null` | Write an error. |
| `log.debug(message: Value): null` | Write a debug message when enabled. |

## Scheduler

`after` and `every` create tasks; `scheduler.cancel` stops one by name. Tasks are in memory and do not survive restart.

| Call or field | Description |
| --- | --- |
| `scheduler.cancel(name: string): boolean` | Cancel a named delayed or recurring task. |

## UI builders

Use these builders inside interaction handlers. `ui.rows` registers persistent component IDs.

| Call or field | Description |
| --- | --- |
| `ui.button(name: string, label: string, settings: map = {}): Component` | Build a persistent button. Example: ui.button("approve", "Approve", {"owner":"user"}) |
| `ui.select(name: string, choices: list, settings: map = {}): Component` | Build a persistent string select. Each choice needs value and label. |
| `ui.modal(name: string, title: string, inputs: list, settings: map = {}): Component` | Build a modal with 1 to 5 text inputs. |
| `ui.embed(title: string, description: string, settings: map = {}): map` | Build a Discord embed map. |
| `ui.rows(components: list): list` | Register components with persistent IDs and build Discord action rows for reply components or discord.send. |
| `ui.showModal(modal: Component): null` | Show a modal built with ui.modal during an interaction. |

```wisp
let button = ui.button("confirm", "Confirm", {"owner": "user"})
```

## Test mocks

Available only in `.test.wisp` files.

| Call or field | Description |
| --- | --- |
| `mock.respond(method: string, path: string, result: Value): null` | Queue a fake Discord REST response. |
| `mock.fail(method: string, path: string, status: number, code: number): null` | Queue a fake Discord REST error. |
| `mock.run(commandName: string, options: map = {}): list` | Execute a project command offline and return its replies. |
| `mock.runEvent(eventName: string, data: map = {}): null` | Execute matching project event handlers with a fake event object. |
| `mock.calls(): list` | Return recorded fake Discord REST calls. |
| `mock.clear(): null` | Clear queued fake responses and recorded REST calls. |

```wisp
mock.respond("POST", "/channels/42/messages", {"id": "99"})
let sent = discord.send("42", "Hello")
assert.equal(sent.id, "99")
```

## Test assertions

Available only in `.test.wisp` files.

| Call or field | Description |
| --- | --- |
| `assert.equal(actual: Value, expected: Value): null` | Assert deep equality of two Wisp values. |
| `assert.ok(value: boolean): null` | Assert a value is true. |
| `assert.called(method: string, path: string, count: number = 1): null` | Assert that a fake Discord route was called the expected number of times. |
