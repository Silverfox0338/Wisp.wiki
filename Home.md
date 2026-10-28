# Wisp wiki

Wisp is a scripting language and CLI for Discord bots. You write `.wisp` files, and `wisp run` runs them as a bot. Start with a slash command, then add events, buttons, saved data, and timers as your bot grows.

This wiki covers Wisp 0.1. Projects made with 0.1.0 keep working on every 0.1.x release, and older projects keep working too.

## Start here

1. [Getting started](https://github.com/Silverfox0338/Wisp/wiki/Getting-Started): install Wisp and run a bot in a test server.
2. [Projects and CLI](https://github.com/Silverfox0338/Wisp/wiki/Projects-and-CLI): the project layout, the `wisp` commands, and offline tests.
3. [Language](https://github.com/Silverfox0338/Wisp/wiki/Language): values, control flow, functions, modules, and errors.
4. [Language syntax](https://github.com/Silverfox0338/Wisp/wiki/Language-Syntax): the exact forms for commands, statements, operators, and events.
5. [Project configuration](https://github.com/Silverfox0338/Wisp/wiki/Project-Configuration): every `wisp.json` field and environment setting.

## Build more

- [Replies and layouts](https://github.com/Silverfox0338/Wisp/wiki/Replies-and-Layouts): embeds, Components V2, paged lists, and role menus.
- [Interactive components](https://github.com/Silverfox0338/Wisp/wiki/Interactive-Components): buttons, selects, and modals.
- [Modules, storage, and tasks](https://github.com/Silverfox0338/Wisp/wiki/Modules-Storage-and-Tasks): shared code, saved member and server data, leaderboards, and timers.
- [Databases and APIs](https://github.com/Silverfox0338/Wisp/wiki/Databases-and-APIs): PostgreSQL, MySQL, Redis, and web APIs with keys kept out of scripts.
- [Files and transcripts](https://github.com/Silverfox0338/Wisp/wiki/Files-and-Transcripts): ticket transcripts that look like Discord, and text files.
- [Sharding](https://github.com/Silverfox0338/Wisp/wiki/Sharding): how Wisp grows past 2,500 servers, and several processes for very large bots.
- [Discord API](https://github.com/Silverfox0338/Wisp/wiki/Discord-API): REST helpers, Gateway events, and permissions.
- [Troubleshooting and limits](https://github.com/Silverfox0338/Wisp/wiki/Troubleshooting-and-Limits): common failures, diagnostics, and runtime limits.

## API reference

The [API reference](https://github.com/Silverfox0338/Wisp/wiki/API-Reference) lists every Wisp built-in, value method, Discord shortcut and grouped helper, and all 213 named HTTP routes. Start with [Discord shortcuts](https://github.com/Silverfox0338/Wisp/wiki/Discord-Shortcuts) for common bot tasks.

## Help for AI coding agents

Every project made by `wisp init` includes an `AGENTS.md` guide. It tells Claude, Codex, Cursor, Copilot, and other agents what Wisp is, how to work in a project, and which Python and JavaScript habits don't apply.

Wisp needs Node.js 24.17 or newer. It uses `discord.js` to connect to Discord and keeps bot data in SQLite unless you choose another database. Keep bot tokens in `.env`, out of version control. The [VS Code extension](https://github.com/Silverfox0338/Wisp/blob/main/editors/vscode-wisp/README.md) adds highlighting, errors as you type, completion, formatting, and snippets.
