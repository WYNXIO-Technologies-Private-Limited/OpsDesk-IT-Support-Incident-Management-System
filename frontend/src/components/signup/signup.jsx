
import { useState } from "react";
import {
  Headphones,
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  CheckCircle2,
} from "lucide-react";

import "./signup.css";

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setMessage("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setError("");
    setMessage(
      "Form validation successful. Registration API integration is pending."
    );
  };

  return (
    <main className="signup-page">
      <section className="signup-layout">

        {/* LEFT SECTION */}
        <section className="signup-intro">
          <div className="signup-brand">
            <Headphones className="brand-icon" size={42} />

            <div>
              <h2>
                Ops<span>Desk</span>
              </h2>
              <p>IT Support Platform</p>
            </div>
          </div>

          <div className="signup-intro-content">
            <h1>
              Create Your
              <br />
              OpsDesk Account
            </h1>

            <p className="intro-description">
              Join OpsDesk and start managing
              <br />
              support tickets effortlessly.
            </p>

            <div className="signup-features">
              <div>
                <span className="feature-check">
                  <CheckCircle2 size={17} />
                </span>
                <span>Report and manage tickets</span>
              </div>

              <div>
                <span className="feature-check">
                  <CheckCircle2 size={17} />
                </span>
                <span>Track real-time progress</span>
              </div>

              <div>
                <span className="feature-check">
                  <CheckCircle2 size={17} />
                </span>
                <span>Get faster support &amp; resolution</span>
              </div>
            </div>
          </div>
        </section>

        {/* ILLUSTRATION - NOW A CHILD OF SIGNUP LAYOUT */}
        <div className="signup-illustration">
          <img
            src="/support-illustration.png"
            alt="Customer support illustration"
          />
        </div>

        {/* RIGHT SECTION */}
        <section className="signup-form-section">
          <div className="signup-card">
            <h2>Create Account</h2>

            <form onSubmit={handleSubmit}>
              {/* FULL NAME */}
              <div className="signup-field">
                <label htmlFor="fullName">Full Name</label>

                <div className="signup-field-row">
                  <div className="signup-icon-box">
                    <UserRound />
                  </div>

                  <div className="signup-input-wrapper">
                    <input
                      id="fullName"
                      type="text"
                      name="fullName"
                      placeholder="John Doe"
                      value={formData.fullName}
                      onChange={handleChange}
                      autoComplete="name"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* EMAIL */}
              <div className="signup-field">
                <label htmlFor="email">Email Address</label>

                <div className="signup-field-row">
                  <div className="signup-icon-box">
                    <Mail />
                  </div>

                  <div className="signup-input-wrapper">
                    <input
                      id="email"
                      type="email"
                      name="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* PASSWORD */}
              <div className="signup-field">
                <label htmlFor="password">Password</label>

                <div className="signup-field-row">
                  <div className="signup-icon-box">
                    <LockKeyhole />
                  </div>

                  <div className="signup-input-wrapper">
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={handleChange}
                      autoComplete="new-password"
                      required
                    />

                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() =>
                        setShowPassword((previous) => !previous)
                      }
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? <EyeOff /> : <Eye />}
                    </button>
                  </div>
                </div>
              </div>

              {/* CONFIRM PASSWORD */}
              <div className="signup-field">
                <label htmlFor="confirmPassword">
                  Confirm Password
                </label>

                <div className="signup-field-row">
                  <div className="signup-icon-box">
                    <LockKeyhole />
                  </div>

                  <div className="signup-input-wrapper">
                    <input
                      id="confirmPassword"
                      type={
                        showConfirmPassword ? "text" : "password"
                      }
                      name="confirmPassword"
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      autoComplete="new-password"
                      required
                    />

                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() =>
                        setShowConfirmPassword((previous) => !previous)
                      }
                      aria-label={
                        showConfirmPassword
                          ? "Hide confirm password"
                          : "Show confirm password"
                      }
                    >
                      {showConfirmPassword ? <EyeOff /> : <Eye />}
                    </button>
                  </div>
                </div>
              </div>

              {/* FEEDBACK */}
              {error && (
                <p className="signup-error" role="alert">
                  {error}
                </p>
              )}

              {message && (
                <p className="signup-success" role="status">
                  {message}
                </p>
              )}

              {/* SIGNUP BUTTON */}
              <button type="submit" className="signup-submit">
                <UserRound size={19} />
                Sign Up
              </button>
            </form>

            <p className="signup-login-link">
              Already have an account?{" "}
              <a href="/login">Login</a>
            </p>
          </div>
        </section>

      </section>
    </main>
  );
}

export default Signup;
