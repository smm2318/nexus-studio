#!/usr/bin/env python3
"""Validate cross-references in NEXUS language and toolchain registries."""
from __future__ import annotations

import json
import sys
from pathlib import Path


def load_json(path: Path) -> dict:
    with path.open(encoding="utf-8") as source:
        return json.load(source)


def audit(root: Path) -> list[str]:
    languages = load_json(root / "languages/registry.json")["languages"]
    toolchains = load_json(root / "languages/toolchains.json")["toolchains"]
    servers = load_json(root / "languages/servers.json")["servers"]
    ids = {item["id"] for item in languages}
    errors: list[str] = []

    if len(ids) != len(languages):
        errors.append("duplicate language identifiers")
    for group_name, entries in (("toolchain", toolchains), ("language server", servers)):
        for entry in entries:
            if not entry.get("id") or not entry.get("executable"):
                errors.append(f"{group_name} is missing id or executable")
            for language_id in entry.get("languageIds", []):
                if language_id not in ids:
                    errors.append(f"{group_name} {entry.get('id')} references unknown language {language_id}")
    if not languages:
        errors.append("language registry is empty")
    return errors


def main() -> int:
    root = Path(__file__).resolve().parents[2]
    errors = audit(root)
    if errors:
        print("\n".join(f"ERROR: {error}" for error in errors), file=sys.stderr)
        return 1
    print(f"NEXUS registry audit passed: {len(load_json(root / 'languages/registry.json')['languages'])} languages.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
