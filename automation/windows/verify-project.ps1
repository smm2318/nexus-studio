$ErrorActionPreference = "Stop"
$required = @(
  "package.json",
  "src-tauri/tauri.conf.json",
  "languages/registry.json",
  "languages/toolchains.json",
  "languages/servers.json",
  "engines/dotnet/Nexus.Toolchain/Nexus.Toolchain.csproj",
  "engines/cpp/workspace_guard.cpp"
)
$missing = @($required | Where-Object { -not (Test-Path $_) })
if ($missing.Count -gt 0) {
  Write-Error ("Missing release inputs: " + ($missing -join ", "))
}
$registry = Get-Content "languages/registry.json" -Raw | ConvertFrom-Json
if ($registry.languages.Count -lt 55) {
  throw "Language registry is unexpectedly small."
}
Write-Host "NEXUS Windows preflight passed: $($registry.languages.Count) languages."
