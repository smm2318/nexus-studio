import json
import sqlite3
import tempfile
import unittest
from pathlib import Path

from nexus_audit import audit

ROOT = Path(__file__).resolve().parents[2]


class RegistryAuditTests(unittest.TestCase):
    def test_valid_registry(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            (root / "languages").mkdir()
            (root / "languages/registry.json").write_text(json.dumps({
                "languages": [{"id": "python"}]
            }), encoding="utf-8")
            (root / "languages/toolchains.json").write_text(json.dumps({
                "toolchains": [{"id": "python", "executable": "python", "languageIds": ["python"]}]
            }), encoding="utf-8")
            (root / "languages/servers.json").write_text(json.dumps({
                "servers": [{"id": "pyright", "executable": "pyright", "languageIds": ["python"]}]
            }), encoding="utf-8")
            self.assertEqual(audit(root), [])

    def test_workspace_schema_migration(self):
        connection = sqlite3.connect(":memory:")
        schema = ROOT / "services/database/migrations/001_workspace_schema.sql"
        connection.executescript(schema.read_text(encoding="utf-8"))
        tables = {row[0] for row in connection.execute("SELECT name FROM sqlite_master WHERE type='table'")}
        self.assertTrue({"workspaces", "workspace_tasks", "installed_extensions"}.issubset(tables))
        connection.close()

    def test_unknown_language_is_rejected(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            (root / "languages").mkdir()
            (root / "languages/registry.json").write_text('{"languages":[{"id":"python"}]}', encoding="utf-8")
            (root / "languages/toolchains.json").write_text(
                '{"toolchains":[{"id":"x","executable":"x","languageIds":["made-up"]}]}', encoding="utf-8")
            (root / "languages/servers.json").write_text('{"servers":[]}', encoding="utf-8")
            self.assertTrue(any("made-up" in error for error in audit(root)))


if __name__ == "__main__":
    unittest.main()
