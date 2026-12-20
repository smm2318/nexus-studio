import { useMemo, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { open } from "@tauri-apps/plugin-dialog";
import Editor, { loader } from "@monaco-editor/react";
import * as monaco from "monaco-editor";
import { registerNexusLanguages } from "@smm2318/language-core/monaco";

// Bundle Monaco locally so the editor works without a CDN or network connection.
loader.config({ monaco });
registerNexusLanguages(monaco);

import {
  Activity, AppWindow, ArrowDown, ArrowLeft, ArrowRight, Bell, Braces, Bug,
  Check, ChevronDown, ChevronRight, CircleHelp, Code2, Command, Copy,
  File, FileCode2, FileJson, FilePlus2, Folder, FolderOpen, GitBranch,
  GitCommitHorizontal, GitPullRequest, Image, Info, Layers3, LayoutGrid,
  ListFilter, Maximize2, MoreHorizontal, PanelBottom, PanelLeftClose,
  Play, Plus, Search, Settings2, ShieldCheck, Sparkles, Terminal, X,
  Zap, Download, ExternalLink, PackageSearch, RefreshCw
} from "lucide-react";

type Language = string;
type ProjectFile = { name: string; language: Language; content: string; icon: "code" | "json" | "file" };
type TreeFolder = { name: string; children: (TreeFolder | ProjectFile)[] };
type NativeEntry = { name: string; relative_path: string; is_directory: boolean; extension: string | null };
type NativeTreeNode = NativeEntry & { children?: NativeTreeNode[] };
type NativeRunResult = { stdout: string; stderr: string; exit_code: number | null; duration_ms: number; timed_out: boolean; command: string };
type InstalledExtension = {
  namespace: string;
  name: string;
  version: string;
  display_name: string;
  description: string;
  activation_events: string[];
  contributed_commands: string[];
  contributed_languages: string[];
  vscode_engine: string;
};

type GalleryExtension = {
  namespace: string;
  name: string;
  version?: string;
  displayName?: string;
  description?: string;
  downloadCount?: number;
  averageRating?: number;
  files?: { icon?: string; download?: string; readme?: string };
};

const samples: Record<string, string> = {
  TypeScript: String.raw`import { createApp } from "./core/app";

const app = createApp({
  name: "NEXUS",
  version: "0.1.0",
});

app.start();`,
  Rust: String.raw`fn main() {
    println!("NEXUS Studio is ready!");
}`,
  "C#": String.raw`using System;

class Program {
    static void Main() {
        Console.WriteLine("NEXUS Studio is ready!");
    }
}`,
  Python: String.raw`def main():
    print("NEXUS Studio is ready!")

if __name__ == "__main__":
    main()`,
  "C++": String.raw`#include <iostream>

int main() {
    std::cout << "NEXUS Studio is ready!\\n";
    return 0;
}`,
  JavaScript: String.raw`function main() {
  console.log("NEXUS Studio is ready!");
}
main();`,
  Go: String.raw`package main

import "fmt"

func main() {
  fmt.Println("NEXUS Studio is ready!")
}`,
  Java: String.raw`public class Main {
  public static void main(String[] args) {
    System.out.println("NEXUS Studio is ready!");
  }
}`,
  Kotlin: String.raw`fun main() {
  println("NEXUS Studio is ready!")
}`,
  Swift: String.raw`print("NEXUS Studio is ready!")`,
  PHP: String.raw`<?php
echo "NEXUS Studio is ready!\\n";
`,
  Ruby: String.raw`puts "NEXUS Studio is ready!"`,
  Lua: String.raw`print("NEXUS Studio is ready!")`,
  Dart: String.raw`void main() {
  print("NEXUS Studio is ready!");
}`,
  Perl: String.raw`use strict;
use warnings;
print "NEXUS Studio is ready!\\n";
`,
  Groovy: String.raw`println "NEXUS Studio is ready!"`,
  "F#": String.raw`printfn "NEXUS Studio is ready!"`,
  Julia: String.raw`println("NEXUS Studio is ready!")`,
  OCaml: String.raw`print_endline "NEXUS Studio is ready!"`,
  Haskell: String.raw`main = putStrLn "NEXUS Studio is ready!"`,
  Clojure: String.raw`(println "NEXUS Studio is ready!")`,
  Erlang: String.raw`-module(main).
-export([start/0]).
start() -> io:format("NEXUS Studio is ready!~n").`,
  Elixir: String.raw`IO.puts("NEXUS Studio is ready!")`,
  R: String.raw`cat("NEXUS Studio is ready!\\n")`,
  MATLAB: String.raw`disp("NEXUS Studio is ready!")`,
  Fortran: String.raw`program main
  print *, "NEXUS Studio is ready!"
end program main`,
  Zig: String.raw`const std = @import("std");
pub fn main() void {
    std.debug.print("NEXUS Studio is ready!\\n", .{});
}`,
  Nim: String.raw`echo "NEXUS Studio is ready!"`,
  Crystal: String.raw`puts "NEXUS Studio is ready!"`,
  Solidity: String.raw`pragma solidity ^0.8.20;
contract Main {
  function message() public pure returns (string memory) {
    return "NEXUS Studio";
  }
}`,
  Verilog: String.raw`module main;
initial $display("NEXUS Studio is ready!");
endmodule`,
  VHDL: String.raw`entity main is end;
architecture demo of main is
begin
end architecture;`,
  HTML: String.raw`<!doctype html>
<html lang="en">
  <head><meta charset="utf-8"><title>NEXUS</title></head>
  <body><main><h1>NEXUS Studio</h1></main></body>
</html>`,
  CSS: String.raw`body {
  margin: 0;
  font-family: system-ui, sans-serif;
}`,
  SCSS: String.raw`$accent: #4f8cff;
.button { color: $accent; }`,
  Less: String.raw`@accent: #4f8cff;
.button { color: @accent; }`,
  JSON: String.raw`{
  "name": "nexus-project",
  "version": "1.0.0"
}`,
  "JSON with Comments": String.raw`{
  // Workspace settings
  "editor.tabSize": 2
}`,
  XML: String.raw`<?xml version="1.0"?>
<project name="nexus" />`,
  YAML: String.raw`name: nexus-project
version: 1.0.0`,
  Markdown: String.raw`# NEXUS Project

A sample Markdown document.`,
  MDX: String.raw`# NEXUS Project

This page supports **Markdown** and JSX components.`,
  Vue: String.raw`<template>
  <main><h1>NEXUS Studio</h1></main>
</template>

<script setup lang="ts">
const title = "NEXUS Studio";
</script>`,
  Svelte: String.raw`<script>
  const title = "NEXUS Studio";
</script>

<main><h1>{title}</h1></main>`,
  Dockerfile: String.raw`FROM node:22-alpine
WORKDIR /app
COPY . .
CMD ["npm", "run", "dev"]`,
  TOML: String.raw`[project]
name = "nexus-project"
version = "1.0.0"`,
  INI: String.raw`[application]
name=NEXUS Studio
mode=development`,
  GraphQL: String.raw`type Query {
  status: String!
}`,
  "Protocol Buffers": String.raw`syntax = "proto3";
message Project {
  string name = 1;
}`,
  Diff: String.raw`--- a/readme.txt
+++ b/readme.txt
@@ -1 +1 @@
-old
+new`
};

const initialFiles: ProjectFile[] = [
  { name: "main.rs", language: "Rust", content: samples.Rust, icon: "code" },
  { name: "App.tsx", language: "TypeScript", content: samples.TypeScript, icon: "code" },
  { name: "package.json", language: "TypeScript", content: '{\n  "name": "nexus-studio",\n  "private": true,\n  "version": "0.1.0",\n  "type": "module",\n  "scripts": {\n    "dev": "vite",\n    "build": "tsc && vite build",\n    "tauri": "tauri"\n  },\n  "dependencies": {\n    "lucide-react": "latest",\n    "react": "^18.3.1",\n    "react-dom": "^18.3.1"\n  }\n}', icon: "json" },
  { name: "tauri.conf.json", language: "TypeScript", content: '{\n  "productName": "NEXUS Studio",\n  "version": "0.1.0",\n  "identifier": "com.nexus.studio",\n  "build": {\n    "beforeDevCommand": "npm run dev",\n    "devUrl": "http://localhost:1420",\n    "frontendDist": "../dist"\n  }\n}', icon: "json" },
  { name: "README.md", language: "TypeScript", content: '# NEXUS Studio\n\nA native desktop development environment for building software with multiple programming languages.\n\n## Stack\n- React + TypeScript\n- Tauri 2\n- Rust', icon: "file" },
  { name: "vite.config.ts", language: "TypeScript", content: 'import { defineConfig } from "vite";\nimport react from "@vitejs/plugin-react";\n\nexport default defineConfig({\n  plugins: [react()],\n  clearScreen: false,\n  server: { strictPort: true, port: 1420 },\n});', icon: "code" }
];

const languageFiles: Record<string, string> = {
  TypeScript: "main.ts", JavaScript: "main.js", Rust: "main.rs", "C#": "Program.cs",
  Python: "main.py", "C++": "main.cpp", C: "main.c", Go: "main.go", Java: "Main.java",
  Kotlin: "Main.kt", Swift: "main.swift", PHP: "index.php", Ruby: "main.rb", Lua: "main.lua",
  Dart: "main.dart", Scala: "Main.scala", Shell: "main.sh", PowerShell: "main.ps1",
  SQL: "query.sql", "Objective-C": "main.mm", Assembly: "main.asm", "WebAssembly Text": "module.wat",
  Perl: "main.pl", Groovy: "Main.groovy", "F#": "Program.fs", Julia: "main.jl", OCaml: "main.ml",
  Haskell: "Main.hs", Clojure: "main.clj", Erlang: "main.erl", Elixir: "main.ex", R: "main.r",
  MATLAB: "main.m", Fortran: "main.f90", Zig: "main.zig", Nim: "main.nim", Crystal: "main.cr",
  Solidity: "Hello.sol", Verilog: "main.v", VHDL: "main.vhd", HTML: "index.html",
  CSS: "styles.css", SCSS: "styles.scss", Less: "styles.less", JSON: "data.json",
  "JSON with Comments": "settings.jsonc", XML: "document.xml", YAML: "config.yaml",
  Markdown: "README.md", MDX: "page.mdx", Vue: "App.vue", Svelte: "App.svelte",
  Dockerfile: "Dockerfile", TOML: "project.toml", INI: "settings.ini",
  GraphQL: "schema.graphql", "Protocol Buffers": "schema.proto", Diff: "changes.diff",
  "Plain Text": "notes.txt"
};

function fileIcon(file: ProjectFile) {
  if (file.icon === "json") return <FileJson size={14} className="tree-icon json-icon" />;
  if (file.icon === "file") return <File size={14} className="tree-icon" />;
  return <FileCode2 size={14} className="tree-icon code-icon" />;
}

export default function App() {
  const [language, setLanguage] = useState<Language>("Rust");
  const [files, setFiles] = useState<ProjectFile[]>(initialFiles);
  const [activeFile, setActiveFile] = useState("main.rs");
  const [openTabs, setOpenTabs] = useState<string[]>(["main.rs"]);
  const [expanded, setExpanded] = useState<string[]>(["nexus-studio", "src", "src-tauri"]);
  const [activeBottom, setActiveBottom] = useState("Terminal");
  const [bottomOpen, setBottomOpen] = useState(true);
  const [activeSide, setActiveSide] = useState("Explorer");
  const [projectName, setProjectName] = useState("nexus-studio");
  const [projectRoot, setProjectRoot] = useState<string | null>(null);
  const [nativeTree, setNativeTree] = useState<NativeTreeNode[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [showCommand, setShowCommand] = useState(false);
  const [notice, setNotice] = useState("Workspace loaded successfully.");
  const [problems, setProblems] = useState<string[]>([]);
  const [terminalText, setTerminalText] = useState("NEXUS Studio Terminal  •  v0.1.0\n────────────────────────────────────────\nWorkspace initialized.\nReady for your next command.");
  const [newFileName, setNewFileName] = useState("");
  const [addingFile, setAddingFile] = useState(false);
  const [projectMenu, setProjectMenu] = useState(false);
  const [extensionQuery, setExtensionQuery] = useState("");
  const [extensionResults, setExtensionResults] = useState<GalleryExtension[]>([]);
  const [extensionLoading, setExtensionLoading] = useState(false);
  const [extensionError, setExtensionError] = useState("");
  const [extensionSearched, setExtensionSearched] = useState(false);
  const [installedExtensions, setInstalledExtensions] = useState<InstalledExtension[]>([]);
  const [extensionInstalling, setExtensionInstalling] = useState("");
  const [extensionActionError, setExtensionActionError] = useState("");

  async function searchExtensions(query = extensionQuery) {
    setExtensionLoading(true);
    setExtensionError("");
    setExtensionSearched(true);
    try {
      const params = new URLSearchParams({ query: query.trim(), size: "30", sortBy: "relevance" });
      const response = await fetch("https://open-vsx.org/api/-/search?" + params.toString());
      if (!response.ok) throw new Error("Open VSX returned HTTP " + response.status);
      const data = await response.json();
      setExtensionResults(Array.isArray(data.extensions) ? data.extensions : []);
      if (!Array.isArray(data.extensions)) setExtensionError("Unexpected response from Open VSX.");
    } catch (error) {
      setExtensionError("Could not reach Open VSX. Check your internet connection and try again. " + String(error));
      setExtensionResults([]);
    } finally {
      setExtensionLoading(false);
    }
  }

  async function loadInstalledExtensions() {
    try {
      const items = await invoke<InstalledExtension[]>("list_installed_extensions");
      setInstalledExtensions(items);
      setExtensionActionError("");
    } catch (error) {
      setExtensionActionError("Could not load installed extensions: " + String(error));
    }
  }

  async function installGalleryExtension(item: GalleryExtension) {
    if (!item.files?.download) {
      setExtensionActionError("This extension does not provide a VSIX download.");
      return;
    }
    const id = item.namespace + "." + item.name;
    setExtensionInstalling(id);
    setExtensionActionError("");
    try {
      const installed = await invoke<InstalledExtension>("install_extension", {
        namespace: item.namespace,
        name: item.name,
        version: item.version || "latest",
        downloadUrl: item.files.download
      });
      await loadInstalledExtensions();
      setNotice("Stored " + installed.display_name + " in NEXUS extensions.");
    } catch (error) {
      setExtensionActionError("Installation failed: " + String(error));
    } finally {
      setExtensionInstalling("");
    }
  }

  async function removeInstalledExtension(item: InstalledExtension) {
    const id = item.namespace + "." + item.name;
    setExtensionInstalling(id);
    setExtensionActionError("");
    try {
      await invoke("uninstall_extension", { namespace: item.namespace, name: item.name });
      await loadInstalledExtensions();
      setNotice("Uninstalled " + item.display_name + ".");
    } catch (error) {
      setExtensionActionError("Uninstall failed: " + String(error));
    } finally {
      setExtensionInstalling("");
    }
  }

  const currentFile = files.find((file) => file.name === activeFile) ?? files[0];
  const lineCount = useMemo(() => (currentFile?.content ?? "").split("\n").length, [currentFile]);
  const filteredFiles = files.filter((file) => file.name.toLowerCase().includes(searchText.toLowerCase()));

  function openFile(name: string) {
    const file = files.find((item) => item.name === name);
    if (!file) return;
    setActiveFile(name);
    setLanguage(file.language);
    setOpenTabs((tabs) => tabs.includes(name) ? tabs : [...tabs, name]);
  }

  function updateCode(value: string) {
    setFiles((items) => items.map((file) => file.name === activeFile ? { ...file, content: value } : file));
    setIsDirty(true);
  }

  async function openNativeProject() {
    try {
      const selected = await open({ directory: true, multiple: false });
      if (!selected || Array.isArray(selected)) return;
      const entries = await invoke<NativeEntry[]>("list_directory", { projectRoot: selected, relativePath: "" });
      setProjectRoot(selected);
      setProjectName(selected.split(/[\\/]/).filter(Boolean).pop() || "project");
      setNativeTree(entries.map((entry) => ({ ...entry })));
      setFiles([]);
      setOpenTabs([]);
      setActiveFile("");
      setNotice("Opened project folder: " + selected);
    } catch (error) {
      setNotice("Could not open project: " + String(error));
    }
  }

  function languageFromPath(path: string): Language {
    const ext = path.split(".").pop()?.toLowerCase() ?? "";
    const byExtension: Record<string, string> = {
      ts: "TypeScript", tsx: "TypeScript", js: "JavaScript", jsx: "JavaScript", mjs: "JavaScript", cjs: "JavaScript",
      rs: "Rust", cs: "C#", py: "Python", pyw: "Python", cpp: "C++", cc: "C++", cxx: "C++", h: "C++", hpp: "C++",
      c: "C", go: "Go", java: "Java", kt: "Kotlin", kts: "Kotlin", swift: "Swift", php: "PHP", rb: "Ruby",
      lua: "Lua", dart: "Dart", scala: "Scala", sh: "Shell", bash: "Shell", zsh: "Shell", ps1: "PowerShell",
      sql: "SQL", html: "HTML", htm: "HTML", css: "CSS", scss: "SCSS", less: "Less", json: "JSON",
      jsonc: "JSON with Comments", xml: "XML", yaml: "YAML", yml: "YAML", md: "Markdown", mdx: "MDX",
      vue: "Vue", svelte: "HTML", dockerfile: "Dockerfile", toml: "TOML", ini: "INI", graphql: "GraphQL",
      gql: "GraphQL", proto: "Protocol Buffers", diff: "Diff", txt: "Plain Text", sqlx: "SQL",
      mm: "Objective-C", m: "MATLAB", asm: "Assembly", s: "Assembly", wat: "WebAssembly Text", pl: "Perl", pm: "Perl",
      groovy: "Groovy", gradle: "Groovy", fs: "F#", fsi: "F#", fsx: "F#", jl: "Julia", ml: "OCaml",
      mli: "OCaml", hs: "Haskell", lhs: "Haskell", clj: "Clojure", cljs: "Clojure", cljc: "Clojure",
      erl: "Erlang", hrl: "Erlang", ex: "Elixir", exs: "Elixir", r: "R", f: "Fortran", for: "Fortran",
      f90: "Fortran", f95: "Fortran", zig: "Zig", nim: "Nim", cr: "Crystal", sol: "Solidity",
      v: "Verilog", vh: "Verilog", vhd: "VHDL", vhdl: "VHDL", matlab: "MATLAB"
    };
    return byExtension[ext] ?? "Plain Text";
  }

  const editorLanguageId: Record<string, string> = {
    "TypeScript": "typescript", "JavaScript": "javascript", "Rust": "rust", "C#": "csharp",
    "C++": "cpp", "C": "c", "Python": "python", "Go": "go", "Java": "java", "Kotlin": "kotlin",
    "Swift": "swift", "PHP": "php", "Ruby": "ruby", "Lua": "lua", "Dart": "dart", "Scala": "scala",
    "Shell": "shell", "PowerShell": "powershell", "SQL": "sql", "HTML": "html", "CSS": "css",
    "SCSS": "scss", "Less": "less", "JSON": "json", "JSON with Comments": "json", "XML": "xml",
    "YAML": "yaml", "Markdown": "markdown", "MDX": "markdown", "Vue": "html", "Dockerfile": "dockerfile",
    "TOML": "ini", "INI": "ini", "GraphQL": "graphql", "Protocol Buffers": "protobuf", "Diff": "diff",
    "Objective-C": "objective-c", "Assembly": "assembly", "WebAssembly Text": "wasm", "Perl": "perl",
    "Groovy": "groovy", "F#": "fsharp", "Julia": "julia", "OCaml": "ocaml", "Haskell": "haskell",
    "Clojure": "clojure", "Erlang": "erlang", "Elixir": "elixir", "R": "r", "MATLAB": "matlab",
    "Fortran": "fortran", "Zig": "zig", "Nim": "nim", "Crystal": "crystal", "Solidity": "solidity",
    "Verilog": "verilog", "VHDL": "vhdl", "Plain Text": "plaintext"
  };

  const languageOptions = [
    "TypeScript", "JavaScript", "Python", "Rust", "C", "C++", "C#", "Go", "Java", "Kotlin", "Swift",
    "PHP", "Ruby", "Dart", "Lua", "Scala", "Shell", "PowerShell", "SQL", "HTML", "CSS", "SCSS", "Less",
    "JSON", "JSON with Comments", "XML", "YAML", "Markdown", "MDX", "Vue", "Svelte", "Dockerfile", "TOML", "INI",
    "GraphQL", "Protocol Buffers", "Diff", "Objective-C", "Assembly", "WebAssembly Text", "Perl", "Groovy",
    "F#", "Julia", "OCaml", "Haskell", "Clojure", "Erlang", "Elixir", "R", "MATLAB", "Fortran", "Zig",
    "Nim", "Crystal", "Solidity", "Verilog", "VHDL", "Plain Text"
  ];

  async function openNativeFile(node: NativeTreeNode) {
    if (!projectRoot) return;
    try {
      const content = await invoke<string>("read_text_file", { projectRoot, relativePath: node.relative_path });
      const nextLanguage = languageFromPath(node.relative_path);
      const file: ProjectFile = { name: node.relative_path, language: nextLanguage, content, icon: node.extension === "json" ? "json" : "code" };
      setFiles((items) => [...items.filter((item) => item.name !== node.relative_path), file]);
      setActiveFile(node.relative_path);
      setLanguage(nextLanguage);
      setOpenTabs((items) => items.includes(node.relative_path) ? items : [...items, node.relative_path]);
      setIsDirty(false);
      setNotice("Opened " + node.relative_path);
    } catch (error) {
      setNotice("Could not read file: " + String(error));
    }
  }

  async function saveNativeFile() {
    if (!projectRoot || !currentFile) {
      setNotice("Open a real project folder before saving to disk.");
      return;
    }
    setIsSaving(true);
    try {
      await invoke("write_text_file", { projectRoot, relativePath: currentFile.name, content: currentFile.content });
      setIsDirty(false);
      setNotice("Saved " + currentFile.name);
    } catch (error) {
      setNotice("Save failed: " + String(error));
    } finally {
      setIsSaving(false);
    }
  }

  async function toggleNativeFolder(node: NativeTreeNode) {
    const isOpen = expanded.includes(node.relative_path);
    setExpanded((items) => isOpen ? items.filter((item) => item !== node.relative_path) : [...items, node.relative_path]);
    if (isOpen || node.children || !projectRoot) return;
    try {
      const entries = await invoke<NativeEntry[]>("list_directory", { projectRoot, relativePath: node.relative_path });
      const children = entries.map((entry) => ({ ...entry }));
      const update = (nodes: NativeTreeNode[]): NativeTreeNode[] => nodes.map((item) =>
        item.relative_path === node.relative_path ? { ...item, children } : { ...item, children: item.children ? update(item.children) : undefined }
      );
      setNativeTree((nodes) => update(nodes));
    } catch (error) {
      setNotice("Could not read folder: " + String(error));
    }
  }

  function renderNativeNode(node: NativeTreeNode, depth = 0): React.ReactNode {
    if (node.is_directory) {
      const isOpen = expanded.includes(node.relative_path);
      return <div key={node.relative_path}>
        <button className="tree-folder" style={{ paddingLeft: 9 + depth * 14 }} onClick={() => toggleNativeFolder(node)}>
          {isOpen ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
          {isOpen ? <FolderOpen size={15} className="folder-icon" /> : <Folder size={15} className="folder-icon" />}
          <span>{node.name}</span>
        </button>
        {isOpen && node.children?.map((child) => renderNativeNode(child, depth + 1))}
      </div>;
    }
    return <button key={node.relative_path} className={"tree-file " + (activeFile === node.relative_path ? "selected" : "")} style={{ paddingLeft: 27 + depth * 14 }} onClick={() => openNativeFile(node)}>
      {node.extension === "json" ? <FileJson size={14} className="tree-icon json-icon" /> : <FileCode2 size={14} className="tree-icon code-icon" />}
      <span>{node.name}</span>{activeFile === node.relative_path && <span className="tree-active-dot" />}
    </button>;
  }

  async function createNativeFile() {
    if (!projectRoot || !newFileName.trim()) return;
    try {
      await invoke("create_project_file", { projectRoot, relativePath: newFileName.trim().replace(/\\/g, "/") });
      const path = newFileName.trim().replace(/\\/g, "/");
      const parentParts = path.split("/").slice(0, -1);
      let refreshed = await invoke<NativeEntry[]>("list_directory", { projectRoot, relativePath: "" });
      let nextTree: NativeTreeNode[] = refreshed.map((entry) => ({ ...entry }));
      let currentPath = "";
      for (const part of parentParts) {
        currentPath = currentPath ? currentPath + "/" + part : part;
        const children = await invoke<NativeEntry[]>("list_directory", { projectRoot, relativePath: currentPath });
        const childNodes = children.map((entry) => ({ ...entry }));
        const updateAtPath = (nodes: NativeTreeNode[]): NativeTreeNode[] => nodes.map((node) =>
          node.relative_path === currentPath ? { ...node, children: childNodes } : { ...node, children: node.children ? updateAtPath(node.children) : undefined }
        );
        nextTree = updateAtPath(nextTree);
      }
      setNativeTree(nextTree);
      const nextLanguage = languageFromPath(path);
      setFiles((items) => [...items, { name: path, language: nextLanguage, content: "", icon: path.endsWith(".json") ? "json" : "code" }]);
      setActiveFile(path);
      setLanguage(nextLanguage);
      setOpenTabs((items) => [...items, path]);
      setNewFileName("");
      setAddingFile(false);
      setIsDirty(false);
      setNotice("Created " + path);
    } catch (error) {
      setNotice("Could not create file: " + String(error));
    }
  }

  function toggleFolder(name: string) {
    setExpanded((items) => items.includes(name) ? items.filter((item) => item !== name) : [...items, name]);
  }

  function changeLanguage(next: Language) {
    const name = languageFiles[next];
    const existing = files.find((file) => file.name === name);
    if (existing) {
      openFile(name);
    } else {
      const created: ProjectFile = { name, language: next, content: samples[next] ?? `// Start coding in ${next}\n`, icon: "code" };
      setFiles((items) => [...items, created]);
      setOpenTabs((items) => [...items, name]);
      setActiveFile(name);
      setLanguage(next);
    }
    setNotice("Switched workspace to " + next + ".");
  }

  function addFile() {
    const name = newFileName.trim();
    if (!name) return;
    if (files.some((file) => file.name === name)) {
      setNotice("A file with that name already exists.");
      return;
    }
    const ext = name.split(".").pop()?.toLowerCase();
    const nextLanguage: Language = languageFromPath(name);
    const file: ProjectFile = { name, language: nextLanguage, content: "", icon: name.endsWith(".json") ? "json" : "code" };
    setFiles((items) => [...items, file]);
    setOpenTabs((items) => [...items, name]);
    setActiveFile(name);
    setLanguage(nextLanguage);
    setNewFileName("");
    setAddingFile(false);
    setNotice("Created " + name + ".");
  }

  function closeTab(name: string) {
    const remaining = openTabs.filter((tab) => tab !== name);
    setOpenTabs(remaining);
    if (activeFile === name && remaining.length) openFile(remaining[remaining.length - 1]);
    else if (activeFile === name) setActiveFile("");
  }

  async function runPreview() {
    setActiveBottom("Terminal");
    setBottomOpen(true);
    if (!projectRoot) {
      setTerminalText("NEXUS Studio Terminal\n────────────────────────────────────────\nOpen a real project folder before running code.\nThe preview workspace is not an executable project on disk.");
      setNotice("Open a project folder to run code.");
      return;
    }
    if (!currentFile) {
      setNotice("Select a source file before running.");
      return;
    }
    if (isRunning) return;

    setIsRunning(true);
    setTerminalText("NEXUS Studio Terminal\n────────────────────────────────────────\nPreparing " + currentFile.name + "...");
    try {
      await invoke("write_text_file", { projectRoot, relativePath: currentFile.name, content: currentFile.content });
      setIsDirty(false);
      setTerminalText("NEXUS Studio Terminal\n────────────────────────────────────────\n$ nexus run " + currentFile.name + "\n\nStarting native runtime...");
      const result = await invoke<NativeRunResult>("run_native_file", {
        projectRoot,
        relativePath: currentFile.name
      });
      const status = result.timed_out
        ? "TIME LIMIT EXCEEDED"
        : result.exit_code === 0
          ? "SUCCESS"
          : "EXIT CODE " + (result.exit_code === null ? "unknown" : result.exit_code);
      const output = [
        "NEXUS Studio Terminal",
        "────────────────────────────────────────",
        "$ nexus run " + currentFile.name,
        "Runtime: " + result.command,
        "Duration: " + result.duration_ms + " ms",
        "Status: " + status,
        "",
        "── stdout ──",
        result.stdout || "(no standard output)",
        "",
        "── stderr ──",
        result.stderr || "(no errors)",
      ].join("\n");
      setTerminalText(output);
      setNotice("Execution finished: " + status.toLowerCase() + ".");
    } catch (error) {
      const message = String(error);
      setTerminalText("NEXUS Studio Terminal\n────────────────────────────────────────\n$ nexus run " + currentFile.name + "\n\nExecution failed:\n" + message);
      setNotice("Execution failed: " + message);
    } finally {
      setIsRunning(false);
    }
  }

  function renderFile(name: string, depth = 0) {
    const file = files.find((item) => item.name === name);
    if (!file) return null;
    return <button key={name} className={"tree-file " + (activeFile === name ? "selected" : "")} style={{ paddingLeft: 12 + depth * 14 }} onClick={() => openFile(name)}>
      {fileIcon(file)}<span>{name}</span>{activeFile === name && <span className="tree-active-dot" />}
    </button>;
  }

  const folderTree: TreeFolder[] = [
    { name: "src", children: [
      { name: "components", children: [
        { name: "Button.tsx", language: "TypeScript", content: 'export function Button() {\n  return <button>Continue</button>;\n}', icon: "code" },
        { name: "Sidebar.tsx", language: "TypeScript", content: 'export function Sidebar() {\n  return <aside>Navigation</aside>;\n}', icon: "code" }
      ] },
      { name: "hooks", children: [
        { name: "useProject.ts", language: "TypeScript", content: 'export function useProject() {\n  return { name: "NEXUS" };\n}', icon: "code" }
      ] },
      { name: "utils", children: [
        { name: "format.ts", language: "TypeScript", content: 'export const formatName = (name: string) => name.trim();', icon: "code" }
      ] },
      { name: "App.tsx", language: "TypeScript", content: 'export default function App() {\n  return <main>NEXUS Studio</main>;\n}', icon: "code" },
      { name: "main.tsx", language: "TypeScript", content: 'import React from "react";\nimport ReactDOM from "react-dom/client";\nimport App from "./App";\n\nReactDOM.createRoot(document.getElementById("root")!).render(<App />);', icon: "code" },
      { name: "styles.css", language: "TypeScript", content: ':root { color-scheme: dark; }\nbody { margin: 0; }', icon: "file" }
    ] },
    { name: "src-tauri", children: [
      { name: "src", children: [
        { name: "main.rs", language: "Rust", content: 'fn main() {\n    nexus_lib::run();\n}', icon: "code" },
        { name: "lib.rs", language: "Rust", content: '#[cfg_attr(mobile, tauri::mobile_entry_point)]\npub fn run() {\n    tauri::Builder::default()\n        .run(tauri::generate_context!())\n        .expect("error while running NEXUS");\n}', icon: "code" }
      ] },
      { name: "capabilities", children: [
        { name: "default.json", language: "TypeScript", content: '{\n  "identifier": "default",\n  "windows": ["main"],\n  "permissions": ["core:default"]\n}', icon: "json" }
      ] },
      { name: "Cargo.toml", language: "Rust", content: '[package]\nname = "nexus-studio"\nversion = "0.1.0"\nedition = "2021"\n\n[dependencies]\ntauri = { version = "2", features = [] }', icon: "file" },
      { name: "tauri.conf.json", language: "TypeScript", content: '{\n  "productName": "NEXUS Studio",\n  "version": "0.1.0",\n  "identifier": "com.nexus.studio"\n}', icon: "json" }
    ] },
    { name: "assets", children: [
      { name: "icons", children: [
        { name: "icon.svg", language: "TypeScript", content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#7567e8"/></svg>', icon: "file" }
      ] },
      { name: "images", children: [
        { name: "README.md", language: "TypeScript", content: '# Images\n\nPlace project images in this folder.', icon: "file" }
      ] }
    ] }
  ];

  function renderTreeNode(node: TreeFolder | ProjectFile, depth = 0): React.ReactNode {
    if ("children" in node) {
      const isOpen = expanded.includes(node.name);
      return <div key={node.name}>
        <button className="tree-folder" style={{ paddingLeft: 9 + depth * 14 }} onClick={() => toggleFolder(node.name)}>
          {isOpen ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
          {isOpen ? <FolderOpen size={15} className="folder-icon" /> : <Folder size={15} className="folder-icon" />}
          <span>{node.name}</span>
        </button>
        {isOpen && node.children.map((child) => renderTreeNode(child, depth + 1))}
      </div>;
    }
    return <button key={node.name} className={"tree-file " + (activeFile === node.name ? "selected" : "")} style={{ paddingLeft: 27 + depth * 14 }} onClick={() => {
      const existing = files.find((file) => file.name === node.name);
      if (existing) {
        openFile(node.name);
      } else {
        setFiles((items) => [...items, node]);
        setActiveFile(node.name);
        setLanguage(node.language);
        setOpenTabs((items) => items.includes(node.name) ? items : [...items, node.name]);
      }
    }}>
      {fileIcon(node)}<span>{node.name}</span>{activeFile === node.name && <span className="tree-active-dot" />}
    </button>;
  }

  return <div className="nexus-shell">
    <header className="titlebar">
      <div className="titlebar-brand"><div className="nexus-mark"><Command size={16} /></div><div className="brand-word">NEXUS <span>STUDIO</span></div><span className="version-pill">PREVIEW</span></div>
      <div className="titlebar-center"><span className="workspace-dot" />{projectName}<ChevronDown size={13} /></div>
      <div className="titlebar-actions">
        <button className="title-action" title="Search" onClick={() => setShowSearch(!showSearch)}><Search size={15} /></button>
        <button className="title-action" title="Command palette" onClick={() => setShowCommand(!showCommand)}><Command size={15} /></button>
        <button className="title-action" title="Settings" onClick={() => setNotice("Settings panel is coming soon.")}><Settings2 size={15} /></button>
        <span className="title-separator" />
        <button className="run-button" onClick={runPreview} disabled={isRunning}><Play size={13} fill="currentColor" /> {isRunning ? "Running…" : "Run"} <span>Ctrl ↵</span></button>
      </div>
    </header>

    {showSearch && <div className="floating-search"><Search size={15} /><input autoFocus placeholder="Search files in workspace..." value={searchText} onChange={(e) => setSearchText(e.target.value)} /><button onClick={() => { setShowSearch(false); setSearchText(""); }}><X size={14} /></button><div className="search-results">{filteredFiles.map((file) => <button key={file.name} onClick={() => { openFile(file.name); setShowSearch(false); }}><FileCode2 size={14} />{file.name}</button>)}</div></div>}
    {showCommand && <div className="command-overlay"><div className="command-box"><div className="command-search"><Command size={16} /><span>Command palette</span><button onClick={() => setShowCommand(false)}><X size={15} /></button></div><button onClick={() => { setShowCommand(false); setShowSearch(true); }}> <Search size={15} /> Search files <kbd>Ctrl P</kbd></button><button onClick={() => { setShowCommand(false); runPreview(); }}><Play size={15} /> Run project <kbd>Ctrl ↵</kbd></button><button onClick={() => { setShowCommand(false); setAddingFile(true); }}><FilePlus2 size={15} /> New file <kbd>Ctrl N</kbd></button></div></div>}

    <div className="workbench">
      <nav className="activity-rail">
        <button className={activeSide === "Explorer" ? "activity-button active" : "activity-button"} title="Explorer" onClick={() => setActiveSide("Explorer")}><FilesIcon /></button>
        <button className={activeSide === "Search" ? "activity-button active" : "activity-button"} title="Search" onClick={() => { setActiveSide("Search"); setShowSearch(true); }}><Search size={19} /></button>
        <button className={activeSide === "Source Control" ? "activity-button active" : "activity-button"} title="Source control" onClick={() => setActiveSide("Source Control")}><GitBranch size={19} /></button>
        <button className={activeSide === "Run" ? "activity-button active" : "activity-button"} title="Run and debug" onClick={() => { setActiveSide("Run"); setBottomOpen(true); }}><Bug size={19} /></button>
        <button className={activeSide === "Extensions" ? "activity-button active" : "activity-button"} title="Extensions" onClick={() => { setActiveSide("Extensions"); void loadInstalledExtensions(); }}><Layers3 size={19} /></button>
        <div className="activity-spacer" />
        <button className="activity-button" title="Account"><div className="avatar">S</div></button>
        <button className="activity-button" title="Manage" onClick={() => setNotice("NEXUS settings are coming soon.")}><Settings2 size={19} /></button>
      </nav>

      <aside className="explorer-panel">
        <div className="panel-heading"><span>{activeSide === "Explorer" ? "EXPLORER" : activeSide.toUpperCase()}</span><div><button title="Open project folder" onClick={openNativeProject}><FolderOpen size={15} /></button><button title="New file" onClick={() => setAddingFile(true)}><FilePlus2 size={15} /></button><button title="More actions" onClick={() => setProjectMenu(!projectMenu)}><MoreHorizontal size={16} /></button></div></div>
        {projectMenu && <div className="project-menu"><button onClick={() => { setAddingFile(true); setProjectMenu(false); }}>Create new file</button><button onClick={() => { setExpanded(["nexus-studio", "src", "src-tauri", "components", "hooks", "utils", "assets", "icons", "images", "capabilities"]); setProjectMenu(false); }}>Expand folders</button><button onClick={() => { setExpanded(["nexus-studio"]); setProjectMenu(false); }}>Collapse folders</button></div>}
        {activeSide === "Extensions" ? <div className="extensions-view">
          <div className="extensions-search">
            <Search size={15} />
            <input value={extensionQuery} onChange={(event) => setExtensionQuery(event.target.value)} onKeyDown={(event) => event.key === "Enter" && searchExtensions()} placeholder="Search extensions in Open VSX" />
            <button title="Search extensions" onClick={() => searchExtensions()} disabled={extensionLoading}>{extensionLoading ? <RefreshCw size={14} className="spin" /> : <Search size={14} />}</button>
          </div>
          <div className="extensions-source"><span className="source-dot" /> Open VSX Registry <a href="https://open-vsx.org/" target="_blank" rel="noreferrer">Marketplace <ExternalLink size={11} /></a></div>
          {!extensionSearched && <div className="extensions-welcome"><PackageSearch size={28} /><b>Discover extensions</b><p>Search themes, language tools, formatters, debuggers and more from the Open VSX Registry.</p><div className="extension-quick-searches">{["python", "rust", "c++", "prettier", "themes"].map((term) => <button key={term} onClick={() => { setExtensionQuery(term); searchExtensions(term); }}>{term}</button>)}</div></div>}
          {extensionLoading && <div className="extensions-state"><RefreshCw size={17} className="spin" /> Searching Open VSX…</div>}
          {extensionError && <div className="extensions-error">{extensionError}</div>}
          {!extensionLoading && extensionSearched && !extensionError && extensionResults.length === 0 && <div className="extensions-state">No extensions found. Try another search.</div>}
          <div className="extension-action-error">{extensionActionError}</div>
          {installedExtensions.length > 0 && <section className="installed-extensions">
            <div className="installed-heading"><b>INSTALLED</b><span>{installedExtensions.length}</span><button title="Refresh installed extensions" onClick={() => loadInstalledExtensions()}><RefreshCw size={12} /></button></div>
            {installedExtensions.map((item) => <div className="installed-extension" key={item.namespace + "." + item.name}>
              <div className="installed-extension-info">
                <b>{item.display_name}</b>
                <small>{item.namespace} · {item.version}</small>
                <small className="installed-extension-meta">
                  {item.contributed_commands.length} commands · {item.contributed_languages.length} languages
                  {item.vscode_engine ? " · VS Code " + item.vscode_engine : ""}
                </small>
                {item.activation_events.length > 0 && <small className="installed-extension-events">Activation: {item.activation_events.slice(0, 3).join(", ")}{item.activation_events.length > 3 ? "…" : ""}</small>}
              </div>
              <button disabled={extensionInstalling === item.namespace + "." + item.name} onClick={() => removeInstalledExtension(item)}>{extensionInstalling === item.namespace + "." + item.name ? <RefreshCw size={12} className="spin" /> : "Uninstall"}</button>
            </div>)}
          </section>}
          <div className="extension-results">{extensionResults.map((item) => {
            const id = item.namespace + "." + item.name;
            const page = "https://open-vsx.org/extension/" + encodeURIComponent(item.namespace) + "/" + encodeURIComponent(item.name);
            const installed = installedExtensions.some((value) => value.namespace.toLowerCase() === item.namespace.toLowerCase() && value.name.toLowerCase() === item.name.toLowerCase());
            return <article className="extension-card" key={id}>
              <div className="extension-card-top">
                {item.files?.icon ? <img src={item.files.icon} alt="" /> : <div className="extension-placeholder"><PackageSearch size={19} /></div>}
                <div className="extension-card-title"><b>{item.displayName || item.name}</b><small>{item.namespace} · {item.version || "Latest"}</small></div>
              </div>
              <p>{item.description || "No description provided."}</p>
              <div className="extension-card-footer"><span>{typeof item.downloadCount === "number" ? item.downloadCount.toLocaleString() + " downloads" : "Open VSX"}</span><div><a href={page} target="_blank" rel="noreferrer">Details <ExternalLink size={11} /></a><button className={installed ? "extension-installed" : "extension-install"} disabled={installed || extensionInstalling === id || !item.files?.download} onClick={() => installGalleryExtension(item)}>{extensionInstalling === id ? <RefreshCw size={12} className="spin" /> : installed ? <><Check size={12} /> Installed</> : <><Download size={12} /> Install</>}</button></div></div>
            </article>;
          })}</div>
          <div className="extensions-note">VSIX files are safely extracted into your NEXUS extensions folder and their manifests are indexed. Extension code is not executed yet; the isolated extension host and compatible APIs are the next milestone.</div>
        </div> : <>
          <button className="root-folder" onClick={openNativeProject}><ChevronDown size={13} /><FolderOpen size={15} />{projectRoot ? projectName.toUpperCase() : "OPEN PROJECT FOLDER"}<MoreHorizontal size={15} className="root-more" /></button>
          <div className="tree-scroll">
            {projectRoot ? nativeTree.map((node) => renderNativeNode(node)) : expanded.includes("nexus-studio") && <>
              {folderTree.map((node) => renderTreeNode(node))}
              {files.filter((file) => !["main.rs", "App.tsx", "package.json", "tauri.conf.json", "README.md", "vite.config.ts"].includes(file.name)).map((file) => renderFile(file.name))}
              {renderFile("package.json")}
              {renderFile("vite.config.ts")}
              {renderFile("README.md")}
            </>}
          </div>
        </>}
        {addingFile && <div className="new-file-box"><input autoFocus placeholder={projectRoot ? "src/example.ts" : "example.ts"} value={newFileName} onChange={(e) => setNewFileName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (projectRoot ? createNativeFile() : addFile())} /><button onClick={projectRoot ? createNativeFile : addFile}><Check size={14} /></button><button onClick={() => setAddingFile(false)}><X size={14} /></button></div>}
        <div className="explorer-bottom">
          <div className="collapse-heading"><ChevronDown size={13} /> OUTLINE</div>
          <div className="outline-empty">Symbols will appear here</div>
          <div className="collapse-heading"><ChevronDown size={13} /> TIMELINE</div>
          <div className="outline-empty">File history</div>
        </div>
      </aside>

      <main className="main-editor">
        <div className="breadcrumbs"><span>{projectName}</span><ChevronRight size={12} /><span>src</span><ChevronRight size={12} /><b>{activeFile || "No file selected"}</b><div className="breadcrumb-actions"><button title="Split editor"><PanelLeftClose size={14} /></button><button title="More"><MoreHorizontal size={15} /></button></div></div>
        <div className="editor-tabs">
          <div className="tab-list">{openTabs.map((tab) => <button key={tab} className={activeFile === tab ? "editor-tab active" : "editor-tab"} onClick={() => openFile(tab)}><FileCode2 size={14} /><span>{tab}</span>{isDirty && activeFile === tab && <span className="tab-unsaved" />}<span className="tab-close" onClick={(e) => { e.stopPropagation(); closeTab(tab); }}><X size={12} /></span></button>)}</div>
          <div className="tab-tools"><button title="Split editor"><LayoutGrid size={14} /></button><button title="More"><MoreHorizontal size={15} /></button></div>
        </div>
        <div className="editor-toolbar"><div className="language-select"><Braces size={14} /><select value={language} onChange={(e) => changeLanguage(e.target.value as Language)}>{languageOptions.map((lang) => <option key={lang}>{lang}</option>)}</select><ChevronDown size={12} /></div><div className="editor-toolbar-right"><span><ShieldCheck size={13} /> {projectRoot ? "Local project" : "Preview workspace"}</span><button title="Save file" onClick={saveNativeFile} disabled={!projectRoot || isSaving}><Check size={14} /></button><button title="Copy code" onClick={() => setNotice("Use Ctrl+A and Ctrl+C inside the editor to copy code.")}><Copy size={14} /></button><button title="Expand editor" onClick={() => setNotice("Zen mode is coming soon.")}><Maximize2 size={14} /></button></div></div>
        <div className="code-editor">
          {currentFile ? <div className="monaco-editor-host">
            <Editor
              height="100%"
              language={editorLanguageId[currentFile.language] ?? "plaintext"}
              value={currentFile.content}
              onChange={(value) => updateCode(value ?? "")}
              theme="vs-dark"
              options={{
                automaticLayout: true,
                minimap: { enabled: false },
                fontFamily: 'Consolas, "Courier New", monospace',
                fontSize: 13,
                lineHeight: 22,
                tabSize: 4,
                insertSpaces: true,
                scrollBeyondLastLine: false,
                wordWrap: "off",
                renderLineHighlight: "all",
                bracketPairColorization: { enabled: true },
                guides: { indentation: true, bracketPairs: true },
                folding: true,
                foldingHighlight: true,
                matchBrackets: "always",
                formatOnPaste: true,
                formatOnType: true,
                quickSuggestions: true,
                suggestOnTriggerCharacters: true,
                parameterHints: { enabled: true },
                smoothScrolling: false,
                stickyScroll: { enabled: false },
                padding: { top: 12, bottom: 12 },
                scrollbar: { verticalScrollbarSize: 10, horizontalScrollbarSize: 10, alwaysConsumeMouseWheel: false },
                accessibilitySupport: "auto"
              }}
            />
          </div> : <div className="empty-editor"><Code2 size={34} /><h2>Welcome to NEXUS</h2><p>Choose a file from Explorer to start editing.</p><button onClick={() => setAddingFile(true)}><Plus size={14} /> Create a file</button></div>}
        </div>
        <div className="bottom-panel" style={{ height: bottomOpen ? 220 : 36 }}>
          <div className="bottom-tabs">
            {["Problems", "Output", "Debug Console", "Terminal"].map((item) => <button key={item} className={activeBottom === item ? "bottom-tab active" : "bottom-tab"} onClick={() => { setActiveBottom(item); setBottomOpen(true); }}>{item}{item === "Problems" && <span className="count-pill">{problems.length}</span>}</button>)}
            <div className="bottom-tools"><button title="New terminal" onClick={() => setTerminalText((text) => text + "\n\nNew terminal session started.")}><Plus size={14} /></button><button title="Maximize panel" onClick={() => setBottomOpen(!bottomOpen)}>{bottomOpen ? <ArrowDown size={14} /> : <ArrowLeft size={14} />}</button><button title="Close panel" onClick={() => setBottomOpen(false)}><X size={14} /></button></div>
          </div>
          {bottomOpen && <div className="bottom-content">
            {activeBottom === "Problems" ? <div className="empty-state"><Check size={18} /><span>No problems detected in the preview workspace.</span></div>
              : activeBottom === "Terminal" || activeBottom === "Output" ? <><pre className="terminal-output">{activeBottom === "Terminal" ? terminalText : notice}</pre><div className="terminal-input"><span>●</span><input readOnly placeholder="Run a source file to see its output here…" /></div></>
              : <div className="empty-state"><Bug size={18} /><span>Debug adapter is not configured yet.</span></div>}
          </div>}
        </div>
        <footer className="statusbar"><div><span className="status-branch"><GitBranch size={12} /> main</span><span><GitCommitHorizontal size={12} /> 0 changes</span><span><Check size={12} /> Ready</span></div><div><span>{isDirty ? "● Unsaved" : "Saved"}</span><span>Ln {lineCount}, Col 1</span><span>Spaces: 4</span><span>UTF-8</span><span>{language}</span><span><Bell size={13} /></span></div></footer>
      </main>

      <aside className="inspector-panel">
        <div className="inspector-header"><span>INSPECTOR</span><button onClick={() => setNotice("Inspector options are coming soon.")}><MoreHorizontal size={16} /></button></div>
        <div className="project-hero"><div className="hero-icon"><Zap size={19} /></div><div><h2>NEXUS Studio</h2><p>Desktop development workspace</p></div><span className="hero-version">0.1</span></div>
        <div className="inspector-section"><div className="inspector-section-title">PROJECT OVERVIEW</div><div className="metric-grid"><div className="metric"><span>FILES</span><b>{files.length + 12}</b></div><div className="metric"><span>LANGUAGES</span><b>05</b></div><div className="metric"><span>STATUS</span><b className="metric-ready">Ready</b></div></div></div>
        <div className="inspector-section"><div className="inspector-section-title">CURRENT FILE</div><div className="property-row"><span>Name</span><b>{currentFile?.name ?? "—"}</b></div><div className="property-row"><span>Language</span><b>{language}</b></div><div className="property-row"><span>Lines</span><b>{lineCount}</b></div><div className="property-row"><span>Encoding</span><b>UTF-8</b></div></div>
        <div className="inspector-section"><div className="inspector-section-title">TOOLCHAIN</div><div className="toolchain-row"><span className="toolchain-icon rust">Rs</span><div><b>Rust</b><small>Native core</small></div><span className="tool-status">Pending</span></div><div className="toolchain-row"><span className="toolchain-icon ts">TS</span><div><b>TypeScript</b><small>Frontend layer</small></div><span className="tool-status connected">Ready</span></div><div className="toolchain-row"><span className="toolchain-icon cpp">C+</span><div><b>C / C++</b><small>Compiler integration</small></div><span className="tool-status">Pending</span></div></div>
        <div className="inspector-section"><div className="inspector-section-title">QUICK ACTIONS</div><button className="quick-action" onClick={() => setAddingFile(true)}><FilePlus2 size={14} /> New file <span>Ctrl N</span></button><button className="quick-action" onClick={() => { setShowSearch(true); }}><Search size={14} /> Find in files <span>Ctrl P</span></button><button className="quick-action" onClick={runPreview} disabled={isRunning}><Play size={14} /> Run current file <span>Ctrl ↵</span></button></div>
        <div className="inspector-tip"><Sparkles size={15} /><div><b>Build something great.</b><p>Your workspace is ready. Native compiler integration is planned for a later milestone.</p></div></div>
      </aside>
    </div>
    <div className="notification"><span className="notification-dot" />{notice}</div>
  </div>;
}

function FilesIcon() {
  return <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7.5A1.5 1.5 0 0 1 4.5 6H10l2 2h7.5A1.5 1.5 0 0 1 21 9.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/><path d="M3 10h18"/></svg>;
}
