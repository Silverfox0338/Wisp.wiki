# Discord routes: Lobbies and commerce

Reference checked against [Wisp source 8710b64](https://github.com/Silverfox0338/Wisp/tree/8710b64). These are Wisp calls, not JavaScript or discord.js methods. IDs passed to Discord helpers are strings.

[Route index](https://github.com/Silverfox0338/Wisp/wiki/Discord-HTTP-Routes) · [Shortcuts](https://github.com/Silverfox0338/Wisp/wiki/Discord-Shortcuts) · [Grouped helpers](https://github.com/Silverfox0338/Wisp/wiki/Discord-Grouped-Helpers)

## lobbies (16)

| Wisp call | HTTP route | Auth | Purpose |
| --- | --- | --- | --- |
| `discord.lobbies.create(options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /lobbies` | Bot | Create Lobby |
| `discord.lobbies.createOrJoin(options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PUT /lobbies` | Bearer required | Create or Join Lobby |
| `discord.lobbies.get(lobbyId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /lobbies/{lobby.id}` | Bot | Get Lobby |
| `discord.lobbies.modify(lobbyId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PATCH /lobbies/{lobby.id}` | Bot | Modify Lobby |
| `discord.lobbies.delete(lobbyId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /lobbies/{lobby.id}` | Bot | Delete Lobby |
| `discord.lobbies.addMember(lobbyId: string, userId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PUT /lobbies/{lobby.id}/members/{user.id}` | Bot | Add a Member to a Lobby |
| `discord.lobbies.bulkUpdateMembers(lobbyId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /lobbies/{lobby.id}/members/bulk` | Bot | Bulk Update Lobby Members |
| `discord.lobbies.removeMember(lobbyId: string, userId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /lobbies/{lobby.id}/members/{user.id}` | Bot | Remove a Member from a Lobby |
| `discord.lobbies.leave(lobbyId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /lobbies/{lobby.id}/members/@me` | Bearer required | Leave Lobby |
| `discord.lobbies.linkChannel(lobbyId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PATCH /lobbies/{lobby.id}/channel-linking` | Bearer required | Link Channel to Lobby |
| `discord.lobbies.unlinkChannel(lobbyId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PATCH /lobbies/{lobby.id}/channel-linking` | Bearer required | Unlink Channel from Lobby |
| `discord.lobbies.sendMessage(lobbyId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /lobbies/{lobby.id}/messages` | Bearer required | Send Lobby Message |
| `discord.lobbies.getMessages(lobbyId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /lobbies/{lobby.id}/messages` | Bearer required | Get Lobby Messages |
| `discord.lobbies.updateMessageModerationMetadata(lobbyId: string, messageId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PUT /lobbies/{lobby.id}/messages/{message.id}/moderation-metadata` | Bot | Update Lobby Message Moderation Metadata |
| `discord.lobbies.createChannelInviteSelf(lobbyId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /lobbies/{lobby.id}/members/@me/invites` | Bearer required | Create Lobby Channel Invite for Self |
| `discord.lobbies.createChannelInviteUser(lobbyId: string, userId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /lobbies/{lobby.id}/members/{user.id}/invites` | Bot | Create Lobby Channel Invite for User |

## skus (1)

| Wisp call | HTTP route | Auth | Purpose |
| --- | --- | --- | --- |
| `discord.skus.list(applicationId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /applications/{application.id}/skus` | Bot | List SKUs |

## subscriptions (2)

| Wisp call | HTTP route | Auth | Purpose |
| --- | --- | --- | --- |
| `discord.subscriptions.list(skuId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /skus/{sku.id}/subscriptions` | Bot | List SKU Subscriptions |
| `discord.subscriptions.get(skuId: string, subscriptionId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /skus/{sku.id}/subscriptions/{subscription.id}` | Bot | Get SKU Subscription |
