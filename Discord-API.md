# Discord API

Wisp sends bot requests through `discord.js`. Configure only the Gateway intents your bot needs in `wisp.json`. Privileged intents such as `guild_members`, `guild_presences`, and `message_content` may also need to be enabled in the Discord Developer Portal.

## Find a call

- [Discord shortcuts](https://github.com/Silverfox0338/Wisp/wiki/Discord-Shortcuts) lists every top-level `discord.*` function with its arguments.
- [Grouped helpers](https://github.com/Silverfox0338/Wisp/wiki/Discord-Grouped-Helpers) covers channels, roles, members, bans, messages, reactions, threads, scheduled events, Auto Moderation, and permissions.
- [Named HTTP routes](https://github.com/Silverfox0338/Wisp/wiki/Discord-HTTP-Routes) covers all 213 route names, signatures, HTTP paths, and authentication requirements.
- [Intents and permissions](https://github.com/Silverfox0338/Wisp/wiki/Discord-Intents-and-Permissions) lists all accepted Gateway intent names, command permissions, and named permission flags.

Use the short or grouped helper when one fits. The named route catalog covers endpoints beyond the task-oriented helpers. `discord.request` remains available as a lower-level fallback.

## Common operations

Short helpers cover frequent bot actions:

```wisp
let message = discord.send(interaction.channelId, "Hello")
discord.react(interaction.channelId, message.id, "👍")
```

Other helpers include `discord.channel`, `discord.role`, `discord.thread`, `discord.editMessage`, `discord.deleteMessage`, `discord.dm`, `discord.addRole`, `discord.kick`, and `discord.ban`. IDs are strings. Creation and edit helpers accept maps of Discord API fields as settings.

For example, create a role, create a channel, then send a message:

```wisp
let read = discord.permissions.of("view_channel", "read_message_history")
let role = discord.role(interaction.guildId, "Helper", {"permissions": read})
let channel = discord.channel(interaction.guildId, "helpers", {"type": 0})
discord.send(channel.id, "Created {role.name} for the helpers")
```

`discord.permissions.of("view_channel", "read_message_history")` builds a decimal permission string for Discord payloads. `discord.permissions.has`, `above`, and `canManageRole` inspect current snapshots; Discord may still reject an action if permissions change before the request.

## More API operations

The grouped helpers cover less common actions. For a structured message payload, use the built-in message group:

```wisp
let message = discord.messages.send(interaction.channelId, {"content": "Hello"})
```

The [HTTP helper index](https://github.com/Silverfox0338/Wisp/blob/main/DISCORD_HTTP_API.md) lists the named wrappers for routes in the bundled Discord reference. Use `discord.request(method, path, body, query, reason, files)` only when a suitable helper is unavailable. Its path starts after `/api/v10`. Bot-token routes use the existing Discord client and its rate limiter. OAuth2 user routes, voice media transport, and webhook receivers need separate support.

## Events and errors

Built-in events are listed below. A raw dispatch can be handled with `on gateway "DISPATCH_NAME"`; its data appears as `event.data`.

```wisp
on gateway "MESSAGE_REACTION_ADD":
    log.info(event.data.message_id)
```

| Event | `event` fields | Also has |
| --- | --- | --- |
| `on ready:` | none | nothing else |
| `on member_join:`, `on member_leave:` | `member` | `guild`, `user` (the member) |
| `on message_create:`, `on message_update:`, `on message_delete:` | `message` | `guild` (in a server), `user` (the author) |
| `on shard_ready:`, `on shard_reconnecting:`, `on shard_resume:` | `shard` | nothing else |
| `on shard_disconnect:` | `shard`, `code` | nothing else |
| `on gateway "NAME":` | `data` | nothing else |

`wisp check` warns when a handler uses `guild`, `user`, `interaction`, or `options` where it won't have them, such as `guild` in `on ready:`. Shard events and Gateway routing are covered in [Sharding](https://github.com/Silverfox0338/Wisp/wiki/Sharding).

## Tickets and transcripts

`discord.closeTicket(channelId, {"log": logId, "dm": userId, "delete": true})` posts a Discord-style transcript of a ticket and deletes the channel afterwards. `discord.transcript(channelId)` gives you the transcript to post or save yourself. See [Files and transcripts](https://github.com/Silverfox0338/Wisp/wiki/Files-and-Transcripts).

Use `try` and `catch` for REST failures. Discord errors provide HTTP `status`, Discord API `code`, and a Wisp diagnostic code. Check the bot's permissions, role position, requested route, and Gateway intents when an operation fails.

For interactive replies, see [Interactive components](https://github.com/Silverfox0338/Wisp/wiki/Interactive-Components).
