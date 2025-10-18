import React from "react";
import { SandpackProvider, SandpackCodeEditor, SandpackPreview } from "@codesandbox/sandpack-react";

function Editor({ files }) {
  return (
    <SandpackProvider
      template="react"
      files={files}
      customSetup={{
        dependencies: { react: "latest", "react-dom": "latest" },
      }}
    >
      <div style={{ display: "flex", height: "100%" }}>
        <div style={{ flex: 1 }}>
          <SandpackCodeEditor
            showLineNumbers
            style={{ height: "100%", background: "#1e1e1e" }}
          />
        </div>
        <div style={{ flex: 1, borderLeft: "1px solid #333" }}>
          <SandpackPreview style={{ height: "100%" }} />
        </div>
      </div>
    </SandpackProvider>
  );
}

export default Editor;
