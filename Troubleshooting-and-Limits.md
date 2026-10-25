# Troubleshooting and limits

Start with `wisp check` for source and manifest errors. Use `wisp doctor` to check credentials, SQLite access, intent setup, and common runtime problems without connecting the bot to Discord.

## Common problems

| Symptom | Check |
| --- | --- |
| `check` passes but `doctor` fails | Fill `.env`, verify application and guild IDs, and make sure `data/` is writable. |
| Bot connects but a slash command is missing | Run `wisp commands diff`, then `wisp commands sync`. `wisp run` never registers commands. |
| Command sync reports a name conflict | A remote command with that name is outside this project's ownership ledger. Inspect it before changing it. |
| Member or ranking data is missing | Add `guild_members` to `discord.intents` and enable Server Members Intent in the Developer Portal. Complete roster scans are required for exact ranks. |
| Message text is unavailable | Check `guild_messages` and the privileged `message_content` intent. |
| Discord returns 403 or error 50013 | Check bot and channel permissions, role hierarchy, and whether the bot can access the resource. |
| A button stops working after restart | Keep the same SQLite database and matching handler; check its `expires` value and ownership. |
| A task does not run after restart | `after` and `every` tasks are in memory and are not replayed after restart. |

## Error codes

Wisp diagnostics use code families such as `PARSE`, `MANIFEST`, `COMMAND`, `EVENT`, `REGISTRY`, `DISCORD`, `STORAGE`, `MODULE`, `PACKAGE`, `COMPONENT`, `SCHEDULE`, and `RUNTIME`. Parse and runtime errors include source locations. Catchable Discord REST errors expose `error.status`, `error.code`, and `error.wispCode`. Unexpected interaction failures log an incident ID locally.

## Runtime limits

- Source files are limited to 1 MiB. Strings and JSON operations have size limits; `json.parse` and `json.stringify` cap text at 64 KiB.
- Lists are limited to 10,000 items. Custom list sorting is limited to 1,000 items.
- Member scans require a complete roster and stop at 100,000 members.
- Scheduled tasks accept delays from 1 to 604,800 seconds, with at most 32 active tasks. They do not persist through restart.
- Gateway event handling has a concurrency cap and a bounded queue. Events are dropped with a warning if that queue fills.
- Discord REST JSON bodies and responses are limited to 1 MiB. Uploads accept up to 10 project-relative files, each up to 25 MiB.
- Discord limits message content, embeds, controls, endpoint access, and rate limits independently of Wisp.

Use `wisp test` to reproduce bot logic offline. Add `--trace` to write HTML and JSON execution trees under `.wisp/traces/`. Traces can include script results, so keep them private.

Wisp scripts cannot import Node modules, open arbitrary files, execute shell commands, or evaluate JavaScript. Review downloaded scripts and local packages before running them; the runtime is an allowlisted environment, not a hardened sandbox for hostile code.
