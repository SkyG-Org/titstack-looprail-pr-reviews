Nothing held this round. The change is clean now.

- **Both earlier findings are fixed** in edits that aren't committed yet. The dialog (`functions/private/Invoke-WinUtilISO.ps1:693`) and both spots in the guide (`docs/src/content/docs/guides/win11creator.mdx:96` and `:147`) now say the same thing: run `winget install -e --id Microsoft.OSCDIMG --scope machine` from an elevated terminal.
- **The standard-user case no longer fails.** The old advice to use a non-administrator terminal is gone. A machine-scope install goes to `%ProgramFiles%\WinGet\Packages` and `Links`, both of which `Find-WinUtilOscdimg` searches. So the manual fix is found even when WinUtil was elevated with another account's credentials.
- **The automatic install still holds.** The Microsoft.OSCDIMG 2.56 package is portable with no scope restriction, so `--scope machine` applies.
- **No test or file still uses the old text.** The only tests that mention the winget command expect the `--scope machine` form, and the old wording appears nowhere else in the source, docs or tests. The new Pester test checks the exact arguments and that the search runs again after the install. I still couldn't run it, because PowerShell isn't installed on this host.

```json
{"findings":[]}
```