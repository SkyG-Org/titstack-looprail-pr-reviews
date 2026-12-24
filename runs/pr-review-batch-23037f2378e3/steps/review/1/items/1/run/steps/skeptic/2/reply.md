Nothing held this round. Both issues from last round are fixed in the uncommitted edits.

- **Dialog advice:** the "oscdimg Not Found" dialog (`functions/private/Invoke-WinUtilISO.ps1:693`) now gives one manual path: `winget install -e --id Microsoft.OSCDIMG --scope machine` from an elevated terminal. That installs under `ProgramFiles\WinGet`, which `Find-WinUtilOscdimg` searches whichever account WinUtil runs as. So it also works when elevation uses a different admin account.
- **Docs:** the note at `docs/src/content/docs/guides/win11creator.mdx:96` and the troubleshooting row at `:147` now give that same elevated, machine-scope command. They match the dialog.
- **Remaining mentions:** a search of tracked files (excluding the generated `winutil.ps1`) found no other copy of the old advice. The two Pester checks look for the same `--scope machine` arguments that the code passes.

From last round, still true:
- **Install itself:** the `Microsoft.OSCDIMG` manifest is a portable package with no scope restriction, so `--scope machine` applies to it.
- **Elevation:** `scripts/start.ps1` always relaunches WinUtil as administrator, so a machine-scope install has the rights it needs.
- **Tests not run:** Pester isn't installed on this host, so I read the tests but didn't run them.

```json
{"findings":[]}
```