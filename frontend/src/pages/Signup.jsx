import { useState } from "react";
import "./Signup.css";

function Signup({ onSignup, onLogin }) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const password = e.target.password.value;
    const confirmPassword = e.target.confirmPassword.value;

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const newUser = {
      name: e.target.fullName.value.trim(),
      email: e.target.email.value.trim(),
      password: password,
    };

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/auth/signup",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(newUser),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Signup failed!");
        return;
      }

      alert("Account created successfully! ");

      // Send user details and JWT token to App.jsx
      onSignup(data.user, data.token);

      e.target.reset();

    } catch (error) {
      console.error("Signup Error:", error);
      alert("Backend connection failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-card">
        <h1>Join Codemate AI </h1>
        <p>Create your account and start coding smarter.</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Create Password"
            minLength="6"
            required
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            minLength="6"
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Creating Account..." : "Create Account →"}
          </button>
        </form>

        <p className="login-link">
          Already have an account?{" "}
          <span onClick={onLogin}>Login</span>
        </p>
      </div>
    </div>
  );
}

export default Signup;