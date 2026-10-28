# Files and transcripts

## Close a ticket

`discord.closeTicket` handles a whole ticket close in one call:
1. It builds a transcript of the channel.
2. It posts the transcript to a log channel.
3. It DMs the transcript to a member, if you ask for that.
4. It deletes the channel, if you ask for that, but only after the transcript was posted somewhere.

```wisp
command "close":
    description "Close this ticket"
    option log:
        type: channel
        required: true
    execute:
        reply "Closing this ticket..."
        discord.closeTicket(interaction.channelId, {"log": options.log.id, "dm": interaction.user.id, "delete": true})
```

Reply first: building a transcript can take longer than Discord's three seconds, and once the channel is deleted there's nowhere left to reply.

| Setting | Meaning |
| --- | --- |
| `log` | Channel ID to post the transcript to |
| `dm` | User ID to DM the transcript to; leave it out to skip the DM |
| `delete` | `true` deletes the ticket channel afterwards; defaults to `false` |
| `message` | Text posted with the file; defaults to "Transcript of #channel (N messages)" |
| `reason` | Audit log reason for deleting the channel |
| `format`, `images`, `limit`, `name`, `title` | Transcript settings, below |

It returns `{name, messages, channel, logged, dmed, deleted, dm_error}`:
- If the member has DMs closed, the close still goes ahead, and `dm_error` says why.
- If posting to the log channel fails, the call raises an error and the channel is kept.
- With `delete: true` and nowhere to post, the call raises an error instead of deleting.

## Transcripts

`discord.transcript(channelId, settings)` builds a transcript without posting it. It returns `{name, text, format, messages, channel}`.

The HTML transcript looks like Discord:
- a header with the server icon and name, the channel topic, the date range, and everyone who took part, with message counts;
- avatars and role-colored names, with messages from the same person grouped;
- markdown;
- mentions, channels, roles, custom emoji, and timestamps shown as names and pictures;
- replies and slash command uses;
- embeds with their color, author, fields, images, and footer;
- image attachments, file cards, stickers, polls, threads, buttons, and Components V2 layouts;
- reactions, plus join, pin, and boost messages;
- light and dark themes, and a layout that works on a phone.

It needs nothing from the internet to open.

| Setting | Meaning |
| --- | --- |
| `format` | `"html"` (the default) or `"text"` |
| `images` | `"embed"` (the default) saves images inside the file; `"link"` keeps Discord's links |
| `limit` | How many messages, from 1 to 10,000; defaults to 1,000 |
| `name` | File name; defaults to `transcript-<channel id>.html` or `.txt` |
| `title` | Page title; defaults to "Transcript of #channel" |

Discord's image links stop working after about a day, so `"embed"` saves avatars, emoji, stickers, and images inside the file:
- The total is capped at 8 MiB, so the file still fits Discord's default upload limit.
- Images past that cap stay links, and the header says how many.
- Images are only downloaded from Discord's own servers.

Use `"images": "link"` for a small file. Text transcripts have the same header, plus replies, embed fields, attachments, and reactions as plain lines.

To read names and colors, the transcript looks up the channel, server, roles, and the members who wrote messages (up to 50). Give the bot **View Channel** and **Read Message History** in the ticket. If it can't read the server or members, the transcript still works, with plain names.

### Post a transcript without saving it

A transcript map can go straight into the files list of `discord.send`. Any `{"name": "notes.txt", "text": "..."}` map works the same way, and nothing is saved on the bot's computer:

```wisp
let t = discord.transcript(interaction.channelId, {"format": "text"})
discord.send(log_channel, "Transcript of {t.messages} messages", {}, [t])
```

## Saving files

Scripts can keep text files in the project's `files/` folder:

```wisp
let path = files.write("transcripts/{t.name}", t.text)
files.append("closed.txt", "{t.name}\n")
let notes = files.read("notes/{user.id}.txt") ?? "No notes yet"
```

| Call | Result |
| --- | --- |
| `files.write(path, text)` | Saves the file, replacing it. Returns a project path such as `files/transcripts/a.html`, which `discord.send` accepts. |
| `files.append(path, text)` | Adds to the end, creating the file if needed |
| `files.read(path)` | The text, or `null` when the file doesn't exist |
| `files.exists(path)` | `true` or `false` |
| `files.delete(path)` | `true`, or `false` when there was nothing to delete |
| `files.list(folder)` | Every file path, sorted; leave out `folder` for all of them |

Rules:
- Paths are relative to the files folder and can't leave it.
- Files are limited to 8 MiB.
- Scripts can't write `.wisp` files.
- Set `"files": {"directory": "./storage/files"}` in `wisp.json` to use another folder. It can't be the project root, `data/`, or the commands or events folder.
- New projects keep `files/` out of Git.
- In a multi-process bot, each machine has its own files folder.

## Testing

`wisp test` gives each test file its own empty files folder, so tests never touch real files. `mock.calls()` shows uploaded files as `{name, text}`:

```wisp
mock.respond("GET", "/channels/111/messages", [{"id": "5", "content": "bye", "timestamp": "2026-10-27T14:00:00Z", "author": {"id": "7", "username": "kuro"}}])
let t = discord.transcript("111", {"format": "text"})
assert.ok(t.text.contains("kuro: bye"))
mock.clear()
mock.respond("POST", "/channels/222/messages", {"id": "9"})
discord.send("222", "Closed", {}, [t])
assert.equal(mock.calls()[0].files[0].name, "transcript-111.txt")
```

The transcript also asks for the channel and server. Those lookups fail in a test unless you mock them, and the transcript then uses plain names. `wisp test` never downloads images.
