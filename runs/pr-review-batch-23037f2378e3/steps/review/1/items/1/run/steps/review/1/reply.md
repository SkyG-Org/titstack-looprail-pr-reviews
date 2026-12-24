The change looks correct. `Find-WinUtilOscdimg` already searches `$env:ProgramFiles\WinGet\Packages` and `\Links`, so the machine-scope install gets found after it runs. The test updates match the new argument string. The warning message is accurate enough.

```json
{"findings": []}
```