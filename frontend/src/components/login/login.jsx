
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { loginUser } from "../../services/authService";

import "../signup/signup.css";
import "./login.css";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      setLoading(true);

      const response = await loginUser(formData);

      if (response.user.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/dashboard");
      }

    } catch (error) {
      setErrors({
        server:
          error.response?.data?.message ||
          "Login failed. Please try again.",
      });

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page">

      <div className="signup-container">

        {/* LEFT SIDE */}

        <section className="signup-left">

          <div className="brand">
            <div className="brand-icon">♧</div>

            <div>
              <h2>OpsDesk</h2>
              <span>IT Support Platform</span>
            </div>
          </div>

          <div className="intro-content">

            <h1>
              IT Support &
              <br />
              Incident Management
            </h1>

            <p>
              Report issues, track progress,
              and get faster resolution.
            </p>

            <div className="features">
              <div className="feature">
                <span className="check">✓</span>
                Create Tickets
              </div>

              <div className="feature">
                <span className="check">✓</span>
                Track Progress
              </div>

              <div className="feature">
                <span className="check">✓</span>
                Get Resolution
              </div>
            </div>

          </div>

          <div className="illustration">
            <div className="floating-chat">☰</div>
            <div className="floating-check">✓</div>

            <div className="laptop">
              <div className="laptop-screen">
                <span>☏</span>
              </div>
              <div className="laptop-base"></div>
            </div>

            <div className="plant">🌿</div>
            <div className="coffee">☕</div>
          </div>

          <div className="page-label">
            1. Login Page
          </div>

        </section>

        {/* RIGHT SIDE */}

        <section className="signup-right">

          <div className="form-card">

            <h2>Welcome Back 👋</h2>

            <p className="login-subtitle">
              Login to your OpsDesk account
            </p>

            {errors.server && (
              <div className="error-message">
                {errors.server}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>

              <div className="form-group">
                <label>Email Address</label>

                <div className="input-wrapper">
                  <span className="input-icon">✉</span>

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                  />
                </div>

                {errors.email && (
                  <small className="field-error">
                    {errors.email}
                  </small>
                )}
              </div>

              <div className="form-group">
                <label>Password</label>

                <div className="input-wrapper">
                  <span className="input-icon">♙</span>

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                  />

                  <button
                    type="button"
                    className="eye-button"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>

                {errors.password && (
                  <small className="field-error">
                    {errors.password}
                  </small>
                )}
              </div>

              <div className="login-options">

                <label>
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) =>
                      setRememberMe(e.target.checked)
                    }
                  />
                  Remember me
                </label>

                <span>Forgot Password?</span>

              </div>

              <button
                type="submit"
                className="signup-button"
                disabled={loading}
              >
                {loading ? "Logging in..." : "Login →"}
              </button>

            </form>

            <div className="login-text">
              Don't have an account?
              <Link to="/signup"> Sign Up</Link>
            </div>

          </div>

        </section>

      </div>

    </div>
  );
}

export default Login;
