# Workspace Guide

## Opening a project

Use the project/workspace controls to open a folder. NEXUS Studio reads the workspace through its native Tauri backend.

## Files and folders

The native backend currently provides commands for:

- Listing a directory.
- Reading a text file.
- Writing a text file.
- Creating a project file.
- Creating a project folder.

Path traversal protection is applied to filesystem operations. Keep project files inside the selected workspace unless a feature explicitly supports another location.

## Editing

The editor is powered by Monaco Editor and supports common editor workflows such as syntax-aware coloring and language mode selection.

## Saving

Use the editor's save workflow to write changes to the workspace. If a file is externally changed, reopen or refresh it before assuming the editor contains the latest disk contents.

## Current limitations

A visible Run control or language entry should not be interpreted as proof that a compiler or runtime is installed. Integrated execution, debugging, and process supervision are separate roadmap items until documented as implemented.
