import { useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import "./App.css";

function App() {
  const [url, setUrl] = useState("https://google.com");

  async function greet() {
    // Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
    const result = await invoke("open_window", { url });
    console.log(result);
  }

  return (
    <main className="container">
      <h1>Window Opener Test</h1>

      <form
        className="row"
        onSubmit={(e) => {
          e.preventDefault();
          greet();
        }}
      >
        <input
          id="greet-input"
          onChange={(e) => setUrl(e.currentTarget.value)}
          placeholder="Enter a url..."
          defaultValue={url}
        />
        <button type="submit">Open</button>
      </form>
    </main>
  );
}

export default App;
