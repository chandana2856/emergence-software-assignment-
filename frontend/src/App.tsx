// frontend/src/App.tsx
import React from "react";
import Chat from "./components/Chat";

function App() {
  return (
    <div className="App" style={{ maxWidth: 600, margin: "auto", padding: 20 }}>
      <h1>My Portfolio AI Chat</h1>
      <Chat />
    </div>
  );
}

export default App;