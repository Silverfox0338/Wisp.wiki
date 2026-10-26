# Discord routes: Applications and automation

Reference checked against [Wisp source 8710b64](https://github.com/Silverfox0338/Wisp/tree/8710b64). These are Wisp calls, not JavaScript or discord.js methods. IDs passed to Discord helpers are strings.

[Route index](https://github.com/Silverfox0338/Wisp/wiki/Discord-HTTP-Routes) · [Shortcuts](https://github.com/Silverfox0338/Wisp/wiki/Discord-Shortcuts) · [Grouped helpers](https://github.com/Silverfox0338/Wisp/wiki/Discord-Grouped-Helpers)

## identities (5)

| Wisp call | HTTP route | Auth | Purpose |
| --- | --- | --- | --- |
| `discord.identities.updateProfile(applicationId: string, userId: string, providerIssuedUserId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PATCH /applications/{application_id}/users/{user_id}/identities/{provider_issued_user_id}/profile` | Bot | Update Application Identity Profile |
| `discord.identities.getProfile(applicationId: string, userId: string, providerIssuedUserId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /applications/{application_id}/users/{user_id}/identities/{provider_issued_user_id}/profile` | Bot | Get Application Identity Profile |
| `discord.identities.getByUserID(userId: string, applicationId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /users/{user_id}/application-identities/{application_id}` | Bot | Get Application Identities by User ID |
| `discord.identities.getByExternalID(applicationId: string, providerType: string, providerIssuedUserId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /applications/{application_id}/application-identities/{provider_type}/{provider_issued_user_id}` | Bot | Get Application Identities by External ID |
| `discord.identities.delete(userId: string, applicationId: string, providerType: string, providerIssuedUserId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /users/{user_id}/application-identities/{application_id}/{provider_type}/{provider_issued_user_id}/delete` | Bot | Delete Application Identity |

## roleMetadata (2)

| Wisp call | HTTP route | Auth | Purpose |
| --- | --- | --- | --- |
| `discord.roleMetadata.get(applicationId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /applications/{application.id}/role-connections/metadata` | Bot | Get Application Role Connection Metadata Records |
| `discord.roleMetadata.update(applicationId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PUT /applications/{application.id}/role-connections/metadata` | Bot | Update Application Role Connection Metadata Records |

## applications (3)

| Wisp call | HTTP route | Auth | Purpose |
| --- | --- | --- | --- |
| `discord.applications.getCurrent(query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /applications/@me` | Bot | Get Current Application |
| `discord.applications.editCurrent(options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PATCH /applications/@me` | Bot | Edit Current Application |
| `discord.applications.getActivityInstance(applicationId: string, instanceId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /applications/{application.id}/activity-instances/{instance_id}` | Bot | Get Application Activity Instance |

## audits (1)

| Wisp call | HTTP route | Auth | Purpose |
| --- | --- | --- | --- |
| `discord.audits.get(guildId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/audit-logs` | Bot | Get Guild Audit Log |

## automod (5)

| Wisp call | HTTP route | Auth | Purpose |
| --- | --- | --- | --- |
| `discord.automod.list(guildId: string): list` | `GET /guilds/{guild.id}/auto-moderation/rules` | Bot | List Auto Moderation Rules for Guild |
| `discord.automod.get(guildId: string, ruleId: string): map` | `GET /guilds/{guild.id}/auto-moderation/rules/{auto_moderation_rule.id}` | Bot | Get Auto Moderation Rule |
| `discord.automod.create(guildId: string, options: map, reason: string \| null = null): map` | `POST /guilds/{guild.id}/auto-moderation/rules` | Bot | Create Auto Moderation Rule |
| `discord.automod.modify(guildId: string, autoModerationRuleId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PATCH /guilds/{guild.id}/auto-moderation/rules/{auto_moderation_rule.id}` | Bot | Modify Auto Moderation Rule |
| `discord.automod.delete(guildId: string, ruleId: string, reason: string \| null = null): null` | `DELETE /guilds/{guild.id}/auto-moderation/rules/{auto_moderation_rule.id}` | Bot | Delete Auto Moderation Rule |

## entitlements (5)

| Wisp call | HTTP route | Auth | Purpose |
| --- | --- | --- | --- |
| `discord.entitlements.list(applicationId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /applications/{application.id}/entitlements` | Bot | List Entitlements |
| `discord.entitlements.get(applicationId: string, entitlementId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /applications/{application.id}/entitlements/{entitlement.id}` | Bot | Get Entitlement |
| `discord.entitlements.consume(applicationId: string, entitlementId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /applications/{application.id}/entitlements/{entitlement.id}/consume` | Bot | Consume an Entitlement |
| `discord.entitlements.createTest(applicationId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /applications/{application.id}/entitlements` | Bot | Create Test Entitlement |
| `discord.entitlements.deleteTest(applicationId: string, entitlementId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /applications/{application.id}/entitlements/{entitlement.id}` | Bot | Delete Test Entitlement |

## events (6)

| Wisp call | HTTP route | Auth | Purpose |
| --- | --- | --- | --- |
| `discord.events.list(guildId: string, query: map \| null = null): list` | `GET /guilds/{guild.id}/scheduled-events` | Bot | List Scheduled Events for Guild |
| `discord.events.create(guildId: string, options: map, reason: string \| null = null): map` | `POST /guilds/{guild.id}/scheduled-events` | Bot | Create Guild Scheduled Event |
| `discord.events.get(guildId: string, eventId: string, query: map \| null = null): map` | `GET /guilds/{guild.id}/scheduled-events/{guild_scheduled_event.id}` | Bot | Get Guild Scheduled Event |
| `discord.events.modify(guildId: string, guildScheduledEventId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PATCH /guilds/{guild.id}/scheduled-events/{guild_scheduled_event.id}` | Bot | Modify Guild Scheduled Event |
| `discord.events.delete(guildId: string, eventId: string): null` | `DELETE /guilds/{guild.id}/scheduled-events/{guild_scheduled_event.id}` | Bot | Delete Guild Scheduled Event |
| `discord.events.getUsers(guildId: string, guildScheduledEventId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/scheduled-events/{guild_scheduled_event.id}/users` | Bot | Get Guild Scheduled Event Users |

## templates (6)

| Wisp call | HTTP route | Auth | Purpose |
| --- | --- | --- | --- |
| `discord.templates.get(templateCode: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/templates/{template.code}` | Bot | Get Guild Template |
| `discord.templates.getAll(guildId: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `GET /guilds/{guild.id}/templates` | Bot | Get Guild Templates |
| `discord.templates.create(guildId: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `POST /guilds/{guild.id}/templates` | Bot | Create Guild Template |
| `discord.templates.sync(guildId: string, templateCode: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PUT /guilds/{guild.id}/templates/{template.code}` | Bot | Sync Guild Template |
| `discord.templates.modify(guildId: string, templateCode: string, options: map \| null = null, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `PATCH /guilds/{guild.id}/templates/{template.code}` | Bot | Modify Guild Template |
| `discord.templates.delete(guildId: string, templateCode: string, query: map \| null = null, reason: string \| null = null, files: list \| null = null): Value` | `DELETE /guilds/{guild.id}/templates/{template.code}` | Bot | Delete Guild Template |
