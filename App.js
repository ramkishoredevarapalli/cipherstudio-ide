 import React, { useState } from "react";
import FileExplorer from "./FileExplorer";
import Editor from "./Editor";

function App() {
  // Initial project files
  const [files, setFiles] = useState({
    "/App.js": `export default function App() {
  return <h1>Hello from CipherStudio!</h1>;
}`,
    "/index.js": `import ReactDOM from "react-dom/client";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);`,
  });

  // Current file selected in the explorer
  const [currentFile, setCurrentFile] = useState("/App.js");

  // Save project to localStorage
  const saveProject = () => {
    localStorage.setItem("cipherstudio-project", JSON.stringify(files));
    alert("Project saved successfully!");
  };

  // Load project from localStorage
  const loadProject = () => {
    const saved = localStorage.getItem("cipherstudio-project");
    if (saved) {
      setFiles(JSON.parse(saved));
      alert("Project loaded successfully!");
    } else {
      alert("No saved project found.");
    }
  };

  // Reset project to initial state
  const resetProject = () => {
    localStorage.removeItem("cipherstudio-project");
    window.location.reload();
  };

  return (
    <div className="app-container">
      {/* File explorer sidebar */}
      <FileExplorer
        files={files}
        currentFile={currentFile}
        setCurrentFile={setCurrentFile}
        setFiles={setFiles}
      />

      {/* Main editor and preview area */}
      <div className="main-area">
        <div className="topbar">
          <h3>⚡ CipherStudio</h3>
          <div>
            <button onClick={saveProject}>Save</button>
            <button onClick={loadProject}>Load</button>
            <button onClick={resetProject}>Reset</button>
          </div>
        </div>

        {/* Editor with live preview */}
        <Editor files={files} />
      </div>
    </div>
  );
}

export default App;
