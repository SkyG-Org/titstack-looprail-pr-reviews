I found nothing that breaks in this round. Last round's blocker is fixed. `.github/release-drafter.yml:19` now uses `change-template: '- $CHANGE_TITLE @$CHANGE_AUTHOR ($CHANGE_REFERENCE)'`, and v8's check for removed variables only matches names written straight after `$`, so `$CHANGE_*` names pass.

I checked everything against the v8.0.0 source and README on GitHub, read through a fetch agent. I did not run the action.

- **Output format is unchanged for human authors.**
  - `$CHANGE_AUTHOR` is a bare login, so `@$CHANGE_AUTHOR` gives `@octocat`, the same as the old `@$AUTHOR`.
  - `$CHANGE_REFERENCE` is `#123` for a pull request. The template drops the hard-coded `#`, so the old `(#123)` comes out the same, not `(##123)`.
- **The rest of the config still works.**
  - `$CHANGES` in the top-level `template` is still filled in.
  - `change-title-escapes` and `replacers` still apply to change lines and to the whole body.
  - The category-level `labels`/`label` and `exclude-labels` are deprecated but still mapped to their v8 equivalents, not rejected or ignored.
  - The release-notes filter step still receives the `body` output, and the `config-name` and `version` inputs it passes still exist.
- **No new content leaks into the notes.** v8's new commit support is off by default (`include-commits` defaults to `false`), so commits pushed without a pull request don't start appearing.
- **One small cosmetic difference, not reported:** bot authors such as dependabot now render as `@` followed by a markdown link to the bot (`@[dependabot[bot]](url)`). It still reads as `@dependabot[bot]`, so nothing breaks.
- **Docs:** no docs or spec page mentions release-drafter or the old template variables, so none need updating.

The diff covers `.github/workflows/pre-release.yaml` and the uncommitted edit to `.github/release-drafter.yml`. I changed no files and did not read or write the run state.

{"findings":[]}