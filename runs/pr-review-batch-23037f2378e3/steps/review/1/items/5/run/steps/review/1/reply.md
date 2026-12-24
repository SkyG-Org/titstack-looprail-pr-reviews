The change is a one-line bump of `release-drafter/release-drafter` from v7 to v8 in `.github/workflows/pre-release.yaml`. I found nothing wrong with it. I did not look up the v8 release notes, so I can't say whether v8 changed its inputs or outputs.

The workflow only uses the `config-name` and `version` inputs and the `body` output, all of which stay the same. No other file in `.github` references the action, so nothing else needs to change.

```json
{"findings": []}
```