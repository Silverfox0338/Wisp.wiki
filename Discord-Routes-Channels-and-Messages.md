# Discord routes: Channels and messages

Reference checked against [Wisp source 2007763](https://github.com/Silverfox0338/Wisp/tree/2007763). These are Wisp calls, not JavaScript or discord.js methods. IDs passed to Discord helpers are strings.

[Route index](https://github.com/Silverfox0338/Wisp/wiki/Discord-HTTP-Routes) · [Shortcuts](https://github.com/Silverfox0338/Wisp/wiki/Discord-Shortcuts) · [Grouped helpers](https://github.com/Silverfox0338/Wisp/wiki/Discord-Grouped-Helpers)

## channels (24)

| Wisp call | HTTP route | Auth | Purpose |
| --- | --- | --- | --- |
| `discord.channels.get(channelId: string): map` | `GET /channels/{channel.id}` | Bot | Get Channel |
| `discord.channels.modify(channelId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PATCH /channels/{channel.id}` | Bot | Modify Channel |
| `discord.channels.setVoiceStatus(channelId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PUT /channels/{channel.id}/voice-status` | Bot | Set Voice Channel Status |
| `discord.channels.deleteClose(channelId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /channels/{channel.id}` | Bot | Delete/Close Channel |
| `discord.channels.editPermissions(channelId: string, overwriteId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PUT /channels/{channel.id}/permissions/{overwrite.id}` | Bot | Edit Channel Permissions |
| `discord.channels.getInvites(channelId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /channels/{channel.id}/invites` | Bot | Get Channel Invites |
| `discord.channels.createInvite(channelId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /channels/{channel.id}/invites` | Bot | Create Channel Invite |
| `discord.channels.deletePermission(channelId: string, overwriteId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /channels/{channel.id}/permissions/{overwrite.id}` | Bot | Delete Channel Permission |
| `discord.channels.followAnnouncement(channelId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /channels/{channel.id}/followers` | Bot | Follow Announcement Channel |
| `discord.channels.triggerTypingIndicator(channelId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /channels/{channel.id}/typing` | Bot | Trigger Typing Indicator |
| `discord.channels.groupDMAddRecipient(channelId: string, userId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PUT /channels/{channel.id}/recipients/{user.id}` | Bot | Group DM Add Recipient |
| `discord.channels.groupDMRemoveRecipient(channelId: string, userId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /channels/{channel.id}/recipients/{user.id}` | Bot | Group DM Remove Recipient |
| `discord.channels.startThreadMessage(channelId: string, messageId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /channels/{channel.id}/messages/{message.id}/threads` | Bot | Start Thread from Message |
| `discord.channels.startThreadWithoutMessage(channelId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /channels/{channel.id}/threads` | Bot | Start Thread without Message |
| `discord.channels.startThreadInForumOrMedia(channelId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /channels/{channel.id}/threads` | Bot | Start Thread in Forum or Media Channel |
| `discord.channels.joinThread(channelId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PUT /channels/{channel.id}/thread-members/@me` | Bot | Join Thread |
| `discord.channels.addThreadMember(channelId: string, userId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PUT /channels/{channel.id}/thread-members/{user.id}` | Bot | Add Thread Member |
| `discord.channels.leaveThread(channelId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /channels/{channel.id}/thread-members/@me` | Bot | Leave Thread |
| `discord.channels.removeThreadMember(channelId: string, userId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /channels/{channel.id}/thread-members/{user.id}` | Bot | Remove Thread Member |
| `discord.channels.getThreadMember(channelId: string, userId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /channels/{channel.id}/thread-members/{user.id}` | Bot | Get Thread Member |
| `discord.channels.listThreadMembers(channelId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /channels/{channel.id}/thread-members` | Bot | List Thread Members |
| `discord.channels.listPublicArchivedThreads(channelId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /channels/{channel.id}/threads/archived/public` | Bot | List Public Archived Threads |
| `discord.channels.listPrivateArchivedThreads(channelId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /channels/{channel.id}/threads/archived/private` | Bot | List Private Archived Threads |
| `discord.channels.listJoinedPrivateArchivedThreads(channelId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /channels/{channel.id}/users/@me/threads/archived/private` | Bot | List Joined Private Archived Threads |

## emojis (10)

| Wisp call | HTTP route | Auth | Purpose |
| --- | --- | --- | --- |
| `discord.emojis.listGuild(guildId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/emojis` | Bot | List Guild Emojis |
| `discord.emojis.getGuild(guildId: string, emojiId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/emojis/{emoji.id}` | Bot | Get Guild Emoji |
| `discord.emojis.createGuild(guildId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /guilds/{guild.id}/emojis` | Bot | Create Guild Emoji |
| `discord.emojis.modifyGuild(guildId: string, emojiId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PATCH /guilds/{guild.id}/emojis/{emoji.id}` | Bot | Modify Guild Emoji |
| `discord.emojis.deleteGuild(guildId: string, emojiId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /guilds/{guild.id}/emojis/{emoji.id}` | Bot | Delete Guild Emoji |
| `discord.emojis.listApplication(applicationId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /applications/{application.id}/emojis` | Bot | List Application Emojis |
| `discord.emojis.getApplication(applicationId: string, emojiId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /applications/{application.id}/emojis/{emoji.id}` | Bot | Get Application Emoji |
| `discord.emojis.createApplication(applicationId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /applications/{application.id}/emojis` | Bot | Create Application Emoji |
| `discord.emojis.modifyApplication(applicationId: string, emojiId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PATCH /applications/{application.id}/emojis/{emoji.id}` | Bot | Modify Application Emoji |
| `discord.emojis.deleteApplication(applicationId: string, emojiId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /applications/{application.id}/emojis/{emoji.id}` | Bot | Delete Application Emoji |

## messages (20)

| Wisp call | HTTP route | Auth | Purpose |
| --- | --- | --- | --- |
| `discord.messages.list(channelId: string, query: map \| null = null): list` | `GET /channels/{channel.id}/messages` | Bot | Get Channel Messages |
| `discord.messages.searchGuild(guildId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/messages/search` | Bot | Search Guild Messages |
| `discord.messages.get(channelId: string, messageId: string): map` | `GET /channels/{channel.id}/messages/{message.id}` | Bot | Get Channel Message |
| `discord.messages.create(channelId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /channels/{channel.id}/messages` | Bot | Create Message |
| `discord.messages.crosspost(channelId: string, messageId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /channels/{channel.id}/messages/{message.id}/crosspost` | Bot | Crosspost Message |
| `discord.messages.createReaction(channelId: string, messageId: string, emojiId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PUT /channels/{channel.id}/messages/{message.id}/reactions/{emoji.id}/@me` | Bot | Create Reaction |
| `discord.messages.deleteOwnReaction(channelId: string, messageId: string, emojiId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /channels/{channel.id}/messages/{message.id}/reactions/{emoji.id}/@me` | Bot | Delete Own Reaction |
| `discord.messages.deleteUserReaction(channelId: string, messageId: string, emojiId: string, userId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /channels/{channel.id}/messages/{message.id}/reactions/{emoji.id}/{user.id}` | Bot | Delete User Reaction |
| `discord.messages.getReactions(channelId: string, messageId: string, emojiId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /channels/{channel.id}/messages/{message.id}/reactions/{emoji.id}` | Bot | Get Reactions |
| `discord.messages.deleteAllReactions(channelId: string, messageId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /channels/{channel.id}/messages/{message.id}/reactions` | Bot | Delete All Reactions |
| `discord.messages.deleteAllReactionsEmoji(channelId: string, messageId: string, emojiId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /channels/{channel.id}/messages/{message.id}/reactions/{emoji.id}` | Bot | Delete All Reactions for Emoji |
| `discord.messages.edit(channelId: string, messageId: string, content: string \| map, files: list \| null = null): map` | `PATCH /channels/{channel.id}/messages/{message.id}` | Bot | Edit Message |
| `discord.messages.delete(channelId: string, messageId: string, reason: string \| null = null): null` | `DELETE /channels/{channel.id}/messages/{message.id}` | Bot | Delete Message |
| `discord.messages.bulkDelete(channelId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /channels/{channel.id}/messages/bulk-delete` | Bot | Bulk Delete Messages |
| `discord.messages.getChannelPins(channelId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /channels/{channel.id}/messages/pins` | Bot | Get Channel Pins |
| `discord.messages.pin(channelId: string, messageId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PUT /channels/{channel.id}/messages/pins/{message.id}` | Bot | Pin Message |
| `discord.messages.unpin(channelId: string, messageId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /channels/{channel.id}/messages/pins/{message.id}` | Bot | Unpin Message |
| `discord.messages.getPinnedLegacy(channelId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /channels/{channel.id}/pins` | Bot | Get Pinned Messages (deprecated) |
| `discord.messages.pinLegacy(channelId: string, messageId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PUT /channels/{channel.id}/pins/{message.id}` | Bot | Pin Message (deprecated) |
| `discord.messages.unpinLegacy(channelId: string, messageId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /channels/{channel.id}/pins/{message.id}` | Bot | Unpin Message (deprecated) |

## polls (2)

| Wisp call | HTTP route | Auth | Purpose |
| --- | --- | --- | --- |
| `discord.polls.getAnswerVoters(channelId: string, messageId: string, answerId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /channels/{channel.id}/polls/{message.id}/answers/{answer_id}` | Bot | Get Answer Voters |
| `discord.polls.end(channelId: string, messageId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /channels/{channel.id}/polls/{message.id}/expire` | Bot | End Poll |

## soundboard (7)

| Wisp call | HTTP route | Auth | Purpose |
| --- | --- | --- | --- |
| `discord.soundboard.send(channelId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /channels/{channel.id}/send-soundboard-sound` | Bot | Send Soundboard Sound |
| `discord.soundboard.listDefaultSounds(query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /soundboard-default-sounds` | Bot | List Default Soundboard Sounds |
| `discord.soundboard.listGuildSounds(guildId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/soundboard-sounds` | Bot | List Guild Soundboard Sounds |
| `discord.soundboard.getGuild(guildId: string, soundId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/soundboard-sounds/{sound.id}` | Bot | Get Guild Soundboard Sound |
| `discord.soundboard.createGuild(guildId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /guilds/{guild.id}/soundboard-sounds` | Bot | Create Guild Soundboard Sound |
| `discord.soundboard.modifyGuild(guildId: string, soundId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PATCH /guilds/{guild.id}/soundboard-sounds/{sound.id}` | Bot | Modify Guild Soundboard Sound |
| `discord.soundboard.deleteGuild(guildId: string, soundId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /guilds/{guild.id}/soundboard-sounds/{sound.id}` | Bot | Delete Guild Soundboard Sound |

## stages (4)

| Wisp call | HTTP route | Auth | Purpose |
| --- | --- | --- | --- |
| `discord.stages.create(options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /stage-instances` | Bot | Create Stage Instance |
| `discord.stages.get(channelId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /stage-instances/{channel.id}` | Bot | Get Stage Instance |
| `discord.stages.modify(channelId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PATCH /stage-instances/{channel.id}` | Bot | Modify Stage Instance |
| `discord.stages.delete(channelId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /stage-instances/{channel.id}` | Bot | Delete Stage Instance |

## stickers (8)

| Wisp call | HTTP route | Auth | Purpose |
| --- | --- | --- | --- |
| `discord.stickers.get(stickerId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /stickers/{sticker.id}` | Bot | Get Sticker |
| `discord.stickers.listPacks(query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /sticker-packs` | Bot | List Sticker Packs |
| `discord.stickers.getPack(packId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /sticker-packs/{pack.id}` | Bot | Get Sticker Pack |
| `discord.stickers.listGuild(guildId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/stickers` | Bot | List Guild Stickers |
| `discord.stickers.getGuild(guildId: string, stickerId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/stickers/{sticker.id}` | Bot | Get Guild Sticker |
| `discord.stickers.createGuild(guildId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /guilds/{guild.id}/stickers` | Bot | Create Guild Sticker |
| `discord.stickers.modifyGuild(guildId: string, stickerId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PATCH /guilds/{guild.id}/stickers/{sticker.id}` | Bot | Modify Guild Sticker |
| `discord.stickers.deleteGuild(guildId: string, stickerId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /guilds/{guild.id}/stickers/{sticker.id}` | Bot | Delete Guild Sticker |

## webhooks (15)

| Wisp call | HTTP route | Auth | Purpose |
| --- | --- | --- | --- |
| `discord.webhooks.create(channelId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /channels/{channel.id}/webhooks` | Bot | Create Webhook |
| `discord.webhooks.getChannel(channelId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /channels/{channel.id}/webhooks` | Bot | Get Channel Webhooks |
| `discord.webhooks.getGuild(guildId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/webhooks` | Bot | Get Guild Webhooks |
| `discord.webhooks.get(webhookId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /webhooks/{webhook.id}` | Bot | Get Webhook |
| `discord.webhooks.getWithToken(webhookId: string, webhookToken: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /webhooks/{webhook.id}/{webhook.token}` | Bot | Get Webhook with Token |
| `discord.webhooks.modify(webhookId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PATCH /webhooks/{webhook.id}` | Bot | Modify Webhook |
| `discord.webhooks.modifyWithToken(webhookId: string, webhookToken: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PATCH /webhooks/{webhook.id}/{webhook.token}` | Bot | Modify Webhook with Token |
| `discord.webhooks.delete(webhookId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /webhooks/{webhook.id}` | Bot | Delete Webhook |
| `discord.webhooks.deleteWithToken(webhookId: string, webhookToken: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /webhooks/{webhook.id}/{webhook.token}` | Bot | Delete Webhook with Token |
| `discord.webhooks.execute(webhookId: string, webhookToken: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /webhooks/{webhook.id}/{webhook.token}` | Bot | Execute Webhook |
| `discord.webhooks.executeSlackCompatible(webhookId: string, webhookToken: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /webhooks/{webhook.id}/{webhook.token}/slack` | Bot | Execute Slack-Compatible Webhook |
| `discord.webhooks.executeGitHubCompatible(webhookId: string, webhookToken: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /webhooks/{webhook.id}/{webhook.token}/github` | Bot | Execute GitHub-Compatible Webhook |
| `discord.webhooks.getMessage(webhookId: string, webhookToken: string, messageId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /webhooks/{webhook.id}/{webhook.token}/messages/{message.id}` | Bot | Get Webhook Message |
| `discord.webhooks.editMessage(webhookId: string, webhookToken: string, messageId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PATCH /webhooks/{webhook.id}/{webhook.token}/messages/{message.id}` | Bot | Edit Webhook Message |
| `discord.webhooks.deleteMessage(webhookId: string, webhookToken: string, messageId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /webhooks/{webhook.id}/{webhook.token}/messages/{message.id}` | Bot | Delete Webhook Message |
