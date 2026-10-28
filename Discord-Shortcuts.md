# Discord shortcuts

Reference checked against [Wisp source 2007763](https://github.com/Silverfox0338/Wisp/tree/2007763). These are Wisp calls, not JavaScript or discord.js methods. IDs passed to Discord helpers are strings.

Start here for common Discord work. These helpers use the bot’s shared REST client and rate limiter. Settings maps use Discord API field names. Optional `reason` values become audit log reasons where the endpoint supports them.

```wisp
let message = discord.send(interaction.channelId, "Hello")
discord.react(interaction.channelId, message.id, "👍")
let poll = discord.poll(interaction.channelId, "Lunch?", ["Pizza", "Tacos"])
```

| Call | Description |
| --- | --- |
| `discord.channel(guildId: string, name: string, settings: map = {}, reason: string \| null = null): map` | Create a guild channel; optional settings and audit reason follow the name. Example: discord.channel(guild.id, "tickets") |
| `discord.role(guildId: string, name: string, settings: map = {}, reason: string \| null = null): map` | Create a guild role; optional settings and audit reason follow the name. |
| `discord.thread(channelId: string, name: string, settings: map = {}, reason: string \| null = null): map` | Start a thread in a channel. |
| `discord.send(channelId: string, content: string \| map, settings: map = {}, files: list \| null = null): map` | Send text or a Components V2 payload to a channel; optional settings and files follow. A file is a project-relative path or a {"name", "text"} map sent from memory. Example: discord.send("123", "Hello") |
| `discord.transcript(channelId: string, settings: map = {}): {name, text, format, messages, channel}` | Build a Discord-style transcript of a channel's messages, oldest first, with avatars, role colors, replies, embeds, and reactions. Settings: format ("html" or "text"), images ("embed" saves them inside the file, "link" keeps Discord links that expire), limit (1 to 10000, default 1000), name, title. Returns {name, text, format, messages, channel}; pass it in discord.send files to post it without saving, or save its text with files.write. |
| `discord.closeTicket(channelId: string, settings: map = {}): {name, messages, channel, logged, dmed, deleted, dm_error}` | Close a ticket: build its transcript, post it to the log channel, DM it to a member if "dm" is set, and delete the channel if "delete" is true. The channel is only deleted after the transcript was posted. Settings: log, dm, delete, message, reason, plus every transcript setting. Example: discord.closeTicket(interaction.channelId, {"log": "123", "delete": true}) |
| `discord.editMessage(channelId: string, messageId: string, content: string \| map, settings: map = {}, files: list \| null = null): map` | Edit a bot message with text or a Components V2 payload and optional settings. |
| `discord.deleteMessage(channelId: string, messageId: string, reason: string \| null = null): null` | Delete a message from a channel. |
| `discord.dm(userId: string, text: string, settings: map = {}): map` | Open or reuse a DM and send text to a user. |
| `discord.invite(channelId: string, settings: map = {}, reason: string \| null = null): map` | Create a channel invite; optional Discord settings and audit reason follow. |
| `discord.nick(guildId: string, userId: string, nickname: string \| null, reason: string \| null = null): map` | Set or clear a guild member nickname. |
| `discord.timeout(guildId: string, userId: string, seconds: number, reason: string \| null = null): map` | Time out a guild member for 1 second to 28 days. |
| `discord.untimeout(guildId: string, userId: string, reason: string \| null = null): map` | Clear a guild member timeout. |
| `discord.poll(channelId: string, question: string, answers: list, settings: map = {}): map` | Post a poll with 2–10 text answers; settings may include duration hours and allow_multiselect. |
| `discord.sticker(guildId: string, name: string, file: string, settings: map = {}, reason: string \| null = null): map` | Create a guild sticker from a project-relative file; settings include description and tags. |
| `discord.endPoll(channelId: string, messageId: string): map` | End a poll created by this bot. |
| `discord.voters(channelId: string, messageId: string, answerId: number, query: map \| null = null): map` | List users who voted for one poll answer. |
| `discord.audit(guildId: string, query: map \| null = null): map` | Fetch a guild audit log with optional filters. |
| `discord.guild(guildId: string): map` | Fetch a guild by ID. |
| `discord.user(userId: string): map` | Fetch a user by ID. |
| `discord.pins(channelId: string, query: map \| null = null): map` | Get a page of pinned messages in a channel. |
| `discord.pin(channelId: string, messageId: string, reason: string \| null = null): null` | Pin a message in a channel. |
| `discord.unpin(channelId: string, messageId: string, reason: string \| null = null): null` | Unpin a message in a channel. |
| `discord.react(channelId: string, messageId: string, emoji: string): null` | React to a message with Unicode emoji or custom name:id. |
| `discord.unreact(channelId: string, messageId: string, emoji: string): null` | Remove this bot’s reaction. |
| `discord.addRole(guildId: string, userId: string, roleId: string, reason: string \| null = null): null` | Give a guild member a role. |
| `discord.removeRole(guildId: string, userId: string, roleId: string, reason: string \| null = null): null` | Remove a role from a guild member. |
| `discord.kick(guildId: string, userId: string, reason: string \| null = null): null` | Remove a member from a guild. |
| `discord.ban(guildId: string, userId: string, reason: string \| null = null, settings: map = {}): null` | Ban a user; optional reason and ban settings follow. |
| `discord.unban(guildId: string, userId: string, reason: string \| null = null): null` | Remove a guild ban. |
| `discord.request(method: string, path: string, body: Value = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | Call a Discord bot REST route through the shared rate-limit-aware client. Use a path after /api/v10; files are project-relative paths. |
| `discord.gateway(opcode: number, data: map, shardId: number \| null = null): null` | Send a bot Gateway event on a connected shard. Allowed opcodes: 3 presence, 4 voice state, 8 member request, 31 soundboard request, 43 channel info request. |

For complete message payloads, use `discord.messages.send(channelId, options)`. For less common endpoints, use the [grouped helpers](https://github.com/Silverfox0338/Wisp/wiki/Discord-Grouped-Helpers) or the [named HTTP routes](https://github.com/Silverfox0338/Wisp/wiki/Discord-HTTP-Routes). `discord.request` is the lower-level fallback.
