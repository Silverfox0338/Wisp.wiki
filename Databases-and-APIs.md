# Databases and APIs

## External databases

Wisp keeps its own data in SQLite by default. Add named PostgreSQL, MySQL, or Redis connections to `wisp.json`, and keep credentials in `.env` or environment variables:

```json
{
  "databases": {
    "main": {"engine": "postgres", "url": "${DATABASE_URL}"},
    "cache": {"engine": "redis", "url": "${REDIS_URL}"}
  },
  "storage": {"connection": "main"}
}
```

`"storage": {"connection": "main"}` moves all Wisp data to that connection, which is also what several processes need; see [Sharding](https://github.com/Silverfox0338/Wisp/wiki/Sharding). Leave `storage` alone to keep SQLite while still using the connections from scripts. MySQL uses `"engine": "mysql"` and a `mysql://` URL.

Each connection is available under `db`:

```wisp
let result = db.main.sql("SELECT name FROM members WHERE id = ?", [user.id])
let names = result.rows
db.cache.set("member_count", 42, 300)
let count = db.cache.get("member_count")
```

- `sql` runs one statement and returns `{rows, affected}`.
- Use `?` parameters on PostgreSQL and MySQL, never text built from input. Write `??` for a literal PostgreSQL `?` operator.
- Redis supports `get`, `set`, `has`, `delete`, and `increment`. Values are JSON-compatible, and the optional `set` expiry is in seconds.
- Wisp waits for database calls by itself.

### Move from SQLite

Stop the bot, then run from the project folder:

```powershell
wisp storage migrate --from ./data/bot.db --to main --yes
```

The target must be empty, and the SQLite file is kept. Then set `storage` to `{"connection": "main"}`. Saved data, cooldowns, timers, components, and leaderboard indexes all move.

`wisp test` stays offline. Use `mock.dbRespond(connection, operation, result)` to answer a database call and `mock.dbCalls()` to see the calls.

## External APIs

Scripts call web APIs with `http` and `apis`:
- list the hosts scripts may reach under `http.allow`;
- declare services that need keys under `http.apis`, so the key stays in `.env` and never appears in script values.

```json
{
  "http": {
    "allow": ["api.github.com", "*.example.org"],
    "apis": {
      "weather": {
        "base_url": "https://api.openweathermap.org/data/2.5",
        "query": {"appid": "${WEATHER_KEY}", "units": "metric"},
        "cache_seconds": 60
      }
    }
  }
}
```

```wisp
command "weather":
    description "Current weather"
    option city:
        type: string
        required: true
    execute:
        let r = apis.weather.get("/weather", {"query": {"q": options.city}})
        if r.ok:
            reply "{options.city}: {r.json.main.temp}°C"
        else:
            reply "Weather is unavailable right now ({r.status})"
```

`http.get`, `post`, `put`, `patch`, `delete`, and `request(method, url, options)` take an options map: `headers`, `query`, `json` or `body`, and `timeout_ms`.
- Named APIs take a path relative to `base_url`. Their configured headers and query values always win over the script's.
- A response is `{status, ok, headers, text, truncated, json}`.
- Responses outside 2xx are returned, not raised. Blocked hosts, network failures, timeouts, and oversized responses raise `HTTP002` through `HTTP004`, which `try`/`catch` can handle.

### Safety and limits

- Requests use HTTPS unless a host is listed as `http://host`.
- Requests to private, loopback, and cloud metadata addresses are refused, including through DNS or redirects.
- Redirects are limited to 3. Named APIs never redirect to another origin.
- Response bodies are limited to 1 MiB and request bodies to 64 KiB.
- The default timeout is 8 seconds, and every request also stops when its command, event, or task times out.
- Headers whose names look secret (`auth`, `key`, `token`, `secret`, `password`, `cookie`) must use `${ENV}` references.

Slow commands are deferred automatically after 1.8 seconds. Add `defer: ephemeral` to a command when its eventual reply is private.

### Testing

`wisp test` never touches the network:
- `mock.httpRespond("GET", "https://api.openweathermap.org/data/2.5/weather", {"json": {...}})` queues a response. A trailing `*` matches any path suffix.
- `mock.httpFail(method, url)` simulates a network failure.
- `mock.httpCalls()` records requests, with secret headers redacted.

Unmocked requests fail the test.
