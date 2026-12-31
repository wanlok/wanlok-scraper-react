# wanlok-scraper-react

A React + Vite web page for the scraper app. In dev, `/api` is proxied to the phone (see `vite.config.ts`). The API is served by `~/Files/Projects/wanlok-scraper-kotlin`. When the phone can't be reached, the dev proxy answers `503` (the phone's own API never does), and `src/utils/api.ts` relies on that to detect it.

## Rules

- **Colours:** write every colour as a 6-character uppercase hex, e.g. `#EEEEEE`. No 3-character hex, no lowercase, no `rgb()` or named colours. Define colours only in `src/colours.ts` and use them from there.
- **HTML:** it must be valid per the HTML spec, e.g. only phrasing content inside `<summary>`. Use a `<span>` with `display: block`, not a `<div>`.
- **Functions:** use arrow functions for all functions, including components and object methods. Do not use the `function` keyword or method shorthand.
- **Function bodies:** always give arrow functions a block body with an explicit `return`, even for one-line bodies. Write `(x) => { return x * 2; }`, not `(x) => x * 2`, and `onClick={() => { doSomething(); }}`, not `onClick={() => doSomething()}`. Type annotations such as `() => void` are not affected.
- **Exports:** use named exports and named imports. Do not put `export default` on a separate line. Config files that require a default export, such as `vite.config.ts`, use it inline (`export default defineConfig({...})`).
- **Wrappers:** the `W` prefix is only for a reusable component in `src/components` whose natural name is already an HTML element or an imported name, so the two can't be confused: `WButton` (`<button>`), `WTable` (`<table>`), `WLink` (react-router `Link`). Any other component has no prefix: `TextInput`, `TopBar`, `Field`.
- **Braces:** always use braces for `if`, `else`, `for` and `while`, even when the body is a single statement.
- **Comments:** avoid inline `//` comments. Only add one when it explains something that is not obvious from the code, such as a non-obvious reason or a workaround. Do not add comments that just restate what the code does.
- **Styling:** no UI library such as MUI. Use plain HTML, CSS and JavaScript.
- **Server requests:** send every request to the server through `api` in `src/utils/api.ts`, never with `fetch` directly. The only exception is the Export download, which is a browser navigation.
- **Checks:** run `npx tsc --noEmit` after changes. `npm run build` runs it too, and it covers `vite.config.ts`.
- **Edits:** make every file change with the Edit or Write tool so the user can review and approve the diff in the IDE. Never modify files through Bash (Python, `perl`, `sed`, `awk`, `tee`, `>` redirects or heredocs). For a change across many places, use one Edit per place. Use Bash only for builds, git and read-only commands.
- **Git:** commit and push only when the user explicitly says so.

## Offline mode

- `src/utils/offlineMode.ts` keeps a per-tab flag in `sessionStorage`. Components read it with `useOfflineMode()`.
- `api` turns the flag on when a request can't connect or the dev proxy answers `503`. A successful task list load turns it off. The Connect button on the list page runs that load (`reload` in `useTasks`), and while the flag is on the list page does not fetch by itself.
- While offline, Save keeps the task in `localStorage` under the key `tasks` (`useLocalTasks`), with a random UUID like the phone's. The list shows these tasks first, with a `Local` label. Saving a local task while online sends it to the server and removes the local copy.
- While offline, Run and Test Page Selector are disabled, because they need the server.
- `api` can give up on a request after a `timeout` (milliseconds), which counts as offline. Only the task list load sets one, 5 seconds. Every other request waits as long as the server takes, because Run and Test Page Selector can take a long time.
