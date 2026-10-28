# Sharding

Discord splits a big bot's servers into shards. Each shard has its own Gateway connection, and Discord refuses a shard that holds more than 2,500 servers. Wisp shards by itself: it connects with the number of shards Discord recommends, so a bot keeps working as it grows. Small bots get one shard, and nothing changes for them.

Don't write sharding code yourself. Scripts only need the shard information below, if they need it at all.

## Shard information in scripts

`bot.shards()` lists every shard as `{id, status, ping, guilds}`. `guild.shard` is the shard a server is on.

In `commands/status.wisp`:

```wisp
command "status":
    description "Show each shard"
    execute:
        let lines = []
        for shard in bot.shards():
            lines.append("Shard {shard.id}: {shard.status}, {shard.ping} ms, {shard.guilds} servers")
        let text = lines.join("\n")
        reply "{text}\nThis server is on shard {guild.shard}"
```

A status is `ready`, `connecting`, `reconnecting`, `resuming`, `idle`, `nearly`, `waiting_for_guilds`, `identifying`, or `disconnected`. A shard whose process is restarting shows `unavailable`.

## Shard events

| Event | When it runs | Data |
| --- | --- | --- |
| `on shard_ready:` | A shard has connected | `event.shard` |
| `on shard_disconnect:` | A shard lost its connection | `event.shard`, `event.code` |
| `on shard_reconnecting:` | A shard is reconnecting | `event.shard` |
| `on shard_resume:` | A shard resumed its session | `event.shard` |

In `events/shards.wisp`:

```wisp
on shard_disconnect:
    log.warn("Shard {event.shard} dropped with code {event.code}")
```

`on ready:` still runs once, after every shard is ready. `on shard_ready:` runs once for each shard.

## Gateway requests

`discord.gateway(op, data)` picks the right shard when you leave out the shard ID:
- a presence update (op 3) goes to every shard;
- member, voice, and soundboard requests (ops 4, 8, 31, 43) go to the shard of `data.guild_id`.

Pass a shard ID as the third argument to choose one yourself.

## Settings

```json
"discord": {
  "shards": "auto",
  "processes": 1
}
```

| Setting | Meaning |
| --- | --- |
| `shards` | `"auto"` (the default) uses Discord's recommendation. A number from 1 to 1,000 fixes the count. |
| `processes` | How many processes share the shards, from 1 to 100. Defaults to 1. |

`wisp doctor` shows Discord's recommended shard count and how many sessions are left today. It warns when a fixed `shards` value is below the recommendation.

## Several processes

One process can hold many shards, so most bots never need more. A very large bot can split its shards over several processes with `"processes": 4`:
- `wisp run` starts the processes one after another, to respect Discord's connection limit.
- A process that crashes is restarted, waiting longer after each crash, up to 30 seconds.
- Ctrl+C stops every process.
- Timers and `on ready:` run once, in process 0, so an `every` timer doesn't fire once per process. `on shard_ready:` runs in each process for its own shards.
- `bot.shards()` collects every process's shards.

Several processes need PostgreSQL, MySQL, or Redis storage, because SQLite allows one process. Move existing data with `wisp storage migrate`; see [Databases and APIs](https://github.com/Silverfox0338/Wisp/wiki/Databases-and-APIs). `wisp dev` always runs one process.

## Testing

`wisp test` starts with one ready shard. Replace the list with `mock.shards([...])`, and run a shard event with `mock.runEvent`:

```wisp
mock.shards([{"id": 0, "status": "ready", "ping": 40, "guilds": 3}])
let r = mock.run("status")
assert.ok(r[0].content.starts_with("Shard 0: ready"))
mock.runEvent("shard_disconnect", {"shard": 0, "code": 1006})
```
