import { useState } from "react";
import "./App.css";

function Dashboard({user, darkMode = true, onBack }) {
  const [activeTab, setActiveTab] = useState("AI Chat");
  const [language, setLanguage] = useState("JavaScript");
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  const features = [
    { name: "AI Chat", icon: "💬" },
    { name: "Code Explainer", icon: "📖" },
    { name: "Bug Detector", icon: "🐞" },
    { name: "Code Fixer", icon: "🔧" },
    { name: "Code Optimizer", icon: "⚡" },
  ];

  const endpointMap = {
    "AI Chat": "/api/chat",
    "Code Explainer": "/api/explain",
    "Bug Detector": "/api/debug",
    "Code Fixer": "/api/fix",
    "Code Optimizer": "/api/optimize",
  };

  const handleSubmit = async () => {
    if (!input.trim()) {
      setResponse("Please enter a question or code first.");
      return;
    }

    setLoading(true);
    setResponse("");

    try {
      const res = await fetch(
        `http://localhost:5000${endpointMap[activeTab]}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: input,
            code: input,
            language,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      const result =
        data.reply ||
        data.explanation ||
        data.bugs ||
        data.fixedCode ||
        data.optimizedCode ||
        "No response received.";

      const finalResult =
        typeof result === "string"
          ? result
          : JSON.stringify(result, null, 2);

      setResponse(finalResult);

      setHistory((previous) => [
        {
          question: input,
          answer: finalResult,
          feature: activeTab,
        },
        ...previous,
      ]);

    } catch (error) {
      setResponse("Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const copyResponse = async () => {
    try {
      await navigator.clipboard.writeText(response);
      alert("Copied successfully!");
    } catch {
      alert("Unable to copy.");
    }
  };

  const isChat = activeTab === "AI Chat";

  return (
    <div className={darkMode ? "app dark" : "app light"}>

      <aside className="sidebar">

        <div className="brand">
          <span className="brand-icon">⌘</span>
          <h2>Codemate AI</h2>
        </div>

        <p className="menu-heading">WORKSPACE</p>

        <nav>
          {features.map((feature) => (
            <button
              key={feature.name}
              className={
                activeTab === feature.name
                  ? "nav-item active"
                  : "nav-item"
              }
              onClick={() => {
                setActiveTab(feature.name);
                setInput("");
                setResponse("");
              }}
            >
              <span>{feature.icon}</span>
              {feature.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">

          <div className="profile">
           <div className="avatar">
  {user?.name?.trim()?.charAt(0).toUpperCase() || "C"}
</div>

            <div>
              <strong>{user?.name || "Codemate User"}</strong>
              <small> Developer</small>
            </div>
          </div>

        </div>

      </aside>

      <main className="main-content">

        <header className="topbar">

          <button
            className="back-button"
            onClick={onBack}
          >
            ← Back to Choose Workspace
          </button>

          <div>
            <span className="status-dot"></span>
            <span>AI Assistant Online</span>
          </div>

          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option>JavaScript</option>
            <option>Python</option>
            <option>C++</option>
            <option>Java</option>
            <option>TypeScript</option>
          </select>

        </header>

        <section className="workspace">

          <div className="welcome">

            <span className="eyebrow">
              YOUR AI CODING PARTNER
            </span>

            <h1>{activeTab}</h1>

            <p>
              {isChat
                ? "Ask questions, explore ideas and learn programming."
                : `Use AI to ${activeTab.toLowerCase()} in ${language}.`}
            </p>

          </div>

          <div className="editor-card">

            <div className="editor-header">

              <div>
                <span className="editor-dot red"></span>
                <span className="editor-dot yellow"></span>
                <span className="editor-dot green"></span>

                <strong>
                  {isChat ? "Ask a Question" : "Code / Question Input"}
                </strong>
              </div>

              <span className="editor-label">
                CODEMATE AI
              </span>

            </div>

            <textarea
              className="question-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                isChat
                  ? "Ask Codemate anything about programming..."
                  : "Paste your code or enter your question here..."
              }
            />

            <div className="editor-footer">

              <span>{language} • AI Powered</span>

              <button
                className="primary-button"
                onClick={handleSubmit}
                disabled={loading}
              >
                {loading ? "Thinking..." : "▶ Run"}
              </button>

            </div>

          </div>

          {response && (
            <div className="response-card">

              <div className="response-header">

                <h3>✦ AI Response</h3>

                <button
                  className="copy-button"
                  onClick={copyResponse}
                >
                  📋 Copy
                </button>

              </div>

              <pre>{response}</pre>

            </div>
          )}

          {!response && !loading && (
            <div className="tip-card">

              <span>💡</span>

              <div>
                <strong>Pro Tip</strong>

                <p>
                  Be specific in your questions to get more helpful AI responses.
                </p>
              </div>

            </div>
          )}

          {history.length > 0 && (
            <div className="history-section">

              <h3>Recent Activity</h3>

              {history.slice(0, 3).map((item, index) => (
                <div className="history-item" key={index}>

                  <span>🕘</span>

                  <div>
                    <strong>{item.feature}</strong>
                    <p>{item.question.slice(0, 70)}</p>
                  </div>

                </div>
              ))}

            </div>
          )}

          <footer>
            <p>A little help for every coding challenge.</p>
            
          </footer>

        </section>

      </main>

    </div>
  );
}

export default Dashboard;