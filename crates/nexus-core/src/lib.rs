use std::path::{Component, Path};

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum WorkspacePathError { Absolute, ParentTraversal, Empty }

pub fn validate_relative_path(input: &str) -> Result<(), WorkspacePathError> {
    let path = Path::new(input);
    if path.as_os_str().is_empty() { return Err(WorkspacePathError::Empty); }
    if path.is_absolute() { return Err(WorkspacePathError::Absolute); }
    if path.components().any(|part| matches!(part, Component::ParentDir | Component::RootDir | Component::Prefix(_))) {
        return Err(WorkspacePathError::ParentTraversal);
    }
    Ok(())
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Capability { WorkspaceRead, WorkspaceWrite, Terminal, Network }
