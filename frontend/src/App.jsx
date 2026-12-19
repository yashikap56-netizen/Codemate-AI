import { useState } from "react";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup.jsx";
import ChooseWorkspace from "./pages/ChooseWorkspace";
import Dashboard from "./Dashboard";
import Editor from "./pages/Editor";

function App() {
  const [page, setPage] = useState("home");
  const [darkMode, setDarkMode] = useState(true);
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  if (page === "home")
    return (
      <Home
        onLogin={() => setPage("login")}
        onSignup={() => setPage("signup")}
      />
    );

  if (page === "login")
    return (
      <Login
        onLogin={(userData, authToken) => {
          setUser(userData);
          setToken(authToken);
          setPage("choose");
        }}
        onSignup={() => setPage("signup")}
      />
    );

  if (page === "signup")
    return (
      <Signup
        onSignup={(userData, authToken) => {
          setUser(userData);
          setToken(authToken);
          setPage("choose");
        }}
        onLogin={() => setPage("login")}
      />
    );

  if (page === "choose")
    return (
      <ChooseWorkspace
        user={user}
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode(!darkMode)}
        onEditor={() => setPage("editor")}
        onFeatures={() => setPage("dashboard")}
        onLogout={() => {
          setUser(null);
          setToken(null);
          setPage("home");
        }}
      />
    );

  if (page === "editor")
    return (
      <Editor
        darkMode={darkMode}
        token={token}
        onBack={() => setPage("choose")}
      />
    );

  if (page === "dashboard")
    return (
      <Dashboard
        user={user}
        darkMode={darkMode}
        onBack={() => setPage("choose")}
      />
    );

  return (
    <Home
      onLogin={() => setPage("login")}
      onSignup={() => setPage("signup")}
    />
  );
}

export default App;
