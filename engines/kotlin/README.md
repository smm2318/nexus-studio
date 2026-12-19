# Kotlin workspace policy

A small policy layer for workspace-relative paths. It rejects absolute paths
and traversal segments before a path reaches the native filesystem boundary.
Rust filesystem commands remain the authoritative security boundary.
