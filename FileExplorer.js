import React, { useState } from "react";

function FileExplorer({ files, currentFile, setCurrentFile, setFiles }) {
  const [newFile, setNewFile] = useState("");

  const addFile = () => {
    if (!newFile) return;
    if (files[newFile]) {
      alert("File already exists!");
      return;
    }
    setFiles({ ...files, [newFile]: "// New file" });
    setNewFile("");
  };

  const deleteFile = (fileName) => {
    const updated = { ...files };
    delete updated[fileName];
    setFiles(updated);
  };

  return (
    <div className="sidebar">
      <h3>📂 Files</h3>

      {Object.keys(files).map((file) => (
        <div
          key={file}
          style={{
            padding: "6px",
            background: currentFile === file ? "#3b82f6" : "transparent",
            borderRadius: "5px",
            cursor: "pointer",
          }}
          onClick={() => setCurrentFile(file)}
        >
          {file}{" "}
          <button
            style={{
              background: "red",
              marginLeft: "10px",
              padding: "2px 5px",
            }}
            onClick={(e) => {
              e.stopPropagation();
              deleteFile(file);
            }}
          >
            x
          </button>
        </div>
      ))}

      <input
        type="text"
        value={newFile}
        onChange={(e) => setNewFile(e.target.value)}
        placeholder="New file name"
        style={{ marginTop: "10px" }}
      />
      <button onClick={addFile}>Add File</button>
    </div>
  );
}

export default FileExplorer;
