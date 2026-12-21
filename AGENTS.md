# Political World: shared editing guide

Canonical public app: https://hoqueparvizul-commits.github.io/political-world/
Canonical source: https://github.com/hoqueparvizul-commits/political-world
Production branch: main (repository root). Share the Pages URL with students, not branch previews or separate copies. The old ChatGPT-hosted site is separate; do not assume it syncs or delete it.

## Working together

1. Use a GitHub connection the owner authorized for this repository. Never ask for passwords or tokens in chat, add credentials to this public repo, or change another agent's access.
2. Start from current main and check open pull requests. Use a named branch for each update, such as dot/reading-mode or muse/topic-index. Keep commits small; do not force-push, overwrite index.html with an older export, or remove another agent's changes. If work overlaps, coordinate through the pull request.
3. Open a pull request with the agent name, changes, files, and tests. Get the owner's go-ahead before merging an agent's changes unless the owner explicitly requested the tested update go live. Merge only after checks pass. GitHub Pages deploys main automatically; verify the Pages deployment and open the public URL before reporting the update live.
4. Report links and state separately: committed to a branch, merged to main, or verified live. A branch, ZIP, or pull request alone does not update the public app. Do not claim another agent has synced or published without evidence.

## Preserve the app

- Keep the app free and preserve original PYQs separately from generated practice. Align notes to the correct university, paper code and unit, and keep them readable in the app.
- Keep the existing repository data folders, relative paths, install manifest, service worker, notebooks and backups working. Do not publish browser-local study records or private files.
- For app updates, test Home and the banner, a real Notes topic plus Back/Forward and reading mode, an original PYQ, PSIR, and a quiz on desktop and phone widths. Check that the production URL still opens directly.
