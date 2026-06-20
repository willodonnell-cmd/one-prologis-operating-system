# One Prologis Operating System

A multi-page, dark command-center style leadership working tool converted from the One Prologis leadership framing memo.

## What it does

- Preserves the memo substance while translating it into an executive operating system.
- Provides multi-page modules for North Star, segmentation, current state, core design question, account motion, capabilities, enablement, decision framework, and proof metrics.
- Uses shared server-side JSON persistence rather than browser local storage for decisions, workstream updates, metric selections, and notes.
- Supports role-based access modes: Admin / Discussion Lead, Leadership Reviewer, Contributor, and Viewer.
- Tracks edits with user attribution from the workspace identity entered in the app.
- Includes presentation mode for broader sharing without internal scratch notes.
- Exports the shared workspace as JSON or Markdown.

## Run locally

```bash
npm run dev
```

Then open:

```text
http://localhost:4173
```

## Shared state

The local server persists shared workspace state in:

```text
data/workspace-state.json
```

The file is created automatically from `data/default-workspace.json` on first run.

The Codex Sites deployment uses the `DB` D1 binding declared in `.openai/hosting.json`.
Hosted state is stored in the `workspace_state` table and initialized automatically
from the same default workspace payload.

## Validate and package

```bash
npm run check
npm test
npm run build
```

`npm run build` creates a Sites-compatible artifact under `dist/` with:

- `dist/server/index.js`
- `dist/client/`
- `dist/.openai/hosting.json`
- `dist/.openai/drizzle/`

## Notes

This prototype intentionally uses zero external dependencies for local development.
The hosted Worker path keeps the same API surface but stores shared workspace state
in D1 instead of local files.
