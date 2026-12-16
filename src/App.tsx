import { useMemo, useState } from "react";
import { Activity, AppWindow, Braces, ChevronDown, CircleHelp, Code2, Command, FileCode2, Folder, GitBranch, Layers3, Play, Plus, Search, Settings2, Sparkles, Terminal, X } from "lucide-react";

type Language = "TypeScript" | "Rust" | "C#" | "Python" | "C++";
const samples: Record<Language, string> = {
  TypeScript: `const app = { name: "NEXUS", version: "0.1.0" };\nfunction start() { console.log("Welcome to " + app.name + "!"); }\nstart();`,
  Rust: `fn main() {
    let app = "NEXUS";
    println!("Welcome to {}!", app);
}`,
  "C#": `using System;
class Program {
    static void Main() {
        Console.WriteLine("Welcome to NEXUS!");
    }
}`,
  Python: `app = "NEXUS"
def start():
    print(f"Welcome to {app}!")
start()`,
  "C++": `#include <iostream>
int main() {
    std::cout << "Welcome to NEXUS!\\n";
    return 0;
}`
};
const languages: Language[] = ["TypeScript", "Rust", "C#", "Python", "C++"];

export default function App() {
  const [language, setLanguage] = useState<Language>("Rust");
  const [code, setCode] = useState(samples.Rust);
  const [activeTab, setActiveTab] = useState("main.rs");
  const [showLanguages, setShowLanguages] = useState(false);
  const [output, setOutput] = useState("NEXUS terminal ready. Choose a language and start building.");
  const [activeView, setActiveView] = useState("Editor");
  const [projectName, setProjectName] = useState("untitled-project");
  const lineCount = useMemo(() => code.split("\n").length, [code]);

  function changeLanguage(next: Language) {
    setLanguage(next); setCode(samples[next]);
    setActiveTab(next === "Rust" ? "main.rs" : next === "C#" ? "Program.cs" : next === "Python" ? "main.py" : next === "C++" ? "main.cpp" : "main.ts");
    setShowLanguages(false); setOutput(`Language switched to ${next}. Starter code loaded.`);
  }
  function runPreview() {
    setOutput(language === "TypeScript"
      ? "Preview runner: TypeScript execution is not connected yet. Runtime integration is planned for a later milestone."
      : `NEXUS: ${language} source is ready. A native compiler/runtime has not been connected yet.`);
  }

  return <div className="shell">
    <header className="topbar">
      <div className="brand"><div className="brandIcon"><Command size={17}/></div><span>NEXUS</span><small>STUDIO</small></div>
      <div className="project"><span className="greenDot"/><input aria-label="Project name" value={projectName} onChange={e=>setProjectName(e.target.value)}/><span className="saved">Local workspace</span></div>
      <div className="topActions"><button className="iconButton" title="Search"><Search size={16}/></button><button className="iconButton" title="Settings"><Settings2 size={16}/></button><button className="buildButton" onClick={runPreview}><Play size={14} fill="currentColor"/> Run</button></div>
    </header>
    <div className="layout">
      <aside className="leftbar">
        <button className={activeView==="Editor"?"rail active":"rail"} onClick={()=>setActiveView("Editor")} title="Editor"><Code2/></button>
        <button className={activeView==="Projects"?"rail active":"rail"} onClick={()=>setActiveView("Projects")} title="Projects"><Folder/></button>
        <button className={activeView==="Components"?"rail active":"rail"} onClick={()=>setActiveView("Components")} title="Components"><Layers3/></button>
        <button className={activeView==="Activity"?"rail active":"rail"} onClick={()=>setActiveView("Activity")} title="Activity"><Activity/></button>
        <div className="railBottom"><button className="rail" title="Help"><CircleHelp/></button></div>
      </aside>
      <aside className="explorer">
        <div className="paneTitle">EXPLORER <Plus size={14}/></div>
        <div className="workspaceLabel"><ChevronDown size={13}/>{projectName.toUpperCase()}</div>
        <div className="file selected"><FileCode2 size={14}/>{activeTab}</div>
        <div className="file muted"><Folder size={14}/>src-tauri</div>
        <div className="file muted"><FileCode2 size={14}/>Cargo.toml</div>
        <div className="file muted"><FileCode2 size={14}/>package.json</div>
        <div className="explorerFoot"><div className="profile">S</div><div><b>Developer</b><small>NEXUS workspace</small></div></div>
      </aside>
      <main className="editorArea">
        <div className="tabs"><div className="tab active"><FileCode2 size={14}/>{activeTab}<X size={12}/></div><div className="editorActions"><span>UTF-8</span><span>{language}</span></div></div>
        <div className="languageBar"><div className="languagePickerWrap"><button className="languagePicker" onClick={()=>setShowLanguages(!showLanguages)}><Braces size={15}/>{language}<ChevronDown size={13}/></button>
          {showLanguages && <div className="languageMenu">{languages.map(lang=><button key={lang} onClick={()=>changeLanguage(lang)}>{lang}<span>{lang===language?"Selected":""}</span></button>)}</div>}
        </div><span className="hint">NEXUS MULTI-LANGUAGE WORKSPACE</span></div>
        <div className="codeArea"><div className="lineNumbers">{Array.from({length:Math.max(lineCount,1)},(_,i)=><span key={i}>{i+1}</span>)}</div><textarea spellCheck={false} aria-label="Code editor" value={code} onChange={e=>setCode(e.target.value)}/></div>
        <section className="terminal"><div className="terminalHead"><div><Terminal size={14}/> TERMINAL <span className="terminalActive">OUTPUT</span></div><button onClick={()=>setOutput("Terminal cleared.")}>Clear</button></div><pre>{output}</pre></section>
        <footer className="status"><span><span className="greenDot"/> Ready</span><span>{language}</span><span>Ln {lineCount}, Col 1</span><span>Spaces: 4</span><span>UTF-8</span><span><GitBranch size={12}/> main</span></footer>
      </main>
      <aside className="rightbar">
        <div className="rightTitle">INSPECTOR</div>
        <div className="welcomeCard"><div className="spark"><Sparkles size={17}/></div><h3>Build without limits.</h3><p>NEXUS brings powerful languages and visual tools into one native workspace.</p></div>
        <div className="sectionTitle">PROJECT</div>
        <div className="infoRow"><span>Name</span><b>{projectName}</b></div><div className="infoRow"><span>Target</span><b>Desktop app</b></div><div className="infoRow"><span>Engine</span><b>Tauri + Rust</b></div>
        <div className="sectionTitle">LANGUAGES</div>
        {languages.map(lang=><button className="languageRow" key={lang} onClick={()=>changeLanguage(lang)}><span className="langMark">{lang==="C#"?"C#":lang==="C++"?"C+":lang==="Python"?"Py":lang==="Rust"?"Rs":"TS"}</span>{lang}<span>{lang===language?"●":""}</span></button>)}
        <div className="coming"><AppWindow size={15}/><span>Native build tools<br/><small>Coming in the next milestone</small></span></div>
      </aside>
    </div>
  </div>;
}