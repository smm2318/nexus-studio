#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use serde::{Deserialize, Serialize};
use std::fs;
use std::io::Read;
use tauri::Manager;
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

#[derive(Serialize, Deserialize, Clone)]
struct InstalledExtension {
    namespace: String,
    name: String,
    version: String,
    display_name: String,
    description: String,
    activation_events: Vec<String>,
    contributed_commands: Vec<String>,
    contributed_languages: Vec<String>,
    vscode_engine: String,
}

fn valid_extension_segment(value: &str) -> bool {
    !value.is_empty()
        && value.len() <= 100
        && value.chars().all(|c| c.is_ascii_alphanumeric() || c == '.' || c == '_' || c == '-')
}

fn extension_manifest<R: Read + std::io::Seek>(
    archive: &mut zip::ZipArchive<R>,
) -> Result<serde_json::Value, String> {
    let mut file = archive
        .by_name("extension/package.json")
        .map_err(|_| "The VSIX package does not contain extension/package.json.".to_string())?;
    let mut contents = String::new();
    file.read_to_string(&mut contents)
        .map_err(|e| format!("Cannot read extension manifest: {e}"))?;
    serde_json::from_str(&contents).map_err(|e| format!("Invalid extension manifest: {e}"))
}

fn extension_from_manifest(manifest: &serde_json::Value) -> Result<InstalledExtension, String> {
    let string_field = |key: &str| manifest.get(key).and_then(|v| v.as_str()).unwrap_or("").trim().to_string();
    let namespace = string_field("publisher");
    let name = string_field("name");
    let version = string_field("version");
    if !valid_extension_segment(&namespace) || !valid_extension_segment(&name) || !valid_extension_segment(&version) {
        return Err("The VSIX manifest has an invalid publisher, name, or version.".into());
    }
    let activation_events = manifest.get("activationEvents")
        .and_then(|value| value.as_array())
        .map(|items| items.iter().filter_map(|item| item.as_str().map(str::to_string)).collect())
        .unwrap_or_default();
    let contributes = manifest.get("contributes");
    let contributed_commands = contributes
        .and_then(|value| value.get("commands"))
        .and_then(|value| value.as_array())
        .map(|items| items.iter().filter_map(|item| item.get("command").and_then(|v| v.as_str()).map(str::to_string)).collect())
        .unwrap_or_default();
    let contributed_languages = contributes
        .and_then(|value| value.get("languages"))
        .and_then(|value| value.as_array())
        .map(|items| items.iter().filter_map(|item| item.get("id").and_then(|v| v.as_str()).map(str::to_string)).collect())
        .unwrap_or_default();
    let vscode_engine = manifest.get("engines")
        .and_then(|value| value.get("vscode"))
        .and_then(|value| value.as_str())
        .unwrap_or("")
        .to_string();

    Ok(InstalledExtension {
        namespace,
        name,
        version,
        display_name: {
            let value = string_field("displayName");
            if value.is_empty() { string_field("name") } else { value }
        },
        description: string_field("description"),
        activation_events,
        contributed_commands,
        contributed_languages,
        vscode_engine,
    })
}

