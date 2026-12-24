I found nothing wrong with the change. It only touches `docs/package-lock.json`: parse5 goes from 7.3.0 to 8.1.1, which pulls entities from 6.0.1 to 9.0.0, and hast-util-from-html and hast-util-raw get minor bumps.

Each assumption I attacked held up:

- **Other packages still needing the old versions:** in the new lockfile, only hast-util-from-html and hast-util-raw depend on parse5, and both now ask for 8.x. dom-serializer still asks for entities 4.x and keeps its own nested copy (4.5.0), so the move to entities 9.0.0 doesn't reach it.
- **The removed `astro/node_modules/@astrojs/prism`:** astro's copy of markdown-satteri needs `^4.1.2`, and the shared top-level copy is 4.1.2, so npm reuses it. `npm ls` confirms the shared copy is used.
- **Node version:** entities 9 needs Node 20.19.0 or later. The docs Dockerfile uses Node 24, and the CI docs build runs in that same container.
- **Lockfile consistency:** `npm ci` succeeded in a throwaway `node:24-bookworm-slim` container on a copy of `docs/` kept outside the worktree.
- **Quiet changes in output:** I built the site at the change and at the base commit. Both built all 117 pages, and the two `dist/` trees are byte-identical, search index included. So the parse5 8 upgrade changes nothing in the rendered HTML.
- **Docs and spec:** nothing in them refers to these versions.

I deleted the temp build directories afterwards, and the worktree is still clean.

{"findings":[]}