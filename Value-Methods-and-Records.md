# Value methods and returned records

Reference checked against [Wisp source 2007763](https://github.com/Silverfox0338/Wisp/tree/2007763). These are Wisp calls, not JavaScript or discord.js methods. IDs passed to Discord helpers are strings.

Methods on strings, lists, and maps can be called directly on values. Mutating methods change the receiving list or mutable map. Host-provided records are read-only.

```wisp
function upper(item):
    return item.upper()

let names = ["fox", "owl"].map(upper)
let state = {"active": true}
let exists = state.contains("active")
```

## Strings

| Method or field | Description |
| --- | --- |
| `value.split(separator: string): list` | Split on a literal separator. |
| `value.trim(): string` | Remove leading and trailing whitespace. |
| `value.upper(): string` | Convert to uppercase. |
| `value.lower(): string` | Convert to lowercase. |
| `value.replace(search: string, replacement: string): string` | Replace all literal occurrences. |
| `value.starts_with(prefix: string): boolean` | Check a prefix. |
| `value.ends_with(suffix: string): boolean` | Check a suffix. |
| `value.contains(part: string): boolean` | Check for a substring. |
| `value.substring(start: number, end: number = length): string` | Slice a string by indexes. |
| `value.pad_start(length: number, fill: string = " "): string` | Pad on the left. |
| `value.pad_end(length: number, fill: string = " "): string` | Pad on the right. |
| `value.format(...values: Value[]): string` | Replace %1, %2, and other numbered placeholders. %% produces a percent sign. |
| `value.regex_match(pattern: string, flags: string = ""): boolean` | Test a bounded regular expression. |
| `value.regex_replace(pattern: string, replacement: string, flags: string = ""): string` | Replace regex matches. |
| `value.length` | Number of UTF-16 code units. |

## Lists

| Method or field | Description |
| --- | --- |
| `value.keys(): list` | List numeric indexes. |
| `value.values(): list` | Copy list values. |
| `value.entries(): list` | List {key, value} entries with string indexes. |
| `value.append(value: Value): null` | Append one item, up to 10,000 items. |
| `value.remove(value: Value): boolean` | Remove the first equal item. |
| `value.pop(index: number = last): Value \| null` | Remove and return an item; default is the last. |
| `value.insert(index: number, value: Value): null` | Insert an item at an index. |
| `value.index(value: Value): number` | Index of the first equal item, or -1. |
| `value.slice(start: number = 0, end: number = length): list` | Copy items from start to end, exclusive. |
| `value.sort(comparator: function = null): null` | Sort in place. Optional comparator returns a number. |
| `value.reverse(): null` | Reverse in place. |
| `value.map(callback: function): list` | Transform each item. |
| `value.filter(callback: function): list` | Keep items accepted by a boolean callback. |
| `value.find(callback: function): Value \| null` | First item accepted by a boolean callback, or null. |
| `value.contains(value: Value): boolean` | Check whether an item is present. |
| `value.join(separator: string): string` | Join items into a string. |
| `value.length` | Number of items. |

## Maps

| Method or field | Description |
| --- | --- |
| `value.keys(): list` | List string keys. |
| `value.values(): list` | List values. |
| `value.entries(): list` | List {key, value} records. |
| `value.contains(key: string): boolean` | Check for a key. |
| `value.remove(key: string): boolean` | Delete a key from a mutable map. |
| `value.pop(key: string, fallback: Value = null): Value` | Delete and return a key value. |
| `value.map(callback: function): list` | Transform {key, value} entries. |
| `value.filter(callback: function): list` | Keep {key, value} entries accepted by a boolean callback. |
| `value.find(callback: function): map \| null` | First {key, value} entry accepted by a boolean callback. |
| `value.length` | Number of keys. |

## Member records

| Field | Description |
| --- | --- |
| `member.data` | Saved fields for this member in this guild, like user.data.coins. Missing fields read as null; += counts from 0. |
| `member.id` | User snowflake. |
| `member.avatar` | User avatar HTTP URL. |
| `member.name` | Display name. |
| `member.nickname` | Guild nickname or null. |
| `member.username` | Account username. |
| `member.bot` | Whether this account is a bot. |
| `member.createdAt` | Account creation timestamp. |
| `member.joinedAt` | Guild membership join timestamp or null. |
| `member.roles` | Member roles. |
| `member.highestRolePosition` | Highest current role position. |
| `member.permissions` | Permission bitfield. |
| `member.mention` | Discord mention. |
| `member.rank` | Current join rank when returned by ranking APIs. |

## Discord message records

| Field | Description |
| --- | --- |
| `discordMessage.id` | Message ID. |
| `discordMessage.content` | Message text. |
| `discordMessage.channel_id` | Channel ID. |
| `discordMessage.author` | Message author. |

## Discord channel records

| Field | Description |
| --- | --- |
| `discordChannel.id` | Channel ID. |
| `discordChannel.name` | Channel name. |
| `discordChannel.type` | Discord channel type. |
| `discordChannel.guild_id` | Guild ID. |

## Event data

| Field | Description |
| --- | --- |
| `event.member` | Member in a member_join or member_leave event. |
| `event.message` | Message in a message_create, message_update, or message_delete event. |
| `event.type` | Raw Gateway dispatch name. |
| `event.data` | Raw Gateway payload. |
| `event.sequence` | Gateway sequence number. |
| `event.shard` | Shard number in a shard_ready, shard_disconnect, shard_reconnecting, or shard_resume event. |
| `event.code` | Close code in a shard_disconnect event. |

## Member event data

| Field | Description |
| --- | --- |
| `eventMember.member` | Member that joined or left. |

## Message event data

| Field | Description |
| --- | --- |
| `eventMessage.message` | Message that was created, updated, or deleted. |

## Gateway event data

| Field | Description |
| --- | --- |
| `eventGateway.type` | Raw Gateway dispatch name. |
| `eventGateway.data` | Raw Gateway payload. |
| `eventGateway.sequence` | Gateway sequence number. |

## Join-order pages

| Field | Description |
| --- | --- |
| `page.members` | Members on this page. |
| `page.page` | Current page number. |
| `page.pages` | Total page count. |
| `page.total` | Total matching members. |
