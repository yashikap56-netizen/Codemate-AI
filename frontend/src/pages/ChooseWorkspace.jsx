import { useState } from "react";
import "./ChooseWorkspace.css";

function ChooseWorkspace({
  onEditor,
  onFeatures,
  darkMode,
  onToggleTheme,
  onLogout,
  user,
}) {
  const [showProfile, setShowProfile] = useState(false);

  return (
    <div className={`choose-page ${darkMode ? "dark" : "light"}`}>

      <header className="choose-header">
        <h2>⌘ Codemate AI</h2>

        <div className="choose-actions">

          <button onClick={() => setShowProfile(!showProfile)}>
            👤 Profile
          </button>

          <button onClick={onToggleTheme}>
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>

          <button onClick={onLogout}>
            Logout ↗
          </button>

        </div>
      </header>

      {showProfile && (
        <div className="profile-card">
          <h2>My Profile </h2>

          <p>
            <strong>Name:</strong> {user?.name || "Not available"}
          </p>

          <p>
            <strong>Email:</strong> {user?.email || "Not available"}
          </p>

          <button onClick={() => setShowProfile(false)}>
            Close
          </button>
        </div>
      )}

      <div className="choose-content">

        <h1>Welcome to Codemate AI </h1>

        <p>Where would you like to start?</p>

        <div className="workspace-options">

          <div className="workspace-option">
            <span>💻</span>
            <h2>Code Editor</h2>
            <p>
              Write, test and run your code in Monaco Editor.
            </p>
            <button onClick={onEditor}>
              Open Code Editor →
            </button>
          </div>

          <div className="workspace-option">
            <span>🤖</span>
            <h2>AI Features</h2>
            <p>
              Chat, explain, debug, fix and optimize your code.
            </p>
            <button onClick={onFeatures}>
              Explore AI Features →
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default ChooseWorkspace;