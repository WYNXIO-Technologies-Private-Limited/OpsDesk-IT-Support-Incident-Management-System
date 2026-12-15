
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { registerUser } from "../../services/authService";

import "./signup.css";

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // HANDLE INPUT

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

    setMessage("");
  };

  // FORM VALIDATION

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Enter a valid name";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (
      formData.password.length < 8 ||
      formData.password.length > 72
    ) {
      newErrors.password =
        "Password must contain 8–72 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword =
        "Confirm password is required";
    } else if (
      formData.password !== formData.confirmPassword
    ) {
      newErrors.confirmPassword =
        "Passwords do not match";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // SUBMIT FORM

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");

    if (!validateForm()) return;

    try {
      setLoading(true);

      const response = await registerUser({
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
      });

      setMessage(response.message);

      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      setTimeout(() => {
        navigate("/login");
      }, 1200);

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Registration failed. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page">

      <div className="signup-container">

        {/* LEFT SECTION */}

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
              Create Your
              <br />
              OpsDesk Account
            </h1>

            <p>
              Join OpsDesk and start managing
              support tickets effortlessly.
            </p>

            <div className="features">

              <div className="feature">
                <span className="check">✓</span>
                Report and manage tickets
              </div>

              <div className="feature">
                <span className="check">✓</span>
                Track real-time progress
              </div>

              <div className="feature">
                <span className="check">✓</span>
                Get faster support and resolution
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
            2. Signup Page
          </div>

        </section>

        {/* RIGHT SECTION */}

        <section className="signup-right">

          <div className="form-card">

            <h2>Create Account</h2>

            {message && (
              <div
                className={
                  message === "Registration successful"
                    ? "success-message"
                    : "error-message"
                }
                role="alert"
              >
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>

              {/* NAME */}

              <div className="form-group">

                <label>Full Name</label>

                <div className="input-wrapper">
                  <span className="input-icon">♙</span>

                  <input
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                  />
                </div>

                {errors.name && (
                  <small className="field-error">
                    {errors.name}
                  </small>
                )}

              </div>

              {/* EMAIL */}

              <div className="form-group">

                <label>Email Address</label>

                <div className="input-wrapper">
                  <span className="input-icon">✉</span>

                  <input
                    type="email"
                    name="email"
                    placeholder="john@example.com"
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

              {/* PASSWORD */}

              <div className="form-group">

                <label>Password</label>

                <div className="input-wrapper">
                  <span className="input-icon">♙</span>

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                  />

                  <button
                    type="button"
                    className="eye-button"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    aria-label="Toggle password visibility"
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

              {/* CONFIRM PASSWORD */}

              <div className="form-group">

                <label>Confirm Password</label>

                <div className="input-wrapper">
                  <span className="input-icon">♙</span>

                  <input
                    type={
                      showConfirm ? "text" : "password"
                    }
                    name="confirmPassword"
                    placeholder="Confirm password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                  />

                  <button
                    type="button"
                    className="eye-button"
                    onClick={() =>
                      setShowConfirm(!showConfirm)
                    }
                    aria-label="Toggle confirm password visibility"
                  >
                    {showConfirm ? "Hide" : "Show"}
                  </button>
                </div>

                {errors.confirmPassword && (
                  <small className="field-error">
                    {errors.confirmPassword}
                  </small>
                )}

              </div>

              <button
                type="submit"
                className="signup-button"
                disabled={loading}
              >
                {loading ? "Creating Account..." : "Sign Up"}
              </button>

            </form>

            <div className="login-text">
              Already have an account?
              <Link to="/login"> Login</Link>
            </div>

          </div>

        </section>

      </div>

    </div>
  );
}

export default Signup;
