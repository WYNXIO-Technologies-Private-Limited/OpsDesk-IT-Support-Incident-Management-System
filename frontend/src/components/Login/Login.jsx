
import { useState } from "react";
import {
  Headphones,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  CheckCircle2,
  LogIn,
} from "lucide-react";

import "./Login.css";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [rememberMe, setRememberMe] = useState(false);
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

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email.trim() || !formData.password) {
      setError("Please enter your email and password.");
      return;
    }

    if (!emailPattern.test(formData.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setMessage(
      "Login form validation successful. Authentication API integration is pending."
    );

    console.log("Login Data:", {
      email: formData.email,
      rememberMe,
    });
  };

  return (
    <main className="login-page">
      <section className="login-layout">

        {/* LEFT INTRO SECTION */}
        <section className="login-intro">

          <div className="login-brand">
            <Headphones className="login-brand-icon" size={42} />

            <div>
              <h2>
                Ops<span>Desk</span>
              </h2>
              <p>IT Support Platform</p>
            </div>
          </div>

          <div className="login-intro-content">
            <h1>
              Welcome Back
              <br />
              to OpsDesk
            </h1>

            <p className="login-description">
              Manage your support tickets and
              <br />
              stay connected with your team.
            </p>

            <div className="login-features">

              <div>
                <span className="login-feature-check">
                  <CheckCircle2 size={17} />
                </span>
                <span>Report and manage tickets</span>
              </div>

              <div>
                <span className="login-feature-check">
                  <CheckCircle2 size={17} />
                </span>
                <span>Track real-time progress</span>
              </div>

              <div>
                <span className="login-feature-check">
                  <CheckCircle2 size={17} />
                </span>
                <span>Get faster support &amp; resolution</span>
              </div>

            </div>
          </div>
        </section>

        {/* SUPPORT ILLUSTRATION */}
        <div className="login-illustration">
          <img
            src="/support-illustration.png"
            alt="OpsDesk customer support illustration"
          />
        </div>

        {/* RIGHT LOGIN FORM */}
        <section className="login-form-section">
          <div className="login-card">

            <h2>Welcome Back</h2>

            <form onSubmit={handleSubmit} noValidate>

              {/* EMAIL */}
              <div className="login-field">
                <label htmlFor="login-email">
                  Email Address
                </label>

                <div className="login-field-row">
                  <div className="login-icon-box">
                    <Mail />
                  </div>

                  <div className="login-input-wrapper">
                    <input
                      id="login-email"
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
              <div className="login-field">
                <label htmlFor="login-password">
                  Password
                </label>

                <div className="login-field-row">
                  <div className="login-icon-box">
                    <LockKeyhole />
                  </div>

                  <div className="login-input-wrapper">
                    <input
                      id="login-password"
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={handleChange}
                      autoComplete="current-password"
                      required
                    />

                    <button
                      type="button"
                      className="login-password-toggle"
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

              {/* REMEMBER ME AND FORGOT PASSWORD */}
              <div className="login-options">

                <label className="remember-me">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(event) =>
                      setRememberMe(event.target.checked)
                    }
                  />

                  <span>Remember Me</span>
                </label>

             <a
  href="#"
  className="forgot-password"
  onClick={(e) => {
    e.preventDefault();
    alert("Password reset functionality will be available soon.");
  }}
>
  Forgot Password?
</a>

              </div>

              {/* ERROR MESSAGE */}
              {error && (
                <p className="login-error" role="alert">
                  {error}
                </p>
              )}

              {/* SUCCESS MESSAGE */}
              {message && (
                <p className="login-success" role="status">
                  {message}
                </p>
              )}

              {/* LOGIN BUTTON */}
              <button type="submit" className="login-submit">
                <LogIn size={19} />
                Login
              </button>

            </form>

            {/* SIGNUP NAVIGATION */}
            <p className="login-signup-link">
              Don't have an account?{" "}
              <a href="/signup">Sign Up</a>
            </p>

          </div>
        </section>

      </section>
    </main>
  );
}

export default Login;
