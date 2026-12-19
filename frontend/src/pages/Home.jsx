import "./Home.css";

function Home({ onLogin, onSignup }) {
  return (
    <div className="home-page">

      <nav className="home-nav">
        <h2>⌘ Codemate <span>AI.</span></h2>

        <div className="home-links">
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <button onClick={onLogin} className="login-btn">
            Login
          </button>
          <button onClick={onSignup} className="signup-btn">
            Sign Up
          </button>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <span className="hero-label">
            YOUR PERSONAL AI CODING PARTNER
          </span>

          <h1>
            Code Smarter.<br />
            <span>Learn Better.</span>
          </h1>

          <p>
            Debug your code, understand programming concepts
            and improve your coding skills with Codemate AI.
          </p>

          <button onClick={onSignup} className="get-started">
            Get Started →
          </button>
        </div>

        <div className="hero-icon">⌘</div>
      </section>

      <section className="features" id="features">
        <h2>Everything You Need to Code Better</h2>
        <p>Meet your AI-powered coding assistant.</p>

        <div className="home-grid">
          <div className="home-card">💬<h3>AI Chat</h3>
            <p>Ask coding questions and get instant answers.</p>
          </div>

          <div className="home-card">📖<h3>Code Explainer</h3>
            <p>Understand code with simple explanations.</p>
          </div>

          <div className="home-card">🐞<h3>Bug Detector</h3>
            <p>Find errors and understand what's wrong.</p>
          </div>

          <div className="home-card">🔧<h3>Code Fixer</h3>
            <p>Get corrected code with explanations.</p>
          </div>

          <div className="home-card">⚡<h3>Code Optimizer</h3>
            <p>Improve code quality and efficiency.</p>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <h2>Your Coding Journey, Made Easier </h2>
        <p>
          Codemate AI helps students learn, debug
          and become better programmers.
        </p>
        <button onClick={onSignup} className="get-started">
          Start Your Journey →
        </button>
      </section>

      <footer className="home-footer">
        Made with ❤️ for every coding student.
        <p>Codemate AI © 2026</p>
      </footer>

    </div>
  );
}

export default Home;