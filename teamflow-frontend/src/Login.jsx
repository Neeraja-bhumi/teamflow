
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "./api";
import "./Auth.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event) => {
    event.preventDefault();

    setMessage("");
    setError("");

    try {
      setLoading(true);

      const response = await API.post("/login", {
        email,
        password,
      });

      localStorage.setItem("token", response.data.token);
      setMessage(response.data.message || "Login successful!");

      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Login failed. Please check your email and password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <section className="auth-visual">
        <div className="auth-decoration auth-circle-one"></div>
        <div className="auth-decoration auth-circle-two"></div>
        <div className="auth-decoration auth-circle-three"></div>

        <Link to="/" className="auth-brand">
          <span className="auth-brand-mark">T</span>
          <span>TeamFlow</span>
        </Link>

        <div className="auth-visual-content">
          <h1>
            Collaborate effortlessly
            <br />
            with your team and
            <br />
            partners.
          </h1>

          <p>
            Bring your projects, tasks, and people together
            in one simple workspace.
          </p>

          <div className="auth-illustration">
            <div className="auth-orbit orbit-one"></div>
            <div className="auth-orbit orbit-two"></div>

            <div className="auth-illustration-card card-one">
              <span>▣</span>
            </div>

            <div className="auth-illustration-card card-two">
              <span className="illustration-line long"></span>
              <span className="illustration-line short"></span>
              <span className="illustration-line medium"></span>
            </div>

            <div className="auth-illustration-circle circle-one"></div>
            <div className="auth-illustration-circle circle-two"></div>
            <div className="auth-illustration-dot"></div>
          </div>
        </div>

        <div className="auth-visual-footer">
          Plan together. Achieve together.
        </div>
      </section>

      <section className="auth-form-panel">
        <div className="auth-form-container">
          <span className="auth-mobile-brand">
            <span className="auth-brand-mark">T</span>
            TeamFlow
          </span>

          <div className="auth-heading">
            <span className="auth-eyebrow">WELCOME BACK</span>
            <h2>Welcome back!</h2>
            <p>Log in to manage your projects and collaborations.</p>
          </div>

          <form onSubmit={handleLogin} className="auth-form">
            <div className="auth-field">
              <label htmlFor="login-email">Work Email</label>
              <input
                id="login-email"
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div className="auth-field">
              <label htmlFor="login-password">Password</label>
              <input
                id="login-password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </div>

            {error && (
              <div className="auth-error" role="alert">
                {error}
              </div>
            )}

            {message && (
              <div className="auth-success" role="status">
                {message}
              </div>
            )}

            <button
              type="submit"
              className="auth-submit-button"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Log In"}
            </button>
          </form>

          <div className="auth-switch">
            Don't have an account?{" "}
            <Link to="/register">Sign up</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Login;
