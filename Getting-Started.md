# Getting started

Wisp 0.1 needs Node.js 24.17 or newer. Run `wisp version` to check the runtime installed on your machine.

## Install and create a bot

```powershell
npm install -g @silverfox0338/wisp
wisp version
wisp init my-bot
Set-Location my-bot
Copy-Item .env.example .env
```

`wisp init` creates:
- a manifest;
- a ping command;
- an offline smoke test;
- an `AGENTS.md` guide for AI coding agents;
- a `.gitignore` that leaves out `.env`, local data, script files, traces, and build output.

## Add Discord credentials

1. Create an application in the [Discord Developer Portal](https://discord.com/developers/applications) and add a bot.
2. Set `DISCORD_APPLICATION_ID` and `DISCORD_TOKEN` in the new project's `.env` file.
3. Set `DISCORD_GUILD_ID` to a server where you can test the bot.
4. Invite the bot with the `bot` and `applications.commands` scopes. Grant only the permissions your commands need.

The generated `wisp.json` refers to those environment variables. Keep the real token out of Git. Reset a token in the Developer Portal if it leaks.

## Check and run

```powershell
wisp doctor
wisp check
wisp test
wisp commands diff
wisp commands sync
wisp run
```

`doctor` checks the environment and Discord's recommended shard count. `check` validates scripts without connecting to Discord, and warns about values a handler won't have. `test` runs local tests with mock Discord responses. `commands diff` shows the registration changes, and `commands sync` applies them. `run` connects the bot without changing remote commands.

Try `/ping` in the test server after sync finishes. Stop the bot with Ctrl+C. Use `wisp dev` for script reload while editing; manifest and Gateway intent changes still require a restart. Run `wisp fmt` to tidy spacing in every `.wisp` file.

## Build from a checkout

From the repository root:

```powershell
npm ci
npm run lint
npm test
npm link
```

`npm link` exposes the local source build as `wisp`. See [Projects and CLI](https://github.com/Silverfox0338/Wisp/wiki/Projects-and-CLI) for project settings and the command list.
