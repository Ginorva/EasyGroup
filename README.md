# EasyGroup (`dsh-easy-group`)

[![npm version](https://img.shields.io/npm/v/dsh-easy-group)](https://www.npmjs.com/package/dsh-easy-group)
[![Awesome DSH Plugin listed](https://img.shields.io/badge/Awesome%20DSH%20Plugin-listed-6d8cff)](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/blob/main/data/plugins/Ginorva__EasyGroup.yml)
[![dshfind](https://dshfind.com/api/badge/Ginorva/EasyGroup)](https://dshfind.com/api/card/Ginorva/EasyGroup?lang=en)

> Lightweight, collapsible workspace groups for DeepSeek Harness with linked group/project accents, cascading menus, and zero host changes.

English | [中文](./README.zh.md) | [GitHub](https://github.com/Ginorva/EasyGroup) | [Gitee](https://gitee.com/ginorva/easy-group) | [npm](https://www.npmjs.com/package/dsh-easy-group)

![EasyGroup preview](./docs/preview.svg)

## Previews

| Linked group & project accents + cascading menus (Dark) | Combined search across paths, groups & sessions (Light) |
| :---: | :---: |
| ![EasyGroup dark theme preview](./docs/assets/workspace-groups-dark.png) | ![EasyGroup light theme search preview](./docs/assets/workspace-groups-light.png) |

## Features

- **Collapsible group cards**: Create, rename, move up/down, and delete custom groups. Deleting a group never deletes workspaces or sessions — they return to **Ungrouped**.
- **Drag-and-drop & right-side cascading menus**: Drag workspaces onto group headers, **Ungrouped**, or between siblings to reorder. In the workspace `...` / right-click menu, **Move to group** and **Project accent** expand cleanly to the right (auto-flipping left near the viewport edge; `Escape` steps back one level).
- **Two-level linked accent colors**:
  - 8 theme-native accents (dark & light) propagate from each group card down to active project borders, header tint, folder icons, tree lines, and active session rows.
  - Override any individual project via **Project accent** (custom-colored projects keep a subtle tinted border and folder icon even when inactive), or reset to **Follow group** / explicit **Default** anytime.
- **Streamlined workspace menu & everyday actions**:
  - Workspace menu keeps the 6 essential items: `Move to group ›`, `Project accent ›`, `Rename workspace`, `Show in folder` (`Show in Finder` on macOS, reusing `open-in-app`), `Archive all sessions`, and `Delete workspace`.
  - Hover `+` creates a new session; session rows keep pin/unpin, fork, archive (with undo & active-session stop confirmation), unarchive, and Copy Session ID.
  - Collapsed groups and workspaces still surface descendant running / pending / failed / unread status dots.
- **Clean sidebar & combined search**: Hides unassigned sessions; searches group names, workspace names, **folder paths**, session titles, session IDs, and debounced history content.
- **Zero host edits & local persistence**: Shadows only `sidebar.workspaces` (`priority: -10`). Preferences live in browser `localStorage` (`dsh-easy-group:v1`), with automatic one-time read fallback from `dsh-workspace-groups:v1` (legacy key preserved).

## Installation

### From plugin market / npm

Search for `dsh-easy-group` (or `EasyGroup`) in DeepSeek Harness **Plugins**, install, and enable it.

### Local development (`link:`)

1. Add the dependency to your DSH profile `package.json` (e.g. `~/.dsh/profiles/desktop/package.json`):

   ```json
   "dsh-easy-group": "link:<absolute path to EasyGroup>"
   ```

2. Add `"dsh-easy-group"` to `dsh.profile.bundles`.
3. Run `pnpm install` inside the profile directory and restart DSH (subsequent `client.js` edits only need a page reload).

## Compatibility & Known Tradeoffs

- Targets DeepSeek Harness `^0.3.0-rc.4 || >=0.4.0-alpha.1 <0.5.0-0` and Node.js `>=20`.
- Does not re-declare `ui-workspace`'s five child slots (`sidebar.workspaces.directoryFlow`, `sidebar.workspaces.session.row.action`, `sidebar.session.row.leading`, `sidebar.session.row.trailing`, `sidebar.session.row.hover`), so third-party inline decorations injected there (e.g. schedule icons) are not rendered.
- `Show in folder` reuses the host's mounted `open-in-app` HTTP routes (`GET open-in-app/apps`, `POST open-in-app/open`) and disables itself automatically when no file manager is available (e.g. over SSH).
- Hover marquee titles and offscreen drag preview clones are simplified; the hero workspace picker, right sidebar, and modals stay untouched.

## Rollback

Disable or uninstall `dsh-easy-group` in **Plugins** to immediately restore the built-in workspace panel. Workspaces and sessions are untouched.

## Development & Tests

```bash
npm run check
npm test
```

## More DSH Plugins by Ginorva

- **[InlineAsk (`dsh-inline-ask`)](https://github.com/Ginorva/dsh-inline-ask)** — One isolated side-ask drawer per conversation: ask about code blocks (with line-range selection) or highlighted text without polluting the main chat.
- **[MemLedger (`dsh-memledger`)](https://github.com/Ginorva/memledger)** — AST repo maps, symbol-level decision ledgers, git autopsy, failure-to-recall, and executable contract suites across DSH, Claude Code, Codex, and Cursor.

## License

[MIT](./LICENSE) © 2026 Ginorva
