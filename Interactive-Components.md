# Interactive components

Wisp can attach buttons and selects to replies and handle modals. Put each component handler in its own file under `events/`. For embeds, Components V2, paged lists, and role menus, see [Replies and layouts](https://github.com/Silverfox0338/Wisp/wiki/Replies-and-Layouts).

Component handlers have `guild` and `user`, the same as commands, so `user.data.coins += 1` in a button handler saves for the member who clicked. Test a handler offline with `mock.press("name", {...})`; see [Projects and CLI](https://github.com/Silverfox0338/Wisp/wiki/Projects-and-CLI).

The callable builders are listed in the [Core API reference](https://github.com/Silverfox0338/Wisp/wiki/Core-API#ui-builders). You can declare controls inside `reply:` or build them with `ui.button`, `ui.select`, and `ui.modal`.

## Buttons

In `commands/confirm.wisp`:

```wisp
command "confirm":
    description "Ask for confirmation"
    execute:
        reply:
            content: "Continue?"
            button "confirm":
                label: "Confirm"
                style: "success"
                owner: "user"
                state: {"origin": "confirm"}
```

In `events/confirm.wisp`:

```wisp
on button "confirm":
    reply "Confirmed: {interaction.state.origin}" ephemeral: true
```

Buttons and selects persist in SQLite by default while their Discord message exists. Set `expires: 300` to expire a control after five minutes, or `expires: 0` to request no Wisp expiration explicitly. The database and matching handler must still exist after a restart.

| Button field | Accepted value |
| --- | --- |
| `label` | Required nonempty text, up to 80 characters |
| `style` | `"primary"`, `"secondary"`, `"success"`, or `"danger"`; defaults to `"primary"` |
| `owner` | `"any"` or `"user"`; defaults to `"any"` |
| `expires` | Seconds until expiration; `0` means no Wisp expiration |
| `state` | JSON-compatible map exposed as `interaction.state` |

## Dynamic layouts

Use `ui.button` to build a list of controls and pass it to `components` in a `reply:` block. `ui.rows(...)` builds action rows for message settings. A reply may contain an embed and components together.

```wisp
let buttons = [ui.button("pick_1", "First"), ui.button("pick_2", "Second")]
reply:
    content: "Choose one"
    components: buttons
```

`on button "pick_*"` catches matching button IDs. `interaction.name` is the full ID and `interaction.index` is the numeric suffix when one exists. An exact handler takes priority over a wildcard handler.

One reply supports up to five action rows. Buttons share a row in groups of five; each select uses a row. Wisp accepts 1 to 25 components in a reply, subject to that row limit.

## Selects and modals

Select menus pass chosen values through `interaction.values`. User, role, and channel selects have their own handler forms. Modal handlers receive submitted text in `interaction.fields`.

```wisp
command "choose":
    description "Choose a color"
    execute:
        reply:
            content: "Pick one"
            select "color":
                placeholder: "Choose a color"
                choice "red":
                    label: "Red"
                choice "blue":
                    label: "Blue"
```

An `on select "color":` handler reads the selected strings from `interaction.values`. A string select needs 1 to 25 unique choices; each choice has a required `label` and optional `description`. `user_select`, `role_select`, and `channel_select` have no `choice` blocks.

| Select field | Accepted value |
| --- | --- |
| `placeholder` | Optional text, up to 150 characters |
| `min` | Minimum selected values, 0 to 25; defaults to 1 |
| `max` | Maximum selected values, 1 to 25; defaults to 1 |
| `owner`, `expires`, `state` | Same meaning as for buttons |

For string selects, `max` cannot exceed the number of choices. Choice values and labels are limited to 100 characters; choice descriptions are optional and limited to 100 characters.

Show a modal from a command or component handler before its initial response is acknowledged:

```wisp
command "feedback":
    description "Send feedback"
    execute:
        show modal "feedback":
            title: "Feedback"
            owner: "user"
            input "message":
                label: "Your message"
                style: "paragraph"
```

```wisp
on modal "feedback":
    reply "Received: {interaction.fields.message}" ephemeral: true
```

Show a modal from an interaction handler before sending or deferring its initial response. For argument signatures, use the [VS Code extension](https://github.com/Silverfox0338/Wisp/blob/main/editors/vscode-wisp/README.md) or inspect editor completion.

A modal needs 1 to 5 text inputs. Its title is limited to 45 characters. Each input accepts `label`, `style` (`"short"` or `"paragraph"`), `required`, `min`, `max`, `placeholder`, and `value`. Input text can be up to 4,000 characters. Modals expire after one hour by default; set `expires` to choose another duration.

Wisp checks component kind, guild, optional owner, expiration, and the currently loaded handler before dispatch. `owner: "user"` restricts a control to the user who received it. Validate sensitive actions against current Discord permissions as well; stored state and selected values are input data, not permission checks.
