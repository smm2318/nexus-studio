class WorkspaceManifest {
  final String name;
  final int schemaVersion;
  final List<String> roots;

  const WorkspaceManifest({
    required this.name,
    required this.schemaVersion,
    required this.roots,
  });

  factory WorkspaceManifest.fromJson(Map<String, Object?> json) {
    final name = json['name'];
    final version = json['schemaVersion'];
    final roots = json['roots'];
    if (name is! String || name.trim().isEmpty) {
      throw const FormatException('Manifest name is required');
    }
    if (version is! int || version < 1) {
      throw const FormatException('schemaVersion must be positive');
    }
    if (roots is! List || roots.any((item) => item is! String)) {
      throw const FormatException('roots must be a list of strings');
    }
    final normalized = roots.cast<String>().map((root) => root.trim()).toList();
    if (normalized.any((root) => root.isEmpty || root.startsWith('/') || root.contains('..'))) {
      throw const FormatException('Workspace roots must be safe relative paths');
    }
    return WorkspaceManifest(
      name: name,
      schemaVersion: version,
      roots: List.unmodifiable(normalized),
    );
  }

  Map<String, Object?> toJson() => {
    'name': name,
    'schemaVersion': schemaVersion,
    'roots': roots,
  };
}
