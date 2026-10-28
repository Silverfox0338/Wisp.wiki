# Core API

Reference checked against [Wisp source 2007763](https://github.com/Silverfox0338/Wisp/tree/2007763). These are Wisp calls, not JavaScript or discord.js methods. IDs passed to Discord helpers are strings.

## Global functions

Available in scripts without a namespace.

| Call or field | Description |
| --- | --- |
| `len(value: Value): number` | Length of a string, list, or map. |
| `range(start: number, end: number = null, step: number = 1): list` | Bounded integer sequence, end exclusive. |

## Interaction

Available while handling a slash command, context menu command, or component interaction. `subcommand` and `group` name the subcommand that ran, `target` is the right-clicked user or message in a context menu command, and `focused` names the option being typed in a `suggest:` block. Some fields apply only to component or modal interactions.

| Call or field | Description |
| --- | --- |
| `interaction.user` | The user or guild member who invoked the interaction. |
| `interaction.guildId` | Guild snowflake or null. |
| `interaction.channelId` | Channel snowflake. |
| `interaction.commandName` | Slash or context menu command name. |
| `interaction.subcommand` | Subcommand name that ran, or null. |
| `interaction.group` | Subcommand group name that ran, or null. |
| `interaction.target` | Right-clicked user or message in a context menu command, or null. |
| `interaction.focused` | Option name being typed in a suggest: block. |
| `interaction.createdAt` | UTC interaction creation timestamp. |
| `interaction.options` | Typed slash command options. |
| `interaction.defer(ephemeral: boolean = true): null` | Acknowledge a slash interaction before a long operation. |
| `interaction.followUp(content: string \| map, ephemeral: boolean = false): null` | Send a follow-up message. |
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
| `guild.data` | Saved fields for this guild, like guild.data.prefix. |
| `guild.top(field: string, count = 10): [{rank, id, mention, value}]` | Members with the highest number saved in a user.data field. |
| `guild.id` | Discord guild snowflake. |
| `guild.name` | Guild name. |
| `guild.memberCount` | Reported current member count. |
| `guild.shard` | Number of the shard this server is on. |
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

`after` and `every` create tasks; `scheduler.cancel` stops one by name and removes its saved copy. Pending tasks are saved to storage and survive a restart. Runs missed while the bot was offline are skipped.

| Call or field | Description |
| --- | --- |
| `scheduler.cancel(name: string): boolean` | Cancel a named delayed or recurring task. |

```wisp
after "remind-{interaction.user.id}" 600 seconds with {"channel": interaction.channelId}:
    discord.send(task.data.channel, "Reminder!")
```

## Running task

Available inside an `after` or `every` body. The body does not see the variables of the code that scheduled it, so pass what it needs with `with {...}`.

| Call or field | Description |
| --- | --- |
| `task.name` | Name of the running after/every task, with any {values} filled in. |
| `task.data` | The map passed with with {...} when the task was scheduled, or null. |

## HTTP

Requests go only to hosts listed in `http.allow` in `wisp.json`. Private and local addresses are blocked, redirects are limited to 3, and response bodies to 1 MiB. Request options are `headers`, `query`, `json`, `body`, and `timeout_ms`.

| Call or field | Description |
| --- | --- |
| `http.get(url: string, options: map = {}): httpResponse` | Send a GET request. |
| `http.post(url: string, options: map = {}): httpResponse` | Send a POST request; use json or body in options. |
| `http.put(url: string, options: map = {}): httpResponse` | Send a PUT request. |
| `http.patch(url: string, options: map = {}): httpResponse` | Send a PATCH request. |
| `http.delete(url: string, options: map = {}): httpResponse` | Send a DELETE request. |
| `http.request(method: string, url: string, options: map = {}): httpResponse` | Send a request with any supported method. |

```wisp
let response = http.get("https://api.example.com/status")
if response.ok:
    reply "Status: {response.json.state}"
```

## Named APIs

Each API named under `http.apis` in `wisp.json` sets a `base_url` and can add `headers` and `query` values that reference environment variables, so scripts never see the key. `timeout_ms` and `cache_seconds` are optional. Paths are relative to the base URL.

| Call or field | Description |
| --- | --- |
| `apis.<name>.get(path: string, options: map = {}): httpResponse` | Send a GET request. |
| `apis.<name>.post(path: string, options: map = {}): httpResponse` | Send a POST request; use json or body in options. |
| `apis.<name>.put(path: string, options: map = {}): httpResponse` | Send a PUT request. |
| `apis.<name>.patch(path: string, options: map = {}): httpResponse` | Send a PATCH request. |
| `apis.<name>.delete(path: string, options: map = {}): httpResponse` | Send a DELETE request. |
| `apis.<name>.request(method: string, path: string, options: map = {}): httpResponse` | Send a request with any supported method. |

## HTTP responses

Returned by every `http` and `apis` call. Check `ok` before reading `json`.

| Call or field | Description |
| --- | --- |
| `response.status` | HTTP status code. |
| `response.ok` | True for 2xx responses. |
| `response.headers` | Response headers with lowercase names. |
| `response.text` | Response body text, cut to 64 KiB. |
| `response.truncated` | True when text was cut to 64 KiB. |
| `response.json` | Parsed body for JSON responses, otherwise null. |

## SQL databases

Each PostgreSQL or MySQL connection named under `databases` in `wisp.json` is available as `db.<name>`. Use `?` placeholders for values instead of building SQL text.

| Call or field | Description |
| --- | --- |
| `db.<name>.sql(statement: string, params: list = []): {rows: list, affected: number}` | Run one parameterized SQL statement. Use ? placeholders on PostgreSQL and MySQL. |

```wisp
let result = db.main.sql("SELECT points FROM scores WHERE user_id = ?", [user.id])
```

## SQL results

Returned by `db.<name>.sql`.

| Call or field | Description |
| --- | --- |
| `result.rows` | Rows returned by the SQL statement. |
| `result.affected` | Number of rows returned or changed. |

## Redis databases

Each Redis connection named under `databases` in `wisp.json` is available as `db.<name>`. Values must be JSON-compatible.

| Call or field | Description |
| --- | --- |
| `db.<name>.get(key: string): Value` | Read a JSON-compatible Redis value. |
| `db.<name>.set(key: string, value: Value, ttlSeconds: number \| null = null): null` | Set a Redis value, optionally with an expiration in seconds. |
| `db.<name>.has(key: string): boolean` | Check whether a Redis key exists. |
| `db.<name>.delete(key: string): null` | Delete a Redis key. |
| `db.<name>.increment(key: string, amount: number = 1): number` | Atomically increment a numeric Redis value. |

## UI builders

Use these builders inside interaction handlers. `ui.rows` registers persistent component IDs.

| Call or field | Description |
| --- | --- |
| `ui.button(name: string, label: string, settings: map = {}): Component` | Build a persistent button. Example: ui.button("approve", "Approve", {"owner":"user"}) |
| `ui.select(name: string, choices: list, settings: map = {}): Component` | Build a persistent string select. Each choice needs value and label. |
| `ui.modal(name: string, title: string, inputs: list, settings: map = {}): Component` | Build a modal with 1 to 5 text inputs. |
| `ui.embed(title: string, description: string, settings: map = {}): map` | Build a Discord embed map. |
| `ui.embed2(title: string, description: string, settings: map = {}): map` | Build a Components V2 card payload for reply v2 or discord.messages.send. Settings: color, thumbnail, image, fields, footer, rows, spoiler. |
| `ui.text(content: string): map` | Build a V2 markdown text component. |
| `ui.thumbnail(url: string, description: string = null): map` | Build a V2 thumbnail accessory. |
| `ui.section(lines: string \| list, accessory: map): map` | Build a V2 section with one to three text blocks and a thumbnail or button accessory. |
| `ui.gallery(items: list): map` | Build a V2 media gallery. |
| `ui.file(path: string, spoiler: boolean = false): map` | Display an uploaded file in V2 using attachment://filename. |
| `ui.separator(spacing: string = "small", divider: boolean = true): map` | Build a V2 separator. |
| `ui.container(items: list, settings: map = {}): map` | Build a V2 container with optional color and spoiler. |
| `ui.v2(components: list): map` | Build a complete Components V2 message payload. |
| `ui.rows(components: list): list` | Register components with persistent IDs and build Discord action rows for reply components or discord.send. |
| `ui.showModal(modal: Component): null` | Show a modal built with ui.modal during an interaction. |

```wisp
let button = ui.button("confirm", "Confirm", {"owner": "user"})
```

## Files

Text files inside the project's `files/` folder (`files.directory` in `wisp.json`). Paths can't leave that folder, files are limited to 8 MiB, and scripts can't write `.wisp` files. See [Files and transcripts](https://github.com/Silverfox0338/Wisp/wiki/Files-and-Transcripts).

| Call or field | Description |
| --- | --- |
| `files.write(path: string, text: string): string` | Save text to a file in the files folder, replacing it. Returns the project path, which discord.send accepts. Example: files.write("notes/{user.id}.txt", "hi") |
| `files.append(path: string, text: string): string` | Add text to the end of a file in the files folder, creating it if needed. Returns the project path. |
| `files.read(path: string): string \| null` | Read a file from the files folder, or null when it does not exist. |
| `files.exists(path: string): boolean` | Whether a file exists in the files folder. |
| `files.delete(path: string): boolean` | Delete a file from the files folder. Returns false when it did not exist. |
| `files.list(folder: string = ""): list` | Every file path in the files folder, or in one of its folders, sorted. |

```wisp
let path = files.write("notes/{user.id}.txt", "Hello")
let text = files.read("notes/{user.id}.txt") ?? ""
```

## Bot and shards

Information about the running bot. Wisp shards by itself; see [Sharding](https://github.com/Silverfox0338/Wisp/wiki/Sharding).

| Call or field | Description |
| --- | --- |
| `bot.shards(): [{id, status, ping, guilds}]` | Every shard with its id, status, ping in ms, and server count. A process that is restarting shows status "unavailable". |

```wisp
for shard in bot.shards():
    log.info("Shard {shard.id}: {shard.status}")
```

## Transcripts

Returned by `discord.transcript`. Pass the whole map in the files list of `discord.send` to post it without saving a file.

| Call or field | Description |
| --- | --- |
| `transcript.name` | File name, such as transcript-123.html. |
| `transcript.text` | The whole transcript as HTML or plain text. |
| `transcript.format` | "html" or "text". |
| `transcript.messages` | How many messages it holds. |
| `transcript.channel` | The channel name, or null when it could not be read. |

## Closed tickets

Returned by `discord.closeTicket`.

| Call or field | Description |
| --- | --- |
| `result.name` | The transcript file name. |
| `result.messages` | How many messages the transcript holds. |
| `result.channel` | The channel name, or null. |
| `result.logged` | True when the transcript was posted to the log channel. |
| `result.dmed` | True when the transcript was sent by DM. |
| `result.deleted` | True when the channel was deleted. |
| `result.dm_error` | Why the DM failed, for example closed DMs, or null. |

## Test mocks

Available only in `.test.wisp` files.

| Call or field | Description |
| --- | --- |
| `mock.shards(list: list): null` | Replace what bot.shards() returns in tests; it starts as one ready shard. |
| `mock.press(name: string, settings: map = {}): list` | Run the handler for a button, select, or modal, with guild and user, and return its replies. Settings: state, values (for selects), fields (for modals), user (a member ID), and kind when names overlap. Example: mock.press("buy", {"state": {"item": "sword"}}) |
| `mock.members(list: list): null` | Set the fake server members for guild.members(), guild.member(id), and the names of user values. Each map needs an id; name, bot, and joinedAt are optional. |
| `mock.advance(seconds: number): null` | Move the fake clock forward, for example to end a cooldown. |
| `mock.as(userId: string): null` | Run later commands as a different fake user ID. |
| `mock.tasks(): list` | List pending after/every tasks with name, seconds, repeat, and data. |
| `mock.runTask(name: string): null` | Run a pending task now; one-shot tasks are removed. |
| `mock.suggest(command: string, option: string, typed: string = "", options: map = {}): list` | Run an option suggest: block and return its choices. |
| `mock.runUser(name: string, target: map = {}): list` | Run a user context menu command against a fake target. |
| `mock.runMessage(name: string, target: map = {}): list` | Run a message context menu command against a fake target. |
| `mock.dbRespond(connection: string, operation: string, result: Value): null` | Queue a fake result for a named database operation. |
| `mock.dbCalls(): list` | Return recorded named database calls. |
| `mock.httpRespond(method: string, url: string, response: {status?: number, json?: Value, text?: string, headers?: map}): null` | Queue a fake HTTP response for METHOD and URL (without query); a trailing * matches any suffix. |
| `mock.httpFail(method: string, url: string, message: string = "Mock network failure"): null` | Queue a fake HTTP network failure. |
| `mock.httpCalls(): list` | Return recorded HTTP requests with secret headers redacted. |
| `mock.respond(method: string, path: string, result: Value): null` | Queue a fake Discord REST response. |
| `mock.fail(method: string, path: string, status: number, code: number): null` | Queue a fake Discord REST error. |
| `mock.run(commandName: string, options: map = {}): list` | Execute a project command offline and return its replies. Name subcommands by path, such as "config set". |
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
