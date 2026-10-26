# Discord HTTP routes

Reference checked against [Wisp source 8710b64](https://github.com/Silverfox0338/Wisp/tree/8710b64). These are Wisp calls, not JavaScript or discord.js methods. IDs passed to Discord helpers are strings.

The bundled route catalog exposes every listed endpoint as `discord.<group>.<method>`. Prefer [shortcuts](https://github.com/Silverfox0338/Wisp/wiki/Discord-Shortcuts) and [grouped helpers](https://github.com/Silverfox0338/Wisp/wiki/Discord-Grouped-Helpers) for routine work. The route pages show each named call, its full Wisp signature, HTTP method and path, authentication type, and purpose.

Pass path IDs first as strings. Read routes take an optional query map. Write routes take an optional body map, then query, audit reason, and project-relative upload files. Some explicit grouped helpers override names in the route catalog; the signatures below reflect the actual Wisp API.

Routes marked **Bearer required** are named in the catalog but fail before a request when called through Wisp’s bot REST client. They need user OAuth or another authorization flow that Wisp does not provide.

- [Applications and automation](https://github.com/Silverfox0338/Wisp/wiki/Discord-Routes-Applications-and-Automation): `discord.identities`, `discord.roleMetadata`, `discord.applications`, `discord.audits`, `discord.automod`, `discord.entitlements`, `discord.events`, `discord.templates` (33 routes).
- [Channels and messages](https://github.com/Silverfox0338/Wisp/wiki/Discord-Routes-Channels-and-Messages): `discord.channels`, `discord.emojis`, `discord.messages`, `discord.polls`, `discord.soundboard`, `discord.stages`, `discord.stickers`, `discord.webhooks` (90 routes).
- [Guilds and users](https://github.com/Silverfox0338/Wisp/wiki/Discord-Routes-Guilds-and-Users): `discord.guilds`, `discord.invites`, `discord.users`, `discord.voice` (71 routes).
- [Lobbies and commerce](https://github.com/Silverfox0338/Wisp/wiki/Discord-Routes-Lobbies-and-Commerce): `discord.lobbies`, `discord.skus`, `discord.subscriptions` (19 routes).

Total: **213 named routes**, including **12 bearer-only routes** that cannot be called through the bot client. The catalog comes from the checked-in Discord reference snapshot. Discord endpoint availability and permissions can change; the bot API returns Discord’s response or a Wisp error.
