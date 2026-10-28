# Discord routes: Guilds and users

Reference checked against [Wisp source 2007763](https://github.com/Silverfox0338/Wisp/tree/2007763). These are Wisp calls, not JavaScript or discord.js methods. IDs passed to Discord helpers are strings.

[Route index](https://github.com/Silverfox0338/Wisp/wiki/Discord-HTTP-Routes) · [Shortcuts](https://github.com/Silverfox0338/Wisp/wiki/Discord-Shortcuts) · [Grouped helpers](https://github.com/Silverfox0338/Wisp/wiki/Discord-Grouped-Helpers)

## guilds (45)

| Wisp call | HTTP route | Auth | Purpose |
| --- | --- | --- | --- |
| `discord.guilds.get(guildId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}` | Bot | Get Guild |
| `discord.guilds.getPreview(guildId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/preview` | Bot | Get Guild Preview |
| `discord.guilds.modify(guildId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PATCH /guilds/{guild.id}` | Bot | Modify Guild |
| `discord.guilds.getChannels(guildId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/channels` | Bot | Get Guild Channels |
| `discord.guilds.createChannel(guildId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /guilds/{guild.id}/channels` | Bot | Create Guild Channel |
| `discord.guilds.modifyChannelPositions(guildId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PATCH /guilds/{guild.id}/channels` | Bot | Modify Guild Channel Positions |
| `discord.guilds.listActiveThreads(guildId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/threads/active` | Bot | List Active Guild Threads |
| `discord.guilds.getMember(guildId: string, userId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/members/{user.id}` | Bot | Get Guild Member |
| `discord.guilds.listMembers(guildId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/members` | Bot | List Guild Members |
| `discord.guilds.searchMembers(guildId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/members/search` | Bot | Search Guild Members |
| `discord.guilds.addMember(guildId: string, userId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PUT /guilds/{guild.id}/members/{user.id}` | Bot | Add Guild Member |
| `discord.guilds.modifyMember(guildId: string, userId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PATCH /guilds/{guild.id}/members/{user.id}` | Bot | Modify Guild Member |
| `discord.guilds.modifyCurrentMember(guildId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PATCH /guilds/{guild.id}/members/@me` | Bot | Modify Current Member |
| `discord.guilds.modifyCurrentUserNick(guildId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PATCH /guilds/{guild.id}/members/@me/nick` | Bot | Modify Current User Nick |
| `discord.guilds.addMemberRole(guildId: string, userId: string, roleId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PUT /guilds/{guild.id}/members/{user.id}/roles/{role.id}` | Bot | Add Guild Member Role |
| `discord.guilds.removeMemberRole(guildId: string, userId: string, roleId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /guilds/{guild.id}/members/{user.id}/roles/{role.id}` | Bot | Remove Guild Member Role |
| `discord.guilds.removeMember(guildId: string, userId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /guilds/{guild.id}/members/{user.id}` | Bot | Remove Guild Member |
| `discord.guilds.getBans(guildId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/bans` | Bot | Get Guild Bans |
| `discord.guilds.getBan(guildId: string, userId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/bans/{user.id}` | Bot | Get Guild Ban |
| `discord.guilds.createBan(guildId: string, userId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PUT /guilds/{guild.id}/bans/{user.id}` | Bot | Create Guild Ban |
| `discord.guilds.removeBan(guildId: string, userId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /guilds/{guild.id}/bans/{user.id}` | Bot | Remove Guild Ban |
| `discord.guilds.bulkBan(guildId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /guilds/{guild.id}/bulk-ban` | Bot | Bulk Guild Ban |
| `discord.guilds.getRoles(guildId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/roles` | Bot | Get Guild Roles |
| `discord.guilds.getRole(guildId: string, roleId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/roles/{role.id}` | Bot | Get Guild Role |
| `discord.guilds.getRoleMemberCounts(guildId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/roles/member-counts` | Bot | Get Guild Role Member Counts |
| `discord.guilds.createRole(guildId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /guilds/{guild.id}/roles` | Bot | Create Guild Role |
| `discord.guilds.modifyRolePositions(guildId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PATCH /guilds/{guild.id}/roles` | Bot | Modify Guild Role Positions |
| `discord.guilds.modifyRole(guildId: string, roleId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PATCH /guilds/{guild.id}/roles/{role.id}` | Bot | Modify Guild Role |
| `discord.guilds.deleteRole(guildId: string, roleId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /guilds/{guild.id}/roles/{role.id}` | Bot | Delete Guild Role |
| `discord.guilds.getPruneCount(guildId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/prune` | Bot | Get Guild Prune Count |
| `discord.guilds.beginPrune(guildId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /guilds/{guild.id}/prune` | Bot | Begin Guild Prune |
| `discord.guilds.getVoiceRegions(guildId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/regions` | Bot | Get Guild Voice Regions |
| `discord.guilds.getInvites(guildId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/invites` | Bot | Get Guild Invites |
| `discord.guilds.getIntegrations(guildId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/integrations` | Bot | Get Guild Integrations |
| `discord.guilds.deleteIntegration(guildId: string, integrationId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /guilds/{guild.id}/integrations/{integration.id}` | Bot | Delete Guild Integration |
| `discord.guilds.getWidgetSettings(guildId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/widget` | Bot | Get Guild Widget Settings |
| `discord.guilds.modifyWidget(guildId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PATCH /guilds/{guild.id}/widget` | Bot | Modify Guild Widget |
| `discord.guilds.getWidget(guildId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/widget.json` | Bot | Get Guild Widget |
| `discord.guilds.getVanityURL(guildId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/vanity-url` | Bot | Get Guild Vanity URL |
| `discord.guilds.getWidgetImage(guildId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/widget.png` | Bot | Get Guild Widget Image |
| `discord.guilds.getWelcomeScreen(guildId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/welcome-screen` | Bot | Get Guild Welcome Screen |
| `discord.guilds.modifyWelcomeScreen(guildId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PATCH /guilds/{guild.id}/welcome-screen` | Bot | Modify Guild Welcome Screen |
| `discord.guilds.getOnboarding(guildId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/onboarding` | Bot | Get Guild Onboarding |
| `discord.guilds.modifyOnboarding(guildId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PUT /guilds/{guild.id}/onboarding` | Bot | Modify Guild Onboarding |
| `discord.guilds.modifyIncidentActions(guildId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PUT /guilds/{guild.id}/incident-actions` | Bot | Modify Guild Incident Actions |

## invites (9)

| Wisp call | HTTP route | Auth | Purpose |
| --- | --- | --- | --- |
| `discord.invites.get(inviteCode: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /invites/{invite.code}` | Bot | Get Invite |
| `discord.invites.delete(inviteCode: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /invites/{invite.code}` | Bot | Delete Invite |
| `discord.invites.getTargetUsers(inviteCode: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /invites/{invite.code}/target-users` | Bot | Get Target Users |
| `discord.invites.addTargetUser(inviteCode: string, userId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PUT /invites/{invite.code}/target-users/{user.id}` | Bot | Add Target User |
| `discord.invites.removeTargetUser(inviteCode: string, userId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /invites/{invite.code}/target-users/{user.id}` | Bot | Remove Target User |
| `discord.invites.updateTargetUsers(inviteCode: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PUT /invites/{invite.code}/target-users` | Bot | Update Target Users |
| `discord.invites.bulkAddTargetUsers(inviteCode: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /invites/{invite.code}/target-users/bulk-add` | Bot | Bulk-Add Target Users |
| `discord.invites.bulkDeleteTargetUsers(inviteCode: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /invites/{invite.code}/target-users/bulk-delete` | Bot | Bulk-Delete Target Users |
| `discord.invites.getTargetUsersJobStatus(inviteCode: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /invites/{invite.code}/target-users/job-status` | Bot | Get Target Users Job Status |

## users (12)

| Wisp call | HTTP route | Auth | Purpose |
| --- | --- | --- | --- |
| `discord.users.getCurrent(query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /users/@me` | Bot | Get Current User |
| `discord.users.get(userId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /users/{user.id}` | Bot | Get User |
| `discord.users.modifyCurrent(options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PATCH /users/@me` | Bot | Modify Current User |
| `discord.users.getCurrentGuilds(query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /users/@me/guilds` | Bot | Get Current User Guilds |
| `discord.users.getCurrentGuildMember(guildId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /users/@me/guilds/{guild.id}/member` | Bearer required | Get Current User Guild Member |
| `discord.users.leaveGuild(guildId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /users/@me/guilds/{guild.id}` | Bot | Leave Guild |
| `discord.users.createDM(options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /users/@me/channels` | Bot | Create DM |
| `discord.users.createGroupDM(options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /users/@me/channels` | Bot | Create Group DM |
| `discord.users.getCurrentConnections(query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /users/@me/connections` | Bearer required | Get Current User Connections |
| `discord.users.getCurrentApplicationRoleConnection(applicationId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /users/@me/applications/{application.id}/role-connection` | Bearer required | Get Current User Application Role Connection |
| `discord.users.updateCurrentApplicationRoleConnection(applicationId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PUT /users/@me/applications/{application.id}/role-connection` | Bearer required | Update Current User Application Role Connection |
| `discord.users.deleteCurrentApplicationRoleConnection(applicationId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /users/@me/applications/{application.id}/role-connection` | Bearer required | Delete Current User Application Role Connection |

## voice (5)

| Wisp call | HTTP route | Auth | Purpose |
| --- | --- | --- | --- |
| `discord.voice.listRegions(query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /voice/regions` | Bot | List Voice Regions |
| `discord.voice.getCurrentUser(guildId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/voice-states/@me` | Bot | Get Current User Voice State |
| `discord.voice.getUser(guildId: string, userId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/voice-states/{user.id}` | Bot | Get User Voice State |
| `discord.voice.modifyCurrentUser(guildId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PATCH /guilds/{guild.id}/voice-states/@me` | Bot | Modify Current User Voice State |
| `discord.voice.modifyUser(guildId: string, userId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PATCH /guilds/{guild.id}/voice-states/{user.id}` | Bot | Modify User Voice State |
