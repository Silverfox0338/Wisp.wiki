# Replies and layouts

`reply "text"` answers a command. Add `ephemeral: true` for a private reply. For anything richer, use a `reply:` block. Buttons, selects, and modals are covered in [Interactive components](https://github.com/Silverfox0338/Wisp/wiki/Interactive-Components).

## Classic embeds

```wisp
reply:
    embed:
        title: "Welcome"
        color: "#8B5CF6"
        markdown:
            ## Hello, {user.name}!
            Your account is ready.
    row:
        button "start":
            label: "Start"
            style: primary
```

Classic replies support content, one embed, and action rows. `reply v1:` is an optional explicit spelling.

## Components V2 (embed 2.0)

Discord calls its newer embed-like layouts **Components V2**. Use `reply v2:`:

```wisp
reply v2:
    container:
        accent: "#8B5CF6"
        markdown:
            ## Welcome
            Choose what to do next, {user.name}!
        separator
        section:
            text: "Status: Ready"
            thumbnail: user.avatar
        row:
            button "start":
                label: "Start"
                style: primary
```

How the blocks work:
- `markdown:` starts an unquoted Markdown block. Inside it, `#` is a heading and `{...}` fills in Wisp values. Elsewhere, `#` starts a Wisp comment.
- `text: "..."` takes a quoted string or an expression.
- Containers, sections, thumbnails beside text, galleries, and separators need `reply v2:`.
- Rows use Wisp's persistent button and select handlers.

For computed layouts or channel messages, use `ui.embed2(...)`, `ui.v2(...)`, and the other UI builders with `discord.send(channelId, payload)` or `discord.messages.send(channelId, payload)`. File displays use `attachment://filename` with the matching upload through `discord.messages.send(..., files)`.

V2 messages use components instead of `content` and `embeds`, and the `IS_COMPONENTS_V2` flag stays on a message after it's created. See [Discord's component reference](https://docs.discord.com/developers/components/reference) for layout details.

## Paged lists

`reply pages:` turns a list into an embed with ◀ ▶ buttons. Each item becomes one line:

```wisp
command "leaderboard":
    description "Show the richest members"
    execute:
        reply pages:
            items: guild.top("coins", 50)
            per_page: 10
            title: "Leaderboard"
            each row:
                "{row.rank}. {row.mention}: {row.value} coins"
```

Inside `each`, `index` counts the items from 1. Optional fields are `color`, `ephemeral`, and `empty` (the text shown for an empty list). Only the member who ran the command can turn the pages. The lines are worked out when the reply is sent and saved with the message, up to 16 KiB.

## Role menus

`roles:` adds a menu where members pick their own roles:

```wisp
reply:
    text: "Pick the pings you want"
    roles:
        "Announcements": "111111111111111111"
        "Events": "222222222222222222"
    pick: many
```

Roles a member picks are added, and the menu's other roles are removed. Use `pick: one` to allow a single role. The bot needs **Manage Roles**, and its highest role must be above the menu roles. No handler or database row is needed.
