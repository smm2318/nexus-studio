import 'package:test/test.dart';
import '../lib/workspace_manifest.dart';

void main() {
  test('parses a valid workspace manifest', () {
    final manifest = WorkspaceManifest.fromJson({
      'name': 'NEXUS',
      'schemaVersion': 1,
      'roots': ['src', 'packages'],
    });
    expect(manifest.roots, ['src', 'packages']);
  });

  test('rejects unsafe roots', () {
    expect(
      () => WorkspaceManifest.fromJson({
        'name': 'NEXUS',
        'schemaVersion': 1,
        'roots': ['../outside'],
      }),
      throwsFormatException,
    );
  });
}
