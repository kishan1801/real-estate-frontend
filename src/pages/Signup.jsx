import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { register } from "../services/auth";
import { AuthContext } from "../contexts/AuthContext";
import RealEstateLogo from "../assets/RE-logo.png";
import "../styles/signup.css";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("owner");
  const [err, setErr] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { refreshUser } = useContext(AuthContext);

  async function submit(e) {
    e.preventDefault();
    setErr("");

    // simple validation
    if (!name.trim()) {
      setErr("Please enter your name");
      return;
    }
    if (!email.trim()) {
      setErr("Please enter an email");
      return;
    }
    if (!password) {
      setErr("Please enter a password");
      return;
    }
    if (password !== confirmPassword) {
      setErr("Passwords do not match");
      return;
    }

    try {
      // send only allowed fields (no phone)
      await register({
        name: name.trim(),
        email: email.trim(),
        password,
        role,
      });
      // update auth context and redirect
      refreshUser();
      navigate("/");
    } catch (error) {
      const msg =
        error?.response?.data?.message || error?.message || "Signup failed";
      setErr(msg);
    }
  }

  return (
    <div className="auth-outer">
      <div className="auth-card" role="main" aria-labelledby="auth-heading">
        <img src={RealEstateLogo} alt="Logo" className="signup-logo" />
        <p className="auth-sub">Create New Account</p>

        {err && (
          <div className="alert alert-danger" role="alert">
            {err}
          </div>
        )}

        <form onSubmit={submit} className="auth-form" autoComplete="on">
          <div className="form-row">
            <label htmlFor="name" className="sr-only">
              Name
            </label>
            <input
              id="name"
              className="form-control"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-row">
            <label htmlFor="role" className="sr-only">
              Role
            </label>
            <select
              id="role"
              className="form-control"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            >
              <option value="owner">Owner</option>
              <option value="agent">Agent</option>
            </select>
          </div>

          <div className="form-row">
            <label htmlFor="email" className="sr-only">
              Mail ID
            </label>
            <input
              id="email"
              className="form-control"
              placeholder="Mail ID"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-row password-wrapper">
            <label htmlFor="password" className="sr-only">
              Password
            </label>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              className="form-control password-input"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              required
            />
            <button
              type="button"
              className="eye-btn"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword((s) => !s)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <div className="form-row">
            <label htmlFor="confirmPassword" className="sr-only">
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              className="form-control"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              autoComplete="new-password"
              required
            />
          </div>

          <div className="actions">
            <button className="btn btn-brand btn-full" type="submit">
              Sign up
            </button>
          </div>
        </form>
      </div>

      <div className="auth-footer">
        <Link to="/login" className="footer-link">
          Sign in
        </Link>
      </div>
    </div>
  );
}
