# Discord API

Wisp sends bot requests through `discord.js`. Configure only the Gateway intents your bot needs in `wisp.json`. Privileged intents such as `guild_members`, `guild_presences`, and `message_content` may also need to be enabled in the Discord Developer Portal.

## Common operations

Short helpers cover frequent bot actions:

```wisp
let message = discord.send(interaction.channelId, "Hello")
discord.react(interaction.channelId, message.id, "👍")
```

Other helpers include `discord.channel`, `discord.role`, `discord.thread`, `discord.editMessage`, `discord.deleteMessage`, `discord.dm`, `discord.addRole`, `discord.kick`, and `discord.ban`. IDs are strings. Creation and edit helpers accept maps of Discord API fields as settings.

`discord.permissions.of("view_channel", "read_message_history")` builds a decimal permission string for Discord payloads. `discord.permissions.has`, `above`, and `canManageRole` inspect current snapshots; Discord may still reject an action if permissions change before the request.

## REST routes

For a route without a short helper, call:

```wisp
let message = discord.request("POST", "/channels/{interaction.channelId}/messages", {"content": "Hello"})
```

The path starts after `/api/v10`. Optional arguments supply a query map, audit log reason, and project-relative upload files. The [HTTP helper index](https://github.com/Silverfox0338/Wisp/blob/main/DISCORD_HTTP_API.md) lists named wrappers for the bundled route snapshot. Bot-token routes use the existing Discord client and its rate limiter. OAuth2 user routes, voice media transport, and webhook receivers need separate support.

## Events and errors

Built-in events include ready, member join and leave, and message create, update, and delete. A raw dispatch can be handled with `on gateway "DISPATCH_NAME"`; its data appears as `event.data`.

```wisp
on gateway "MESSAGE_REACTION_ADD":
    log.info(event.data.message_id)
```

Use `try` and `catch` for REST failures. Discord errors provide HTTP `status`, Discord API `code`, and a Wisp diagnostic code. Check the bot's permissions, role position, requested route, and Gateway intents when an operation fails.

For interactive replies, see [Interactive components](https://github.com/Silverfox0338/Wisp/wiki/Interactive-Components).
