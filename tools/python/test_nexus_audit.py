import json
import tempfile
import unittest
from pathlib import Path

from nexus_audit import audit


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
