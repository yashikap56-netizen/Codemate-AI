import {useEffect, useState } from "react";
import Editor from "@monaco-editor/react";
import "./Editor.css";

function CodeEditor({ darkMode = true, onBack ,token}) {
  const [question, setQuestion] = useState("");
  const [code, setCode] = useState("// Write your code here...");
  const [language, setLanguage] = useState("javascript");
  const [programInput, setProgramInput] = useState("");
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState("");
  const [running, setRunning] = useState(false);
const [saving, setSaving] = useState(false);
const [history, setHistory] = useState([]);
const [selectedHistory, setSelectedHistory] = useState(null);

const handleSave = async () => {
  if (!question.trim()) {
    alert("Please enter your question first.");
    return;
  }

  if (!code.trim()) {
    alert("Please write some code first.");
    return;
  }

  setSaving(true);

  try {
    const res = await fetch(
      "http://localhost:5000/api/code-history/save",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          question,
          code,
          language,
        }),
      }
    );

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Failed to save code");
    }

    setHistory((prev) => [data.history, ...prev]);
    alert("Code saved successfully!");
  } catch (error) {
    alert(error.message);
  } finally {
    setSaving(false);
  }
};




  const handleRun = async () => {
    if (!code.trim()) {
      setOutput("Please write some code first.");
      return;
    }

    setRunning(true);
    setOutput("");
    setStatus("Compiling...");

    try {
      const res = await fetch("http://localhost:5000/api/run", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          code,
          language,
          input: programInput,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Execution failed");
      }

      setOutput(data.output || "No output received.");
      setStatus(data.status || "Completed");

    } catch (error) {
      setOutput("Error: " + error.message);
      setStatus("Failed");
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className={`code-editor-page ${darkMode ? "dark" : "light"}`}>

      <header className="editor-page-header">

        <button className="back-button" onClick={onBack}>
          ← Back to Workspace
        </button>

        <h2>⌘ Codemate AI</h2>

        <span>Code Workspace</span>

      </header>

      <main className="editor-container">

        <h1>Your Code Editor</h1>

        <p>Write your code and describe your problem.</p>

        <div className="question-box">

          <h3>📝 Question / Instructions</h3>

          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Paste your coding question or instructions here..."
          />

        </div>

        <div className="monaco-box">

          <div className="monaco-header">

            <h3>💻 Code Editor</h3>

            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="javascript">JavaScript</option>
              <option value="python">Python</option>
              <option value="cpp">C++</option>
              <option value="java">Java</option>
              <option value="typescript">TypeScript</option>
            </select>

          </div>

          <Editor
            height="400px"
            language={language}
            theme={darkMode ? "vs-dark" : "light"}
            value={code}
            onChange={(value) => setCode(value || "")}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              automaticLayout: true,
              wordWrap: "on",
            }}
          />

          <div className="run-section">

  <button
    onClick={handleSave}
    disabled={saving}
  >
    {saving ? "Saving..." : "💾 Save Code"}
  </button>

  <button onClick={handleRun} disabled={running}>
    {running ? "Running..." : "▶ Run"}
  </button>

</div>

        </div>
      <div className="recent-activity-section">
  <h2>🕘 Recent Activity</h2>

  {history.length === 0 ? (
    <p>No saved code yet.</p>
  ) : (
    <div className="history-layout">
      <div className="history-list">
        {history.map((item) => (
          <button
            key={item._id}
            className={`history-card ${
              selectedHistory?._id === item._id ? "active" : ""
            }`}
            onClick={() => setSelectedHistory(item)}
          >
            <span>{item.question.split("\n")[0]}</span>
            <small>
              {new Date(item.createdAt).toLocaleDateString()}
            </small>
          </button>
        ))}
      </div>

      {selectedHistory && (
        <div className="history-detail">
          <button onClick={() => setSelectedHistory(null)}>
            ✕ Close
          </button>

          <h3>Question</h3>
          <p>{selectedHistory.question}</p>

          <h3>Saved Code</h3>
          <pre>{selectedHistory.code}</pre>

          <small>Language: {selectedHistory.language}</small>
        </div>
      )}
    </div>
  )}
</div>
        {output && (
          <div className="output-box">

            <h3>Output</h3>

            <p>{status}</p>

            <pre>{output}</pre>

          </div>
        )}

      </main>

    </div>
  );
}

export default CodeEditor;