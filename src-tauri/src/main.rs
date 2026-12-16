#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use serde::Serialize;
use std::fs;
use std::path::{Component, Path, PathBuf};

#[derive(Serialize)]
struct FileEntry {
    name: String,
    relative_path: String,
    is_directory: bool,
    extension: Option<String>,
}

fn clean_relative_path(input: &str) -> Result<PathBuf, String> {
    let path = Path::new(input);
    if path.is_absolute() || path.components().any(|part| {
        matches!(part, Component::ParentDir | Component::RootDir | Component::Prefix(_))
    }) {
        return Err("Only paths inside the opened project are allowed.".into());
    }
    Ok(path.to_path_buf())
}

fn checked_project_path(root: &str, relative: &str, allow_missing: bool) -> Result<(PathBuf, PathBuf), String> {
    let root_path = fs::canonicalize(root).map_err(|e| format!("Cannot open project folder: {e}"))?;
    if !root_path.is_dir() {
        return Err("The selected project path is not a folder.".into());
    }

    let clean = clean_relative_path(relative)?;
    let target = root_path.join(clean);

    let checked = if allow_missing && !target.exists() {
        let parent = target.parent().ok_or("Invalid target path.")?;
        let canonical_parent = fs::canonicalize(parent).map_err(|e| format!("Parent folder does not exist: {e}"))?;
        if !canonical_parent.starts_with(&root_path) {
            return Err("Path is outside the project folder.".into());
        }
        canonical_parent.join(target.file_name().ok_or("Invalid file name.")?)
    } else {
        let canonical = fs::canonicalize(&target).map_err(|e| format!("Cannot access path: {e}"))?;
        if !canonical.starts_with(&root_path) {
            return Err("Path is outside the project folder.".into());
        }
        canonical
    };

    Ok((root_path, checked))
}

#[tauri::command]
fn list_directory(project_root: String, relative_path: String) -> Result<Vec<FileEntry>, String> {
    let (root, directory) = checked_project_path(&project_root, &relative_path, false)?;
    if !directory.is_dir() {
        return Err("Selected path is not a folder.".into());
    }

    let mut entries = Vec::new();
    for item in fs::read_dir(&directory).map_err(|e| format!("Cannot list folder: {e}"))? {
        let item = item.map_err(|e| e.to_string())?;
        let path = item.path();
        let canonical = match fs::canonicalize(&path) {
            Ok(value) if value.starts_with(&root) => value,
            _ => continue,
        };
        let metadata = fs::metadata(&canonical).map_err(|e| e.to_string())?;
        let name = item.file_name().to_string_lossy().to_string();
        let relative = canonical.strip_prefix(&root).map_err(|e| e.to_string())?;
        entries.push(FileEntry {
            name,
            relative_path: relative.to_string_lossy().replace('\\', "/"),
            is_directory: metadata.is_dir(),
            extension: canonical.extension().map(|value| value.to_string_lossy().to_string()),
        });
    }

    entries.sort_by(|a, b| {
        b.is_directory.cmp(&a.is_directory).then_with(|| a.name.to_lowercase().cmp(&b.name.to_lowercase()))
    });
    Ok(entries)
}

#[tauri::command]
fn read_text_file(project_root: String, relative_path: String) -> Result<String, String> {
    let (_, path) = checked_project_path(&project_root, &relative_path, false)?;
    if !path.is_file() {
        return Err("Selected path is not a file.".into());
    }
    fs::read_to_string(path).map_err(|e| format!("Cannot read file as UTF-8 text: {e}"))
}

#[tauri::command]
fn write_text_file(project_root: String, relative_path: String, content: String) -> Result<(), String> {
    let (_, path) = checked_project_path(&project_root, &relative_path, false)?;
    if !path.is_file() {
        return Err("The file does not exist.".into());
    }
    fs::write(path, content).map_err(|e| format!("Cannot save file: {e}"))
}

#[tauri::command]
fn create_project_file(project_root: String, relative_path: String) -> Result<(), String> {
    let (_, path) = checked_project_path(&project_root, &relative_path, true)?;
    fs::OpenOptions::new().write(true).create_new(true).open(path)
        .map(|_| ()).map_err(|e| format!("Cannot create file: {e}"))
}

#[tauri::command]
fn create_project_folder(project_root: String, relative_path: String) -> Result<(), String> {
    let (_, path) = checked_project_path(&project_root, &relative_path, true)?;
    fs::create_dir_all(path).map_err(|e| format!("Cannot create folder: {e}"))
}

#[tauri::command]
fn app_info() -> &'static str {
    "NEXUS Studio native filesystem core is online."
}

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .invoke_handler(tauri::generate_handler![
            app_info,
            list_directory,
            read_text_file,
            write_text_file,
            create_project_file,
            create_project_folder
        ])
        .run(tauri::generate_context!())
        .expect("error while running NEXUS Studio");
}
