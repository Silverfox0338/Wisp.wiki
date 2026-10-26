# Discord intents and permissions

Reference checked against [Wisp source 8710b64](https://github.com/Silverfox0338/Wisp/tree/8710b64). These are Wisp calls, not JavaScript or discord.js methods. IDs passed to Discord helpers are strings.

## Gateway intents

Set `discord.intents` in `wisp.json` to the names your bot needs. Wisp accepts these 21 names. The `guild_members`, `guild_presences`, and `message_content` intents are privileged and may need enabling or approval in the Discord Developer Portal.

| Intent | Events or data |
| --- | --- |
| `guilds` | Guild creation, updates, deletion, and channel changes. |
| `guild_members` | Member join, leave, and updates; member roster access. |
| `guild_moderation` | Guild moderation actions and audit log events. |
| `guild_expressions` | Emoji, sticker, and soundboard changes. |
| `guild_integrations` | Guild integration changes. |
| `guild_webhooks` | Webhook changes. |
| `guild_invites` | Invite creation and deletion. |
| `guild_voice_states` | Voice state changes. |
| `guild_presences` | Presence changes. |
| `guild_messages` | Guild message events. |
| `guild_message_reactions` | Reactions on guild messages. |
| `guild_message_typing` | Typing events in guild channels. |
| `direct_messages` | Direct message events. |
| `direct_message_reactions` | Reactions on direct messages. |
| `direct_message_typing` | Typing events in direct messages. |
| `message_content` | Access to message content where Discord permits it. |
| `guild_scheduled_events` | Guild scheduled event changes. |
| `auto_moderation_configuration` | Auto Moderation rule changes. |
| `auto_moderation_execution` | Auto Moderation execution events. |
| `guild_message_polls` | Poll votes in guild messages. |
| `direct_message_polls` | Poll votes in direct messages. |

`guilds` is always included by the Discord client. Member handlers need `guild_members`; message handlers need `guild_messages`, and reading message text may require `message_content`. `on gateway "DISPATCH_NAME"` still needs the relevant intent for that dispatch.

## Command permissions

A command may declare `permission: name` using one of these five names: `administrator`, `manage_messages`, `manage_guild`, `kick_members`, `ban_members`. Alternatively, `default_member_permissions` accepts a decimal bitfield string.

## Named permission flags

`discord.permissions.of(...names)` combines any of these 53 snake_case names into a decimal bitfield string. `discord.permissions.has(member, ...names)` checks a current member permission snapshot. Discord makes the final permission decision when the bot acts.

| Permission name | Permission name | Permission name |
| --- | --- | --- |
| `add_reactions` | `administrator` | `attach_files` |
| `ban_members` | `bypass_slowmode` | `change_nickname` |
| `connect` | `create_events` | `create_guild_expressions` |
| `create_instant_invite` | `create_private_threads` | `create_public_threads` |
| `deafen_members` | `embed_links` | `kick_members` |
| `manage_channels` | `manage_emojis_and_stickers` | `manage_events` |
| `manage_guild` | `manage_guild_expressions` | `manage_messages` |
| `manage_nicknames` | `manage_roles` | `manage_threads` |
| `manage_webhooks` | `mention_everyone` | `moderate_members` |
| `move_members` | `mute_members` | `pin_messages` |
| `priority_speaker` | `read_message_history` | `request_to_speak` |
| `send_messages` | `send_messages_in_threads` | `send_polls` |
| `send_t_t_s_messages` | `send_voice_messages` | `set_voice_channel_status` |
| `speak` | `stream` | `use_application_commands` |
| `use_embedded_activities` | `use_external_apps` | `use_external_emojis` |
| `use_external_sounds` | `use_external_stickers` | `use_soundboard` |
| `use_v_a_d` | `view_audit_log` | `view_channel` |
| `view_creator_monetization_analytics` | `view_guild_insights` |  |

## Gateway send

`discord.gateway(opcode, data, shardId = 0)` sends a bot Gateway event on a connected shard. Wisp allows opcode 3 (presence update), 4 (voice state update), 8 (member request), 31 (soundboard request), and 43 (channel info request). `discord.js` manages identify, resume, and heartbeats.
