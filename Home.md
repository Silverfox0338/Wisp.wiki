# Wisp wiki

Wisp is a scripting language and CLI for Discord bots. Start with a slash command, then add events, interactive components, and storage as your bot grows.

## API reference

The [API reference](https://github.com/Silverfox0338/Wisp/wiki/API-Reference) lists every Wisp built-in, value method, Discord shortcut and grouped helper, and all 213 named HTTP routes. Start with [Discord shortcuts](https://github.com/Silverfox0338/Wisp/wiki/Discord-Shortcuts) for common bot tasks.

## Start here

1. [Getting started](https://github.com/Silverfox0338/Wisp/wiki/Getting-Started): install Wisp and run a bot in a test server.
2. [Projects and CLI](https://github.com/Silverfox0338/Wisp/wiki/Projects-and-CLI): configure a project, validate scripts, test offline, and sync commands.
3. [Language](https://github.com/Silverfox0338/Wisp/wiki/Language): learn Wisp syntax, values, functions, and modules.
4. [Language syntax](https://github.com/Silverfox0338/Wisp/wiki/Language-Syntax): exact forms for declarations, statements, expressions, and events.
5. [Project configuration](https://github.com/Silverfox0338/Wisp/wiki/Project-Configuration): every manifest field and environment setting.

## Build more

- [Discord API](https://github.com/Silverfox0338/Wisp/wiki/Discord-API): use REST helpers, Gateway events, and permissions.
- [Discord intents and permissions](https://github.com/Silverfox0338/Wisp/wiki/Discord-Intents-and-Permissions): accepted intent names and permission flags.
- [Interactive components](https://github.com/Silverfox0338/Wisp/wiki/Interactive-Components): handle buttons, selects, and modals.
- [Modules, storage, and tasks](https://github.com/Silverfox0338/Wisp/wiki/Modules-Storage-and-Tasks): share code, save data, and schedule work.
- [Troubleshooting and limits](https://github.com/Silverfox0338/Wisp/wiki/Troubleshooting-and-Limits): common failures, diagnostics, and runtime limits.
- [HTTP helper index](https://github.com/Silverfox0338/Wisp/blob/main/DISCORD_HTTP_API.md): look up named Discord REST routes.
- [VS Code extension](https://github.com/Silverfox0338/Wisp/blob/main/editors/vscode-wisp/README.md): install the editor extension.

Wisp needs Node.js 24.17 or newer. The runtime uses `discord.js` and stores local bot state in SQLite. Keep bot tokens in `.env`, outside version control.
