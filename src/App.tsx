import React from "react";
import FileExplorer from "./components/FileExplorer/FileExplorer";
import "./App.scss";

export default function App() {
  return (
    <div className="App">
      <h1>Explorador de Arquivos</h1>
      <div className="file-explorer-container">
        <FileExplorer />
      </div>
    </div>
  );
}