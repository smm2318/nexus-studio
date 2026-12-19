#!/usr/bin/env sh
set -eu
test -f package.json
test -f src-tauri/Cargo.toml
test -f engines/cpp/CMakeLists.txt
test -f engines/dotnet/Nexus.Toolchain/Nexus.Toolchain.csproj
test -f engines/swift/ProjectProfile.swift
test -f services/database/migrations/001_workspace_schema.sql
python3 tools/python/nexus_audit.py
ruby tools/ruby/release_manifest.rb >/dev/null
php integrations/php/registry-summary.php >/dev/null
printf '%s\n' "NEXUS polyglot preflight passed."
