The change is a routine dependency bump. It moves `postcss-selector-parser` from 6.1.5 to 6.1.6 and drops its `cssesc` dependency. I found no remaining reference to `cssesc` in `docs/package-lock.json` or `docs/package.json`, so removing its entry leaves nothing dangling. The change touches only the lockfile, so it adds no compiled-script, config or docs drift.

I did not check the new 6.1.6 integrity hash against the npm registry. I also did not read the sources inside the tarball.

```json
{"findings": []}
```