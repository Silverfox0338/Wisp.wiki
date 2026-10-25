# Interactive components

Wisp can attach buttons and selects to replies and handle modals. Put each component handler in its own file under `events/`.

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

## Dynamic layouts

Use `ui.button` to build a list of controls and pass it to `components` in a `reply:` block. `ui.rows(...)` builds action rows for message settings. A reply may contain an embed and components together.

```wisp
let buttons = [ui.button("pick_1", "First"), ui.button("pick_2", "Second")]
reply:
    content: "Choose one"
    components: buttons
```

`on button "pick_*"` catches matching button IDs. `interaction.name` is the full ID and `interaction.index` is the numeric suffix when one exists. An exact handler takes priority over a wildcard handler.

## Selects and modals

Select menus pass chosen values through `interaction.values`. User, role, and channel selects have their own handler forms. Modal handlers receive submitted text in `interaction.fields`.

```wisp
on modal "feedback":
    reply "Received: {interaction.fields.message}" ephemeral: true
```

Show a modal from an interaction handler before sending or deferring its initial response. For argument signatures, use the [VS Code extension](https://github.com/Silverfox0338/Wisp/blob/main/editors/vscode-wisp/README.md) or inspect editor completion.