#[tauri::command]
async fn install_extension(
    app: tauri::AppHandle,
    namespace: String,
    name: String,
    version: String,
    download_url: String,
) -> Result<InstalledExtension, String> {
    if !valid_extension_segment(&namespace) || !valid_extension_segment(&name) || !valid_extension_segment(&version) {
        return Err("Invalid extension identifier or version.".into());
    }

    let url = reqwest::Url::parse(&download_url).map_err(|e| format!("Invalid download URL: {e}"))?;
    if url.scheme() != "https" || url.host_str() != Some("open-vsx.org") {
        return Err("For security, NEXUS only downloads VSIX packages from open-vsx.org over HTTPS.".into());
    }

    let response = reqwest::Client::builder()
        .timeout(std::time::Duration::from_secs(90))
        .build()
        .map_err(|e| format!("Cannot create download client: {e}"))?
        .get(url)
        .send()
        .await
        .map_err(|e| format!("Extension download failed: {e}"))?
        .error_for_status()
        .map_err(|e| format!("Extension download failed: {e}"))?;

    let bytes = response.bytes().await.map_err(|e| format!("Cannot read VSIX download: {e}"))?;
    if bytes.is_empty() || bytes.len() > 100 * 1024 * 1024 {
        return Err("The VSIX file is empty or exceeds the 100 MB safety limit.".into());
    }

    let mut archive = zip::ZipArchive::new(std::io::Cursor::new(bytes))
        .map_err(|e| format!("The downloaded file is not a valid VSIX archive: {e}"))?;
    let manifest = extension_manifest(&mut archive)?;
    let installed = extension_from_manifest(&manifest)?;
    if !installed.namespace.eq_ignore_ascii_case(&namespace) || !installed.name.eq_ignore_ascii_case(&name) {
        return Err("The downloaded VSIX identity does not match the selected marketplace extension.".into());
    }

    let directory = app.path().app_data_dir().map_err(|e| format!("Cannot locate NEXUS data folder: {e}"))?.join("extensions");
    fs::create_dir_all(&directory).map_err(|e| format!("Cannot create extensions folder: {e}"))?;

    let extension_root = directory.join(format!("{}.{}", installed.namespace, installed.name));
    let staging = directory.join(format!(".{}.{}.installing", installed.namespace, installed.name));
    if staging.exists() {
        fs::remove_dir_all(&staging).map_err(|e| format!("Cannot clear previous installation staging folder: {e}"))?;
    }
    fs::create_dir_all(&staging).map_err(|e| format!("Cannot prepare extension staging folder: {e}"))?;

    let mut total_uncompressed: u64 = 0;
    let entry_count = archive.len();
    if entry_count > 10_000 {
        let _ = fs::remove_dir_all(&staging);
        return Err("The VSIX archive contains too many files.".into());
    }

    for index in 0..entry_count {
        let mut entry = archive.by_index(index).map_err(|e| format!("Cannot read VSIX entry: {e}"))?;
        let relative = match entry.enclosed_name() {
            Some(path) => path.to_path_buf(),
            None => {
                let _ = fs::remove_dir_all(&staging);
                return Err("The VSIX archive contains an unsafe file path.".into());
            }
        };
        if relative.as_os_str().is_empty() {
            continue;
        }
        if entry.unix_mode().map(|mode| (mode & 0o170000) == 0o120000).unwrap_or(false) {
            let _ = fs::remove_dir_all(&staging);
            return Err("The VSIX archive contains a symbolic link, which is not allowed.".into());
        }
        total_uncompressed = total_uncompressed.saturating_add(entry.size());
        if total_uncompressed > 250 * 1024 * 1024 {
            let _ = fs::remove_dir_all(&staging);
            return Err("The extracted extension exceeds the 250 MB safety limit.".into());
        }

        let output = staging.join(&relative);
        if entry.is_dir() {
            fs::create_dir_all(&output).map_err(|e| format!("Cannot create extension folder: {e}"))?;
        } else {
            if let Some(parent) = output.parent() {
                fs::create_dir_all(parent).map_err(|e| format!("Cannot create extension folder: {e}"))?;
            }
            let mut file = fs::File::create(&output).map_err(|e| format!("Cannot create extension file: {e}"))?;
            std::io::copy(&mut entry, &mut file).map_err(|e| format!("Cannot extract extension file: {e}"))?;
        }
    }

    let extracted_manifest = staging.join("extension").join("package.json");
    if !extracted_manifest.is_file() {
        let _ = fs::remove_dir_all(&staging);
        return Err("The extracted VSIX is missing extension/package.json.".into());
    }
    if extension_root.exists() {
        fs::remove_dir_all(&extension_root).map_err(|e| format!("Cannot replace previous extension files: {e}"))?;
    }
    fs::rename(&staging, &extension_root).map_err(|e| format!("Cannot finalize extension installation: {e}"))?;

    Ok(installed)
}

#[tauri::command]
fn list_installed_extensions(app: tauri::AppHandle) -> Result<Vec<InstalledExtension>, String> {
    let directory = app.path().app_data_dir().map_err(|e| format!("Cannot locate NEXUS data folder: {e}"))?.join("extensions");
    if !directory.exists() {
        return Ok(Vec::new());
    }

    let mut installed = Vec::new();
    for entry in fs::read_dir(&directory).map_err(|e| format!("Cannot read extensions folder: {e}"))? {
        let path = entry.map_err(|e| e.to_string())?.path();
        if !path.is_dir() || path.file_name().and_then(|v| v.to_str()).map(|v| v.starts_with('.')).unwrap_or(true) {
            continue;
        }
        let manifest_path = path.join("extension").join("package.json");
        let contents = match fs::read_to_string(manifest_path) { Ok(value) => value, Err(_) => continue };
        let manifest: serde_json::Value = match serde_json::from_str(&contents) { Ok(value) => value, Err(_) => continue };
        if let Ok(extension) = extension_from_manifest(&manifest) {
            installed.push(extension);
        }
    }
    installed.sort_by(|a, b| a.display_name.to_lowercase().cmp(&b.display_name.to_lowercase()));
    Ok(installed)
}

#[tauri::command]
fn uninstall_extension(app: tauri::AppHandle, namespace: String, name: String) -> Result<(), String> {
    if !valid_extension_segment(&namespace) || !valid_extension_segment(&name) {
        return Err("Invalid extension identifier.".into());
    }
    let directory = app.path().app_data_dir().map_err(|e| format!("Cannot locate NEXUS data folder: {e}"))?.join("extensions");
    if !directory.exists() {
        return Ok(());
    }
    let extension_path = directory.join(format!("{}.{}", namespace, name));
    if extension_path.exists() {
        fs::remove_dir_all(extension_path).map_err(|e| format!("Cannot uninstall extension: {e}"))?;
    }
    Ok(())
}

#[tauri::command]
fn app_info() -> &'static str {
    "NEXUS Studio native filesystem and extension storage are online."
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
            create_project_folder,
            install_extension,
            list_installed_extensions,
            uninstall_extension
        ])
        .run(tauri::generate_context!())
        .expect("error while running NEXUS Studio");
}
