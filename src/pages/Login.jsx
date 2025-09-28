import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../services/auth";
import { AuthContext } from "../contexts/AuthContext";
import "../styles/login.css";
import { IoIosEye, IoIosEyeOff } from "react-icons/io";
import RealEstateLogo from "../assets/RE-logo.png";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { refreshUser } = useContext(AuthContext);

  async function submit(e) {
    e.preventDefault();
    setErr("");
    try {
      await login(email, password);
      refreshUser();
      navigate("/");
    } catch (error) {
      setErr(error?.response?.data?.message || "Login failed");
    }
  }

  return (
    <div className="login-page">
      <div className="login-card" role="main">
        <img src={RealEstateLogo} alt="Logo" className="login-logo" />
        <p className="subtitle">
          Enter your credentials to access your account
        </p>

        {err && <div className="alert">{err}</div>}

        <form onSubmit={submit} className="login-form" autoComplete="on">
          <div className="input-row">
            <label className="sr-only" htmlFor="email">
              User ID
            </label>
            <input
              id="email"
              className="input"
              placeholder="User ID"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="email"
              autoFocus
            />
          </div>

          <div className="input-row">
            <label className="sr-only" htmlFor="password">
              Password
            </label>

            <div className="password-wrapper">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                className="input"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-label="password"
                autoComplete="current-password"
              />

              <button
                type="button"
                className="eye-btn"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((s) => !s)}
              >
                {showPassword ? (
                  <IoIosEyeOff size={20} />
                ) : (
                  <IoIosEye size={20} />
                )}
              </button>
            </div>
          </div>

          <div className="actions">
            <button className="btn-primary" type="submit">
              Sign In
            </button>
            <Link to="/signup" className="small-link">
              Sign Up
            </Link>
          </div>
        </form>
      </div>

      <div className="page-footer">
        Don't have an account?{" "}
        <Link to="/signup" className="footer-link">
          Sign up
        </Link>
      </div>
    </div>
  );
}
