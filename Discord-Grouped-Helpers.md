# Discord grouped helpers

Reference checked against [Wisp source 8710b64](https://github.com/Silverfox0338/Wisp/tree/8710b64). These are Wisp calls, not JavaScript or discord.js methods. IDs passed to Discord helpers are strings.

These groups provide typed, task-oriented wrappers for common bot REST operations. They take string IDs, then an options map, optional query, or audit reason as shown. Discord still enforces the bot’s permissions. The permission-check helpers are advisory snapshots.

```wisp
let message = discord.messages.send(interaction.channelId, {"content": "Hello"})
let roles = discord.roles.list(interaction.guildId)
let canEdit = discord.permissions.has(interaction.user, "manage_messages")
```

## Channels: `discord.channels`

| Call | Description |
| --- | --- |
| `discord.channels.get(channelId: string): map` | Fetch a channel by ID. |
| `discord.channels.list(guildId: string): list` | List channels in a guild. |
| `discord.channels.create(guildId: string, options: map, reason: string \| null = null): map` | Create a guild channel from Discord channel options. |
| `discord.channels.edit(channelId: string, options: map, reason: string \| null = null): map` | Edit a channel. |
| `discord.channels.delete(channelId: string, reason: string \| null = null): map` | Delete a channel. |
| `discord.channels.setPermissions(channelId: string, targetId: string, options: map, reason: string \| null = null): null` | Set a role or member permission overwrite. Options include allow, deny, and type (0 role or 1 member). |
| `discord.channels.deletePermissions(channelId: string, targetId: string, reason: string \| null = null): null` | Remove a channel permission overwrite. |

## Roles: `discord.roles`

| Call | Description |
| --- | --- |
| `discord.roles.list(guildId: string): list` | List roles in a guild. |
| `discord.roles.get(guildId: string, roleId: string): map` | Fetch one guild role. |
| `discord.roles.create(guildId: string, options: map, reason: string \| null = null): map` | Create a guild role from Discord role options. |
| `discord.roles.edit(guildId: string, roleId: string, options: map, reason: string \| null = null): map` | Edit a guild role. |
| `discord.roles.delete(guildId: string, roleId: string, reason: string \| null = null): null` | Delete a guild role. |

## Members: `discord.members`

| Call | Description |
| --- | --- |
| `discord.members.get(guildId: string, userId: string): map` | Fetch a guild member. |
| `discord.members.edit(guildId: string, userId: string, options: map, reason: string \| null = null): map` | Edit a guild member. |
| `discord.members.addRole(guildId: string, userId: string, roleId: string, reason: string \| null = null): null` | Add a role to a guild member. |
| `discord.members.removeRole(guildId: string, userId: string, roleId: string, reason: string \| null = null): null` | Remove a role from a guild member. |
| `discord.members.kick(guildId: string, userId: string, reason: string \| null = null): null` | Remove a member from a guild. |

## Bans: `discord.bans`

| Call | Description |
| --- | --- |
| `discord.bans.list(guildId: string, query: map \| null = null): list` | List guild bans with optional pagination query. |
| `discord.bans.get(guildId: string, userId: string): map` | Fetch a guild ban for a user. |
| `discord.bans.create(guildId: string, userId: string, options: map = {}, reason: string \| null = null): null` | Ban a user. Options may include delete_message_seconds from 0 to 604800. |
| `discord.bans.delete(guildId: string, userId: string, reason: string \| null = null): null` | Remove a guild ban. |

## Messages: `discord.messages`

| Call | Description |
| --- | --- |
| `discord.messages.list(channelId: string, query: map \| null = null): list` | List recent messages in a channel. |
| `discord.messages.get(channelId: string, messageId: string): map` | Fetch a channel message. |
| `discord.messages.edit(channelId: string, messageId: string, content: string \| map, files: list \| null = null): map` | Edit a message sent by this bot. |
| `discord.messages.delete(channelId: string, messageId: string, reason: string \| null = null): null` | Delete a channel message. |
| `discord.messages.send(channelId: string, content: string \| map, files: list \| null = null): map` | Send a channel message. Pass text or a Discord options map; files are project-relative paths. |

## Reactions: `discord.reactions`

| Call | Description |
| --- | --- |
| `discord.reactions.add(channelId: string, messageId: string, emoji: string): null` | React to a message with a Unicode emoji or custom name:id. |
| `discord.reactions.removeOwn(channelId: string, messageId: string, emoji: string): null` | Remove this bot’s reaction. |
| `discord.reactions.list(channelId: string, messageId: string, emoji: string, query: map \| null = null): list` | List users who reacted with an emoji. |
| `discord.reactions.clear(channelId: string, messageId: string): null` | Remove all reactions from a message. |

## Threads: `discord.threads`

| Call | Description |
| --- | --- |
| `discord.threads.create(channelId: string, options: map, reason: string \| null = null): map` | Start a thread without a source message. |
| `discord.threads.createFromMessage(channelId: string, messageId: string, options: map, reason: string \| null = null): map` | Start a thread from an existing message. |
| `discord.threads.join(threadId: string): null` | Join a thread as the bot. |
| `discord.threads.leave(threadId: string): null` | Leave a thread as the bot. |
| `discord.threads.addMember(threadId: string, userId: string): null` | Add a user to a thread. |
| `discord.threads.removeMember(threadId: string, userId: string): null` | Remove a user from a thread. |

## Scheduled events: `discord.events`

| Call | Description |
| --- | --- |
| `discord.events.list(guildId: string, query: map \| null = null): list` | List scheduled events in a guild. |
| `discord.events.create(guildId: string, options: map, reason: string \| null = null): map` | Create a scheduled event from Discord event fields. |
| `discord.events.get(guildId: string, eventId: string, query: map \| null = null): map` | Fetch a scheduled event. |
| `discord.events.delete(guildId: string, eventId: string): null` | Delete a scheduled event. |
| `discord.events.edit(guildId: string, eventId: string, options: map, reason: string \| null = null): map` | Edit a scheduled event. |
| `discord.events.users(guildId: string, eventId: string, query: map \| null = null): list` | List users subscribed to a scheduled event. |

## Auto Moderation: `discord.automod`

| Call | Description |
| --- | --- |
| `discord.automod.list(guildId: string): list` | List guild Auto Moderation rules. |
| `discord.automod.get(guildId: string, ruleId: string): map` | Fetch an Auto Moderation rule. |
| `discord.automod.create(guildId: string, options: map, reason: string \| null = null): map` | Create an Auto Moderation rule from Discord rule fields. |
| `discord.automod.delete(guildId: string, ruleId: string, reason: string \| null = null): null` | Delete an Auto Moderation rule. |
| `discord.automod.edit(guildId: string, ruleId: string, options: map, reason: string \| null = null): map` | Edit an Auto Moderation rule. |

## Permissions: `discord.permissions`

| Call | Description |
| --- | --- |
| `discord.permissions.of(...names: string[]): string` | Combine snake_case permission names into a decimal Discord bitfield string. Example: discord.permissions.of("manage_messages") |
| `discord.permissions.has(member: Member \| string, ...names: string[]): boolean` | Check whether a member has all named permissions. Administrator includes all permissions; this is an advisory snapshot. |
| `discord.permissions.above(actor: Member \| Role, target: Member \| Role): boolean` | Check whether one member or role is higher than another. |
| `discord.permissions.canManageRole(actor: Member, role: Role): boolean` | Advisory check for Manage Roles permission and a higher role position. |
