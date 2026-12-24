I found no defects. The change touches only `docs/package-lock.json`, with these effects:

- **Bumps:** `parse5` goes from 7.3.0 to 8.1.1, `entities` from 6.0.1 to 9.0.0, `hast-util-from-html` from 2.0.3 to 2.1.0, and `hast-util-raw` from 9.1.0 to 9.2.2.
- **Consumers of the old versions:** every package that used the old `parse5` or `entities` is bumped with them. `dom-serializer` keeps its own nested `entities` 4.x, so it is unaffected.
- **Removed nested `@astrojs/prism`:** the nested copy under `astro` was an exact duplicate of the top-level 4.1.2. `astro` asks for `^4.1.2`, which the top-level copy satisfies. The `starlight` copy is separate and untouched.
- **Node version:** the new `entities` needs Node 20.19 or later. The docs Dockerfile uses Node 24.

I did not run an install or a build.

```json
{"findings": []}
```