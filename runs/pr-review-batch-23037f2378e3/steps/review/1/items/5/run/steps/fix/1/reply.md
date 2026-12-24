I fixed the finding, and it was correct. `.github/release-drafter.yml:20` now reads `change-template: '- $CHANGE_TITLE @$CHANGE_AUTHOR ($CHANGE_REFERENCE)'`. Before, it used `$TITLE`, `$AUTHOR` and `$NUMBER`, which v8 removes and rejects when it reads the config.

I took the new names from the v8.0.0 README and its config-validation source. One detail: v8's `$CHANGE_REFERENCE` already includes the `#` (it renders as `#42`), so I dropped the extra `#` the old `(#$NUMBER)` had. The release-notes filter step matches on PR titles, so the new format doesn't affect it.

**Checks:**
- A search for every variable name v8's validator rejects finds none left in the file.
- I couldn't parse the YAML locally because the PyYAML module isn't installed here. The edit only swaps one single-quoted string for another, so the structure is unchanged.
- The pre-release workflow only runs when started by hand, so the change hasn't been tested in CI.

**Unconfirmed:** the v8 docs describe `$CHANGE_AUTHOR` as the author's username but don't say whether it already includes `@`. I kept the `@` in front, as the old template had. If it does include one, entries will show `@@name`.

**Outside this finding, left as they are:** v8 treats the top-level `exclude-labels` as deprecated and now shows category labels under `when:`. Neither is listed here and neither is shown to throw an error, but they're worth checking before the first v8 release. Nothing is committed.

{"summary":"Fixed the release-drafter v8 finding: `.github/release-drafter.yml` change-template now uses the v8 names, `- $CHANGE_TITLE @$CHANGE_AUTHOR ($CHANGE_REFERENCE)`, in place of the removed `$TITLE`/`$AUTHOR`/`$NUMBER`. The extra `#` is dropped because `$CHANGE_REFERENCE` already renders as `#42`. A search confirms no names v8 rejects remain. It is not tested in CI because the workflow only runs by hand, and the docs don't say whether `$CHANGE_AUTHOR` already has an `@`. No finding was left alone. v8 also deprecates the top-level `exclude-labels` and shows category labels under `when:`, but those were not listed and were left as they are."}